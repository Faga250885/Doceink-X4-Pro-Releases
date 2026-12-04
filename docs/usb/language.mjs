const spanish=(new URLSearchParams(location.search).get('lang')||navigator.language).startsWith('es');
const labels={
 'The USB operation was interrupted before verification finished.':'La operación USB se interrumpió antes de terminar la verificación.',
 "Step":"Paso",
 "Connect your reader":"Conecta el lector",
 "Save your recovery copy":"Guarda tu copia de recuperación",
 "Open your recovery copy":"Abre tu copia de recuperación",
 "Open the Home screen":"Abre la pantalla de inicio",
 "Check the installation files":"Comprueba los archivos de instalación",
 "Checking the firmware package. Keep the cable connected.":"Comprobando el paquete de firmware. Mantén el cable conectado.",
 "Install and verify":"Instalación y verificación",
 "Restore and verify":"Restauración y verificación",
 "Select Choose USB device, then select your X4 Pro in the browser.":"Pulsa «Elegir lector USB» y selecciona tu X4 Pro en la ventana del navegador.",
 "Keep the cable connected until the success message appears.":"Deja el cable conectado hasta que aparezca la confirmación.",
 "Verifying the written data…":"Verificando los datos escritos…",
 "Wait for the original Home screen.":"Espera a que aparezca la pantalla de inicio del firmware original.",
 "Wait for the DoceInk Home screen.":"Espera a que aparezca la pantalla de inicio de DoceInk.",
 "If Home has not appeared after 20 seconds, press the top Reset button once, release it and wait for Home.":"Si al cabo de 20 segundos todavía no ves Inicio, pulsa una vez el botón Reset de la parte superior, suéltalo y espera a que aparezca Inicio.",
 "The USB restart could not be confirmed.":"El navegador no pudo confirmar el reinicio por USB.",
 "The previous USB session is still closing. Reconnect the reader and reopen this page.":"El navegador aún está cerrando la conexión anterior. Reconecta el lector y vuelve a abrir esta página.",

 'Install Doceink via USB':'Instalar Doceink por USB','X4 Pro USB installer':'Instalador USB del X4 Pro','Choose an action':'Elige una opción',
 'Install or reinstall Doceink':'Instalar o reinstalar Doceink','Restore original firmware':'Volver al firmware original','Choose USB device':'Elegir lector USB',
 'Close':'Cerrar','Done':'Listo','Choose recovery file':'Elegir copia','Save recovery copy':'Guardar copia',
 'Confirm installation':'Confirmar instalación','Confirm restoration':'Confirmar restauración','Installing':'Instalando','Restoring':'Restaurando',
 'Connect your X4 Pro with a data cable. The assistant detects factory XT 7.5.11 or an existing Doceink installation.':'Conecta el X4 Pro con un cable de datos. El asistente detecta si tiene XT 7.5.11 de fábrica o Doceink instalado.',
 'Connect the same reader, then choose the original recovery file from this computer.':'Conecta el mismo lector y elige la copia original que guardaste en este computador.',
 'Open this page in desktop Chrome or Edge over HTTPS to use USB and save the recovery file.':'Abre esta página por HTTPS en Chrome o Edge de escritorio para usar el USB y guardar la copia.',
 'Checking the installed firmware…':'Comprobando el firmware instalado…',
 'Confirm reinstallation':'Confirmar reinstalación',
 'Could not verify the installed Doceink X4 Pro profile.':'No se pudo verificar la instalación de Doceink para X4 Pro.',
 ' Reconnect and choose Install or reinstall Doceink to retry.':' Reconecta el lector y elige Instalar o reinstalar Doceink para reintentar.',
 'Identifying the reader over USB…':'Identificando el lector por USB…',
 'Checking factory firmware and reading the recovery copy…':'Comprobando el firmware de fábrica y leyendo la copia de recuperación…',
 'Factory XT 7.5.11 verified. Choose a safe place to keep your backup. It may contain saved Wi-Fi settings.':'XT 7.5.11 de fábrica verificado. Guarda la copia en un lugar privado. Puede contener redes y contraseñas Wi-Fi.',
 'Recovery file verified. Checking the firmware files…':'Copia guardada y verificada. Comprobando los archivos de instalación…',
 'Choose the .x4backup created on this reader before installation.':'Elige el archivo .x4backup de este lector que guardaste antes de instalar.',
 'Restore factory XT 7.5.11 and the settings from this backup? This replaces the current contents of internal flash.':'¿Restaurar XT 7.5.11 y los ajustes de esta copia? Se reemplazará el contenido actual de la memoria interna.',
 'Unrecognized boot layout. This installer supports factory XT 7.5.11 and the verified Doceink Wi-Fi layout.':'Distribución de memoria desconocida. Se admite XT 7.5.11 de fábrica o Doceink con la distribución preparada para Wi-Fi.',
 'This backup belongs to another reader or format.':'Esta copia pertenece a otro lector o tiene un formato distinto.',
 'Choose a complete .x4backup file.':'Elige un archivo .x4backup completo.','Recovery file checksum mismatch.':'La huella del archivo de recuperación no coincide.',
 'DoceInk installed successfully.':'DoceInk instalado correctamente.',
 'Original firmware restored successfully.':'Firmware original restaurado correctamente.',
 'Restarting the reader…':'Reiniciando el lector…',
 'Automatic restart requested.':'Reinicio automático solicitado.',
 'The USB restart could not be confirmed. If the reader stays on this screen, restart it manually.':'No se pudo confirmar el reinicio por USB. Si el lector sigue en la pantalla de instalación, reinícialo manualmente.',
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
export const confirmReinstall=version=>spanish?'Doceink detectado. ¿Reinstalar la versión '+version+'? Se conservan tus ajustes y los archivos de la microSD. Mantén el cable conectado hasta el final.':'Doceink detected. Reinstall version '+version+'? Your settings and microSD files are preserved. Keep the cable connected until verification finishes.';
export function localize(dialog,launch){
 if(!spanish)return;
 launch.textContent=t(launch.textContent);
 const note=document.getElementById('usb-sd-note');
 if(note){note.lang='es';note.textContent='Doceink necesita una microSD para funcionar correctamente. Recomendamos empezar con una tarjeta vacía porque Doceink crea sus propias carpetas al usarla por primera vez.'}
 dialog.lang='es';
 const heading=dialog.querySelector('h2');heading.firstChild.textContent=t(heading.firstChild.textContent.trim())+' ';
 for(const node of dialog.querySelectorAll('legend,label')){const text=node.lastChild;text.textContent=' '+t(text.textContent.trim())}
}
