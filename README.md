# Doceink para Xteink X4 Pro

Firmware para leer EPUB y TXT, organizar tareas, consultar noticias y usar herramientas de tiempo en el Xteink X4 Pro. Desde Inicio puedes retomar un libro, ver el calendario o consultar el pronóstico por horas.

[Probar la maqueta](https://faga250885.github.io/Doceink-X4-Pro-Releases/) · [Ver todas las secciones con capturas](GUIA.md) · [Instalar por USB](https://faga250885.github.io/Doceink-X4-Pro-Releases/?lang=es#usb) · [Versiones y notas de cambios](https://github.com/Faga250885/Doceink-X4-Pro-Releases/releases)

| Inicio | Lector | Accesos rápidos |
| --- | --- | --- |
| [![Inicio con calendario](docs/screenshots/inicio.png)](GUIA.md#inicio-y-accesos-rápidos) | [![Página de un libro](docs/screenshots/lectura.png)](GUIA.md#libros-y-lectura) | [![Brillo, temperatura y atajos](docs/screenshots/panel.png)](GUIA.md#inicio-y-accesos-rápidos) |

Las imágenes proceden de la maqueta interactiva, con la interfaz en inglés y datos de ejemplo. Puedes recorrerla con el ratón, arrastrar para simular un gesto y pulsar los botones del marco.

## Elige el procedimiento para tu lector

| Qué tienes ahora | Qué hacer |
| --- | --- |
| Firmware de fábrica **XT 7.5.11** en un X4 Pro | Sigue la primera instalación por USB. El asistente comprueba también el chip, la memoria y la distribución de fábrica. |
| Doceink con «Comprobar actualización» y actualizaciones Wi-Fi habilitadas | Actualiza desde el propio lector. |
| Doceink antiguo instalado por USB, sin soporte de actualización Wi-Fi | Consulta la preparación única para Wi-Fi que se describe más abajo. |
| Quieres volver al firmware de fábrica | Usa la copia privada de ese mismo lector en el asistente USB. |

### Primera instalación por USB

1. En el lector, consulta **About device** y comprueba el modelo y la versión. En el computador, abre el asistente en **Chrome o Edge de escritorio** y conecta el lector con un cable USB de datos. [Abrir el instalador](https://faga250885.github.io/Doceink-X4-Pro-Releases/?lang=es#usb)
2. Selecciona **Instalar Doceink** y pulsa **Elegir lector USB**. Elige el dispositivo en la ventana del navegador. El asistente comprueba la compatibilidad y lee los 16 MiB de memoria interna.
3. Pulsa **Guardar copia** y elige dónde guardar el archivo `.x4backup`. El asistente vuelve a leerlo y verifica su integridad. Guárdalo en privado, ya que puede contener las credenciales Wi-Fi del lector.
4. Revisa la versión ofrecida y pulsa **Confirmar instalación**. Mantén el cable conectado mientras se escriben y verifican los datos. Cuando el asistente indique que ha solicitado el reinicio, comprueba que aparezca Inicio en el lector.

![Selector de instalación o recuperación en español](docs/screenshots/instalador.png)

**Estado del instalador web: beta.** El flujo se probó en Edge con una memoria simulada, incluida una desconexión y una restauración completa de 16 MiB. Sigue pendiente validar este asistente de principio a fin en un lector físico.

### Actualizar Doceink por Wi-Fi

1. Inserta una microSD con **al menos 10 MiB libres** y conecta el lector a una red Wi-Fi.
2. Abre **Ajustes → Sistema → Info → Comprobar actualización**. Revisa la versión ofrecida y pulsa **Actualizar**.
3. Deja la microSD insertada durante la descarga, la instalación y el reinicio. El actualizador usa la tarjeta para guardar la descarga y una copia de la versión anterior.
4. Al volver a Inicio, entra en **Info** y comprueba la versión instalada. Puedes consultar los cambios de cada versión en [GitHub Releases](https://github.com/Faga250885/Doceink-X4-Pro-Releases/releases).

**Preparación única para instalaciones antiguas.** Si ya instalaste Doceink con la distribución anterior y conservas XT 7.5.11, descarga `Doceink-X4-Pro-Preparar-WiFi.zip` desde la publicación correspondiente. Descomprímelo y sigue la comprobación de compatibilidad y los pasos de `LEEME.txt`. El archivo `Doceink-X4-Pro.bin` es la imagen de aplicación que descarga el actualizador. [Ver descargas](https://github.com/Faga250885/Doceink-X4-Pro-Releases/releases/latest)

### Volver al firmware original

Conecta el mismo X4 Pro y elige **Volver al firmware original → Elegir lector USB**. Selecciona su archivo `.x4backup` y pulsa **Confirmar restauración**. Se recuperan la memoria interna y los ajustes que tenía al crear la copia. El asistente verifica la memoria restaurada antes de solicitar el reinicio. [Abrir recuperación](https://faga250885.github.io/Doceink-X4-Pro-Releases/?lang=es#usb)

## Cómo se trabaja en Doceink

Los cambios de comportamiento se implementan primero en el firmware del X4 Pro y después se reproducen en la maqueta. La maqueta usa datos simulados para que puedas probar las pantallas desde un computador. En los juegos ejecuta código del firmware compilado para el navegador. La respuesta física de la tinta electrónica, el consumo en reposo y la iluminación se comprueban en el aparato.

Para la versión **0.75.294-x4pro.56** se compiló el firmware y se ejecutaron pruebas automatizadas del teclado, los gestos y ajustes de lectura, las instrucciones del lector y los juegos. También se probaron interacciones de la maqueta en Edge. Cada publicación tiene sus notas de cambios y su binario para Wi-Fi. [Consultar esta versión](https://github.com/Faga250885/Doceink-X4-Pro-Releases/releases/tag/v0.75.294-x4pro.56)

Este repositorio aloja el canal de distribución del X4 Pro. GitHub Pages sirve la maqueta desde [docs/index.html](docs/index.html) y el asistente desde [docs/usb](docs/usb). Las [capturas de la guía](docs/screenshots) muestran esa misma maqueta.
