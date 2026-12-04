export const FLASH = 16 * 1024 * 1024;
export const CHUNK = 128 * 1024;
const MODEL = 'Xteink X4 Pro';
const APP = 0x10000, HELPER = 0x550000;
const encoder = new TextEncoder(), decoder = new TextDecoder();
export function requireMatch(ok, message) { if (!ok) throw new Error(message); }
export const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2,'0')).join('');
export const sha = async bytes => hex(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)));
const word = (bytes, offset) => new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint32(offset,true);
const string = (bytes,offset) => decoder.decode(bytes.subarray(offset,offset+32)).split('\0')[0];
export const ranges = [
 ['helper',HELPER,0x80000], ['app',0x7f0000,0x4e0000], ['font',0xcd0000,0x280000],
 ['resources',0xf50000,0x64000], ['settings',0xfb4000,0x8000],
 ['selector',0xe000,0x2000], ['table',0x8000,0x1000], ['boot',0,0x8000]
];
// Recognize the Doceink layout only to offer an in-place reinstall.
export async function hasDoceinkLayout(header) {
 return await sha(header.subarray(0,15056))==='a4f0f0d35e858f3941e77500054e73c89446f02c343c16ab3b566f35ab764438' &&
  await sha(header.subarray(0x8000,0x8c00))==='ea85344f3c3d7cdf1a1ae9f41b01e3322f17cfc2d02907fb500e9bb18ce3330b';
}
function namedApp(bytes,name) {
 return bytes[0]===0xe9 && word(bytes,32)===0xabcd5432 && string(bytes,80)===name;
}
export function canReinstall(helper,app) {
 // The app's first sector can be blank after an interrupted reinstall.
 return namedApp(helper,'Doceink-X4-Installer') &&
  (namedApp(app,'Doceink-Xteink-X4-Pro') || app.every(b=>b===255));
}
const magic='DOCEINK-X4-RECOVERY/1';
const headerSize=512;
export async function packBackup(image,mac) {
 const metadata={format:magic,model:MODEL,mac,sha256:await sha(image),size:FLASH};
 const header=new Uint8Array(headerSize);
 header.set(encoder.encode(JSON.stringify(metadata)));
 return new Blob([header,image],{type:'application/octet-stream'});
}
export async function unpackBackup(file,mac) {
 requireMatch(file.size===headerSize+FLASH,'Choose a complete .x4backup file.');
 const bytes=new Uint8Array(await file.arrayBuffer());
 const meta=JSON.parse(decoder.decode(bytes.subarray(0,headerSize)).split('\0')[0]);
 requireMatch(meta.format===magic && meta.model===MODEL && meta.mac===mac && meta.size===FLASH,'This backup belongs to another reader or format.');
 const image=bytes.subarray(headerSize);
 requireMatch(await sha(image)===meta.sha256,'Recovery file checksum mismatch.');
 return image;
}
export function checkHardware(chip,size,security) {
 requireMatch(chip==='ESP32-S3' && size==='16MB','This USB device does not match the X4 Pro hardware profile.');
 requireMatch(security?.chipId===9 && security.flashCryptCnt===0 &&
  security.parsedFlags?.SECURE_BOOT_EN===false && security.parsedFlags.SECURE_DOWNLOAD_ENABLE===false,
  'This reader has an unsupported security configuration.');
}
export async function installationPlan(manifest,load,reinstall=false) {
 const parts=[];
 for(const [name,address,limit] of ranges) {
  if(reinstall && !['app','font','resources','selector'].includes(name))continue;
  const entry=manifest.files[name],data=await load(name);
  requireMatch(entry?.offset===address && data.length===entry.size && data.length>0 &&
   Math.ceil(data.length/4096)*4096<=limit && await sha(data)===entry.sha256,'Invalid installation asset: '+name);
  if(name==='app') requireMatch(string(data,80)==='Doceink-Xteink-X4-Pro' && string(data,48)===manifest.version,'Wrong application image.');
  if(name==='helper') requireMatch(string(data,80)==='Doceink-X4-Installer','Wrong update helper.');
  parts.push({name,address,data});
 }
 return parts;
}
export function recoveryPlan(image) {
 const parts=[];
 const add=(from,to)=>parts.push({name:'Recovery',address:from,data:image.subarray(from,to)});
 // Restore application and data first. Keep the boot configuration for last.
 for(let i=APP;i<FLASH;i+=CHUNK)add(i,Math.min(i+CHUNK,FLASH));
 add(0x9000,0xe000);add(0xe000,APP);add(0x8000,0x9000);add(0,0x8000);
 return parts;
}
