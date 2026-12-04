import {t,confirmInstall,confirmReinstall,localize} from './language.mjs';
import {ESPLoader,Transport,SparkMD5} from './serial-lib.mjs';
import {FLASH,CHUNK,sha,hex,requireMatch,hasDoceinkLayout,checkDoceinkIdentity,checkStockHeader,checkStock,packBackup,unpackBackup,checkHardware,installationPlan,recoveryPlan} from './profile.mjs';
const dialog=document.getElementById('usb-dialog'), status=dialog.querySelector('output');
const action=dialog.querySelector('[data-usb-action]'), meter=dialog.querySelector('progress');
const choices=dialog.querySelector('fieldset'), close=dialog.querySelector('[data-usb-close]');
const md5=data=>new SparkMD5.ArrayBuffer().append(data.byteOffset===0 && data.byteLength===data.buffer.byteLength?data.buffer:data.slice().buffer).end();
let loader,transport,mac,stage='connect',mode='install',backup,plan,reinstall=false,busy=false,wrote=false;
localize(dialog,document.getElementById('usb-launch'));
function progress(done,total) {meter.hidden=false;meter.max=total;meter.value=done}
function view(next,label,message) {
 stage=next;action.textContent=t(label);action.hidden=!label;status.textContent=t(message);
 meter.hidden=true;choices.hidden=next!=='connect';close.textContent=t(next==='done'?'Done':'Close');
}
function compatible() {return window.isSecureContext && navigator.serial && window.showSaveFilePicker && window.showOpenFilePicker}
function start() {
 reinstall=false;
 mode=choices.querySelector(':checked').value;
 view('connect','Choose USB device',mode==='install'?'Connect your X4 Pro with a data cable. The assistant detects factory XT 7.5.11 or an existing Doceink installation.':'Connect the same reader, then choose the original recovery file from this computer.');
 if(!compatible()) view('unsupported','','Open this page in desktop Chrome or Edge over HTTPS to use USB and save the recovery file.');
}
choices.addEventListener('change',start);
function protect(event){if(busy||wrote){event.preventDefault();event.returnValue=''}}
window.addEventListener('beforeunload',protect);
async function restartReader() {
 // ESP32-S3 RTC_CNTL_OPTION1: release forced download mode before normal boot.
 try {await loader.writeReg(0x6000812c,0,1)}catch{/* Still attempt the hardware reset. */}
 // Keep BOOT released throughout the pulse, including on Windows Web Serial.
 await transport.setDTR(false);
 try {
  await transport.setRTS(true);
  await new Promise(resolve=>setTimeout(resolve,200));
 } finally {
  await transport.setSignals(false,false);
 }
 await new Promise(resolve=>setTimeout(resolve,200));
}
async function disconnect(reset) {
 try {if(reset&&loader?.IS_STUB)await restartReader()}
 finally {try{if(transport)await transport.disconnect()}finally{loader=null;transport=null}}
}
async function leave() {
 if(busy)return;
 busy=true;action.disabled=close.disabled=true;
 try{await disconnect(!wrote)}catch{/* Reader already unplugged. */}
 finally{backup=null;plan=null;wrote=false;busy=false;action.disabled=close.disabled=false;dialog.close()}
}
close.onclick=leave;
dialog.addEventListener('cancel',event=>{event.preventDefault();leave()});
async function readBlock(offset,size) {
 const data=await loader.readFlash(offset,size);
 // The pinned esptool-js returns the data packets. The S3 stub sends a separate MD5 trailer.
 const digest=await transport.read(5000);
 requireMatch(data.length===size && digest instanceof Uint8Array && digest.length===16 && md5(data)===hex(digest),'USB read verification failed. Reconnect and try again.');
 return data;
}
async function readBackup() {
 const data=new Uint8Array(FLASH);
 for(let offset=0;offset<FLASH;offset+=CHUNK) {
  data.set(await readBlock(offset,CHUNK),offset);
  progress(offset+CHUNK,FLASH);
 }
 requireMatch(md5(data)===(await loader.flashMd5sum(0,FLASH)).toLowerCase(),'The backup differs from the flash on the reader.');
 await checkStock(data);
 return data;
}
async function asset(name) {
 const response=await fetch(new URL(name,import.meta.url),{cache:'no-cache'});
 requireMatch(response.ok,'Could not download the installation package.');return response;
}
async function connect() {
 const port=await navigator.serial.requestPort({filters:[{usbVendorId:0x303a}]});
 status.textContent=t('Identifying the reader over USB…');choices.disabled=true;
 transport=new Transport(port);
 const quiet={clean(){},write(){},writeLine(){}};
 loader=new ESPLoader({transport,baudrate:115200,romBaudrate:115200,terminal:quiet});
 await loader.detectChip('usb_reset',3);
 requireMatch(loader.chip?.CHIP_NAME==='ESP32-S3','Unsupported chip.');
 const security=await loader.getSecurityInfo();
 requireMatch(!security.parsedFlags.SECURE_DOWNLOAD_ENABLE && !security.parsedFlags.SECURE_BOOT_EN && security.flashCryptCnt===0,'Protected reader. Installation unavailable.');
 mac=await loader.chip.readMac(loader);
 await loader.chip.postConnect?.(loader);
 await loader.runStub();
 requireMatch(loader.IS_STUB,'Unable to start the USB flash reader.');
 await loader.flashSpiAttach(0);
 checkHardware(loader.chip.CHIP_NAME,await loader.detectFlashSize(),security);
 // SPI_SET_PARAMS uses six little-endian uint32 fields in the Espressif ROM protocol.
 const geometry=new DataView(new ArrayBuffer(24));
 [0,FLASH,65536,4096,256,65535].forEach((value,i)=>geometry.setUint32(i*4,value,true));
 await loader.checkCommand('configure detected flash geometry',0x0b,new Uint8Array(geometry.buffer));
 if(mode==='restore'){view('load','Choose recovery file','Choose the .x4backup created on this reader before installation.');return}
 status.textContent=t('Checking the installed firmware…');
 const header=await readBlock(0,CHUNK);
 if(await hasDoceinkLayout(header)){
  checkDoceinkIdentity(header,await readBlock(0x550000,4096));
  reinstall=true;
  await prepareInstall();
  return;
 }
 await checkStockHeader(header);
 status.textContent=t('Checking factory firmware and reading the recovery copy…');
 const data=await readBackup();
 backup=await packBackup(data,mac);
 view('save','Save recovery copy','Factory XT 7.5.11 verified. Choose a safe place to keep your backup. It may contain saved Wi-Fi settings.');
}
const types=[{description:'Doceink X4 Pro recovery',accept:{'application/octet-stream':['.x4backup']}}];
async function save() {
 const handle=await showSaveFilePicker({suggestedName:'X4-Pro-XT-7.5.11-'+mac.replaceAll(':','')+'.x4backup',types});
 const writer=await handle.createWritable();
 try{await writer.write(backup);await writer.close()}catch(err){try{await writer.abort()}catch{}throw err}
 const saved=await handle.getFile();
 await unpackBackup(saved,mac);
 requireMatch(await sha(await backup.arrayBuffer())===await sha(await saved.arrayBuffer()),'The saved copy did not verify.');
 status.textContent=t('Recovery file verified. Checking the firmware files…');
 backup=null;
 await prepareInstall();
}
async function prepareInstall(){
 const manifest=await (await asset('manifest.json')).json();
 plan=await installationPlan(manifest,async name=>new Uint8Array(await (await asset('images/'+name+'.bin')).arrayBuffer()),reinstall);
 view('write',reinstall?'Confirm reinstallation':'Confirm installation',reinstall?confirmReinstall(manifest.version):confirmInstall(manifest.version));
}
let restoreDigest='';
async function loadRecovery() {
 const [handle]=await showOpenFilePicker({types,multiple:false});
 const image=await unpackBackup(await handle.getFile(),mac);
 restoreDigest=md5(image);plan=recoveryPlan(image);
 view('write','Confirm restoration','Restore factory XT 7.5.11 and the settings from this backup? This replaces the current contents of internal flash.');
}
async function write() {
 requireMatch(await loader.chip.readMac(loader)===mac,'The connected reader changed.');
 const total=plan.reduce((sum,p)=>sum+p.data.length,0);
 let completed=0;
 for(const {name,address,data} of plan){
  status.textContent=t(mode==='restore'?'Restoring':'Installing')+' · '+name;
  const digest=md5(data);
  if((reinstall && name==='app') || (await loader.flashMd5sum(address,data.length)).toLowerCase()!==digest){
   wrote=true;
   await loader.writeFlash({fileArray:[{address,data}],flashSize:'keep',flashMode:'keep',flashFreq:'keep',eraseAll:false,compress:true,
    reportProgress:(_i,w,t)=>progress(completed+Math.floor(data.length*w/Math.max(t,1)),total)});
   requireMatch((await loader.flashMd5sum(address,data.length)).toLowerCase()===digest,'Write verification failed at '+address.toString(16)+'.');
  }
  completed+=data.length;progress(completed,total);
 }
 if(mode==='restore')requireMatch((await loader.flashMd5sum(0,FLASH)).toLowerCase()===restoreDigest,'The restored flash differs from the backup.');
 wrote=false;plan=null;
 const success=t(mode==='restore'?'Original firmware restored successfully.':'DoceInk installed successfully.');
 status.textContent=success+' '+t('Restarting the reader…');
 let restartStatus='Automatic restart requested.';
 try {await restartReader()}catch{
  restartStatus='The USB restart could not be confirmed. If the reader stays on this screen, restart it manually.';
 }
 // A reboot may remove the serial port before the browser finishes closing it.
 try {await disconnect(false)}catch{/* The flash was already verified. */}
 view('done','',success+' '+t(restartStatus));
}
action.onclick=async()=>{
 if(busy)return;busy=true;action.disabled=close.disabled=choices.disabled=true;
 try{await ({connect,save,load:loadRecovery,write}[stage])()}
 catch(err){
  if(err.name!=='AbortError'){
   const message=err.message||String(err);
   try{await disconnect(!wrote)}catch{}
   backup=null;plan=null;
   view('error','',t(message)+(wrote?(reinstall?t(' Reconnect and choose Install or reinstall Doceink to retry.'):t(' Keep your recovery file. Reopen the assistant and choose Restore original firmware.')):''));
  }
 }finally{busy=false;action.disabled=close.disabled=choices.disabled=false}
};
document.getElementById('usb-launch').onclick=event=>{event.preventDefault();if(dialog.open)return;start();dialog.showModal()};
if(location.hash==='#usb')document.getElementById('usb-launch').click();
