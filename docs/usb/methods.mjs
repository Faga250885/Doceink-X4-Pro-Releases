import {spanish} from './language.mjs?v=0dad5755ad55';

const launch = document.getElementById('usb-launch');
const dialog = document.getElementById('install-method');
const menus = dialog.querySelectorAll('section');
const usb = dialog.querySelector('[data-method-usb]');
const error = dialog.querySelector('[role="alert"]');
const select = id => {
 for (const menu of menus) menu.hidden = menu.id !== id;
 const heading = document.getElementById(id).querySelector('h2');
 dialog.setAttribute('aria-labelledby', heading.id);
 if (dialog.open) heading.focus();
};
if (spanish) {
 dialog.lang = 'es';
 for (const el of dialog.querySelectorAll('[data-es]')) el.textContent = el.dataset.es;
 launch.textContent = 'Instalar Doceink';
 document.getElementById('usb-sd-note').textContent = 'Doceink necesita una microSD para funcionar correctamente. Recomendamos empezar con una tarjeta vacía porque Doceink crea sus propias carpetas al usarla por primera vez.';
}
launch.onclick = event => {
 event.preventDefault();
 if (dialog.open) return;
 select('install-options');
 error.textContent = '';
 dialog.showModal();
};
for (const el of dialog.querySelectorAll('[data-panel]')) el.onclick = () => select(el.dataset.panel);
for (const el of dialog.querySelectorAll('[data-dismiss]')) el.onclick = () => dialog.close();
usb.onclick = async () => {
 usb.disabled = true;
 try {
  const {openUsbInstaller} = await import('./installer.mjs?v=86dbd9084bd8');
  if (dialog.open && !usb.closest('section').hidden) {
   dialog.close();
   openUsbInstaller();
  }
 } catch {
  error.textContent = spanish ? 'No se pudo cargar el instalador USB. Vuelve a intentarlo.' : 'Could not load the USB installer. Please try again.';
 } finally { usb.disabled = false; }
};
