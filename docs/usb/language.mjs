const spanish=(new URLSearchParams(location.search).get('lang')||navigator.language).startsWith('es');
const labels={
 'Install Doceink via USB':'Instalar Doceink por USB','X4 Pro USB installer':'Instalador USB del X4 Pro','Choose an action':'Elige una opción',
 'Install Doceink':'Instalar Doceink','Restore original firmware':'Volver al firmware original','Choose USB device':'Elegir lector USB',
 'Close':'Cerrar','Done':'Listo','Choose recovery file':'Elegir copia','Save recovery copy':'Guardar copia',
 'Confirm installation':'Confirmar instalación','Confirm restoration':'Confirmar restauración','Installing':'Instalando','Restoring':'Restaurando',
 'Connect the X4 Pro with a data cable. The first installation supports factory XT 7.5.11. A private 16 MiB recovery copy will be saved on this computer.':'Conecta el X4 Pro con un cable de datos. La primera instalación admite XT 7.5.11 de fábrica. Se guardará una copia privada de 16 MiB en este computador.',
 'Connect the same reader, then choose the original recovery file from this computer.':'Conecta el mismo lector y elige la copia original que guardaste en este computador.',
 'Open this page in desktop Chrome or Edge over HTTPS to use USB and save the recovery file.':'Abre esta página por HTTPS en Chrome o Edge de escritorio para usar el USB y guardar la copia.',
 'Identifying the reader over USB…':'Identificando el lector por USB…',
 'Checking factory firmware and reading the recovery copy…':'Comprobando el firmware de fábrica y leyendo la copia de recuperación…',
 'Factory XT 7.5.11 verified. Choose a safe place to keep your backup. It may contain saved Wi-Fi settings.':'XT 7.5.11 de fábrica verificado. Guarda la copia en un lugar privado. Puede contener redes y contraseñas Wi-Fi.',
 'Recovery file verified. Checking the firmware files…':'Copia guardada y verificada. Comprobando los archivos de instalación…',
 'Choose the .x4backup created on this reader before installation.':'Elige el archivo .x4backup de este lector que guardaste antes de instalar.',
 'Restore factory XT 7.5.11 and the settings from this backup? This replaces the current contents of internal flash.':'¿Restaurar XT 7.5.11 y los ajustes de esta copia? Se reemplazará el contenido actual de la memoria interna.',
 'Flash verified. The reader has been asked to restart. Check its Home screen.':'Memoria verificada. Se ha solicitado el reinicio. Comprueba que aparece la pantalla de inicio.',
 'Unsupported boot layout. First installation requires the verified factory XT 7.5.11 layout. Existing Doceink readers can update over Wi-Fi.':'El lector tiene una distribución de memoria distinta de la verificada para XT 7.5.11 de fábrica. Si ya usas Doceink, puedes actualizar por Wi-Fi.',
 'This backup belongs to another reader or format.':'Esta copia pertenece a otro lector o tiene un formato distinto.',
 'Choose a complete .x4backup file.':'Elige un archivo .x4backup completo.','Recovery file checksum mismatch.':'La huella del archivo de recuperación no coincide.',
 'The connected reader changed.':'El lector conectado cambió.','Protected reader. Installation unavailable.':'El lector tiene la memoria protegida. No se puede instalar.',
 'USB read verification failed. Reconnect and try again.':'Falló la verificación de lectura. Reconecta el lector e inténtalo otra vez.',
 'The saved copy did not verify.':'Falló la verificación de la copia guardada.',
 'Could not download the installation package.':'No se pudo descargar el paquete de instalación.',
 'Unsupported chip.':'Chip incompatible.','This USB device does not match the X4 Pro hardware profile.':'El dispositivo USB no coincide con el perfil del X4 Pro.',
 'The restored flash differs from the backup.':'La memoria restaurada difiere de la copia.',
 ' Keep your recovery file. Reopen the assistant and choose Restore original firmware.':' Conserva la copia. Vuelve a abrir el asistente y elige Volver al firmware original.'
};
export const t=message=>spanish?(labels[message]??message):message;
export const confirmInstall=version=>spanish?'¿Instalar Doceink '+version+' en este X4 Pro? Mantén el cable conectado hasta que termine la verificación.':'Install Doceink '+version+' on this X4 Pro? Keep the cable connected until verification finishes.';
export function localize(dialog,launch){
 if(!spanish)return;
 launch.textContent=t(launch.textContent);
 dialog.lang='es';
 const heading=dialog.querySelector('h2');heading.firstChild.textContent=t(heading.firstChild.textContent.trim())+' ';
 for(const node of dialog.querySelectorAll('legend,label')){const text=node.lastChild;text.textContent=' '+t(text.textContent.trim())}
}
