# Doceink para Xteink X4 Pro

**[Probar la maqueta interactiva en el navegador](https://faga250885.github.io/Doceink-X4-Pro-Releases/)**

Explora Doceink en un X4 Pro virtual con datos de ejemplo. Haz clic o arrastra el ratón sobre la pantalla para navegar. El botón redondo retrocede con un clic y vuelve a Inicio si lo mantienes pulsado. A los lados del lector encontrarás una guía de gestos y otra de los botones físicos y atajos del teclado.

[Descargar la última versión](https://github.com/Faga250885/Doceink-X4-Pro-Releases/releases/latest)

Desde el lector, conecta el Wi-Fi y abre **Ajustes → Sistema → Información → Comprobar actualización**. Mantén una microSD con al menos 10 MiB libres insertada hasta que el lector vuelva a Inicio. En la tarjeta se guardan la descarga y una copia de la versión instalada para recuperarla si falla la actualización.

Si tu X4 Pro ya usa una versión de Doceink que se instalaba únicamente por USB, consulta el archivo **Doceink-X4-Pro-Preparar-WiFi.zip** de la publicación. Incluye la comprobación de compatibilidad y los pasos para activar el actualizador una sola vez. El paquete requiere el diseño anterior de Doceink con XT 7.5.11 conservado.

Este canal distribuye el firmware del **Xteink X4 Pro**. El archivo que descarga el lector se llama `Doceink-X4-Pro.bin`.

## Primera instalación por USB (beta)

Abre el asistente en Chrome o Edge de escritorio y conecta el lector con un cable de datos. El perfil disponible admite el Xteink X4 Pro con XT 7.5.11 y la distribución de fábrica reconocida. Si ya tienes Doceink con actualizaciones por Wi-Fi, usa el actualizador del lector. [Abrir el asistente USB](https://faga250885.github.io/Doceink-X4-Pro-Releases/#usb)

El asistente lee los 16 MiB de la memoria interna, comprueba su integridad y vuelve a leer el archivo guardado en tu computador antes de ofrecer **Confirm installation**. Guarda el archivo privado `.x4backup` para recuperar ese mismo lector. Para volver a XT, abre **Restore original firmware**, selecciona esa copia y confirma. Mantén el cable conectado hasta que termine la verificación.

El flujo de instalación, la interrupción y la restauración completa se probaron en Edge con memoria simulada. La prueba física de este instalador web sigue pendiente. La conexión usa esptool-js 0.7.1. [Proyecto de Espressif](https://github.com/espressif/esptool-js)
