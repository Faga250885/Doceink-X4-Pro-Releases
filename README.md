# Doceink para Xteink X4 Pro

Firmware para leer EPUB y TXT, organizar tareas, consultar noticias y usar herramientas de tiempo en el Xteink X4 Pro. Desde Inicio puedes retomar un libro, ver el calendario o consultar el pronóstico por horas.

[Probar la maqueta](https://faga250885.github.io/Doceink-X4-Pro-Releases/) · [Ver todas las secciones con capturas](GUIA.md) · [Versiones y notas de cambios](https://github.com/Faga250885/Doceink-X4-Pro-Releases/releases)

<p>
  <a href="https://faga250885.github.io/Doceink-X4-Pro-Releases/?lang=es"><img src="docs/instalar-doceink.svg" alt="Instalar DoceInk" width="384"></a>
</p>

## Vistas del firmware

<p>
  <a href="docs/screenshots/clima.png"><img src="docs/gallery/clima.png" alt="Clima por horas" width="264"></a>
  <a href="docs/screenshots/calculadora.png"><img src="docs/gallery/calculadora.png" alt="Calculadora" width="264"></a>
  <a href="docs/screenshots/ajedrez-partida.png"><img src="docs/gallery/ajedrez-partida.png" alt="Partida de ajedrez" width="264"></a>
</p>

<p>
  <a href="docs/screenshots/pomodoro-activo.png"><img src="docs/gallery/pomodoro-activo.png" alt="Pomodoro en marcha" width="264"></a>
  <a href="docs/screenshots/pantalla-fondos-nivel-5.png"><img src="docs/gallery/pantalla-fondos-nivel-5.png" alt="Pantalla · Fondos" width="264"></a>
  <a href="docs/screenshots/inicio.png"><img src="docs/gallery/inicio.png" alt="Inicio del dispositivo" width="264"></a>
</p>

En **Pantalla · Fondos**, el brillo está en **5 de 10** y la temperatura en el punto medio, **5 de 9**.

### Libros y lectura

<p>
  <a href="docs/screenshots/libros.png"><img src="docs/gallery/libros.png" alt="Inicio del lector" width="264"></a>
  <a href="docs/screenshots/lectura.png"><img src="docs/gallery/lectura.png" alt="Libro abierto" width="264"></a>
</p>

<p>
  <a href="docs/screenshots/datos-libro.png"><img src="docs/gallery/datos-libro.png" alt="Estadísticas del libro" width="264"></a>
  <a href="docs/screenshots/datos-globales.png"><img src="docs/gallery/datos-globales.png" alt="Estadísticas globales" width="264"></a>
</p>

<p>
  <a href="docs/screenshots/lector-ajustes-pagina.png"><img src="docs/gallery/lector-ajustes-pagina.png" alt="Lector · Página" width="264"></a>
  <a href="docs/screenshots/lector-ajustes-tipografia.png"><img src="docs/gallery/lector-ajustes-tipografia.png" alt="Lector · Tipografía" width="264"></a>
  <a href="docs/screenshots/lector-ajustes-avanzados.png"><img src="docs/gallery/lector-ajustes-avanzados.png" alt="Lector · Avanzado" width="264"></a>
</p>

Las imágenes proceden de la maqueta interactiva, con la interfaz en inglés y datos de ejemplo. Puedes recorrerla con el ratón, arrastrar para simular un gesto y pulsar los botones del marco.

### Manga

**XTC es el formato recomendado desde la versión .105.** Copia los archivos en la carpeta **Manga** de la raíz de tu microSD y selecciona el tomo en **Manga → Biblioteca**. El lector admite XTC en blanco y negro y XTCH en cuatro tonos de gris (versión 1, sin compresión). En la maqueta también puedes abrir un archivo local desde la biblioteca.

La versión .101 permite ampliar una viñeta con doble toque y recorrerla con el dedo en vertical u horizontal. Mantén pulsada la página para cambiar la orientación, elegir entre deslizar o tocar los bordes y abrir el índice. Para girar durante la lectura, mantén ambos botones de página un segundo. En el modo de bordes, toca a la izquierda para avanzar y a la derecha para retroceder.

La biblioteca incluye una página de seis viñetas de *Tagosaku to Mokube*, de Rakuten Kitazawa (1902). Si quieres probar un archivo externo, copia el XTC en la carpeta **Manga** de tu microSD. [Descargar XTC de muestra](https://faga250885.github.io/Doceink-X4-Pro-Releases/samples/Tagosaku-to-Mokube.xtc) · [Descargar CBZ](https://faga250885.github.io/Doceink-X4-Pro-Releases/samples/Tagosaku-to-Mokube.cbz) · [Fuente y licencia](https://commons.wikimedia.org/wiki/File:Tagosaku_to_Mokube_no_Tokyo_Kenbutsu.jpg)


Desde **0.75.294-x4pro.99**, Manga abre **CBZ/ZIP**, **CBR/RAR** y **CBT/TAR** con páginas JPEG o PNG. Para CBR usa archivos de un solo volumen y sin contraseña. Si la compresión requiere más memoria de la disponible, puedes guardar una copia en CBZ. Copia los volúmenes en la carpeta **Manga** de la raíz de la microSD. Mantén pulsado un acceso configurable del inicio y elige **Manga**. Desde la portada puedes abrir la biblioteca, el índice de páginas o continuar la lectura. [Avisos de licencia de libarchive](https://github.com/Faga250885/Doceink-X4-Pro-Releases/releases/download/v0.75.294-x4pro.100/libarchive-notices.zip)

Mantén pulsada la página y elige **Horizontal**. La imagen conserva sus proporciones y ocupa el ancho de 800 píxeles. Desliza hacia arriba o usa el botón de página siguiente para recorrer una página alta. Al llegar abajo, el siguiente avance abre la página siguiente. En el mismo menú puedes volver a **Vertical**.

## Elige el procedimiento para tu lector

| Qué tienes ahora | Qué hacer |
| --- | --- |
| X4 Pro con firmware de fábrica (cualquier versión) o de terceros | Sigue la primera instalación por USB. El asistente comprueba también el chip, el tamaño de la memoria y que el lector admita escritura por USB. |
| X4 Pro sin programación USB y con un actualizador desde tarjeta | Consulta **Instalar Doceink → microSD**. La imagen es experimental y su primer arranque en hardware sigue pendiente. |
| Doceink con «Comprobar actualización» y actualizaciones Wi-Fi habilitadas | Actualiza desde el propio lector. |
| Doceink preparado para Wi-Fi y quieres reinstalarlo por cable | Selecciona **Instalar o reinstalar Doceink** en el asistente USB. |
| Doceink antiguo instalado por USB, sin soporte de actualización Wi-Fi | Usa la primera instalación por USB para instalar la versión actual. |
| Quieres recuperar el firmware que tenías antes | Usa la copia privada de ese mismo lector en el asistente USB. |

**Tarjeta microSD.** Doceink necesita una microSD para funcionar correctamente. Recomendamos empezar con una tarjeta vacía porque Doceink crea sus propias carpetas al usarla por primera vez.

El modo disco USB sirve para copiar archivos. Instalar firmware por cable requiere que la unidad admita programación por USB. Algunas unidades vendidas por terceros tienen esa función bloqueada. [Información de Xteink](https://www.xteink.com/blogs/product/x4-pro-faq-specs-support) · [Guía de CrossPoint](https://crosspoint.kr/en/install)

### Primera instalación por USB

1. En el lector, comprueba que el modelo es **Xteink X4 Pro**. En el computador, abre la maqueta en **Chrome o Edge de escritorio**. Puedes explorarla libremente. Cuando quieras instalar, pulsa **Instalar Doceink → USB** debajo del lector y conecta el dispositivo con un cable de datos. [Abrir la maqueta](https://faga250885.github.io/Doceink-X4-Pro-Releases/?lang=es)
2. Selecciona **Instalar o reinstalar Doceink** y pulsa **Elegir lector USB**. Elige el dispositivo en la ventana del navegador. El asistente comprueba la compatibilidad y lee los 16 MiB de memoria interna.
3. Pulsa **Guardar copia** y elige dónde guardar el archivo `.x4backup`. El asistente vuelve a leerlo y verifica su integridad. Guárdalo en privado, ya que puede contener las credenciales Wi-Fi del lector.
4. Revisa la versión ofrecida y pulsa **Confirmar instalación**. Mantén el cable conectado mientras se escriben y verifican los datos. Al terminar verás **DoceInk instalado correctamente** y el asistente enviará el reinicio por USB. La confirmación permanece visible en el navegador. Si al cabo de 20 segundos todavía no aparece Inicio, pulsa una sola vez el botón Reset de la parte superior, suéltalo y espera a que arranque.

**Estado del instalador web: beta.** El flujo se probó en Edge con una memoria simulada, incluida una desconexión y una restauración completa de 16 MiB. Sigue pendiente validar este asistente de principio a fin en un lector físico.

### Reinstalar Doceink por USB

Abre la [maqueta](https://faga250885.github.io/Doceink-X4-Pro-Releases/?lang=es), pulsa **Instalar Doceink → USB**, selecciona **Instalar o reinstalar Doceink** y pulsa **Elegir lector USB**. Cuando el asistente reconozca la distribución de Doceink preparada para Wi-Fi, mostrará la versión que va a escribir. Pulsa **Confirmar reinstalación** y espera al reinicio.

Puedes reinstalar la misma versión. El asistente reescribe y verifica la aplicación, comprueba sus recursos y conserva los ajustes del lector, la microSD y la copia de recuperación original. Si se interrumpe la escritura, vuelve a conectar el lector y repite el procedimiento. La reinstalación se ha probado con memoria simulada.

### Bienvenida del X4 Pro

La primera instalación abre una guía de cuatro pasos sobre los botones, los gestos y el Wi-Fi. Puedes omitirla o repetirla en **Ajustes → Sistema → Info → Ver bienvenida**. Las instalaciones que ya tenían Doceink conservan su arranque habitual.

### Actualizar Doceink por Wi-Fi

Desde la versión **0.75.294-x4pro.57**, el lector comprueba si hay una versión más reciente una vez al día cuando tiene Wi-Fi y la hora ajustada. Para instalarla automáticamente, deja la microSD puesta y vuelve a Inicio. La instalación espera al menos 30 segundos sin interacción y requiere que el lector esté cargando o tenga al menos un 25 % de batería. Para actualizar desde una versión anterior o buscar una versión de inmediato, sigue estos pasos.

1. Inserta una microSD con **al menos 10 MiB libres** y conecta el lector a una red Wi-Fi.
2. Abre **Ajustes → Sistema → Info → Comprobar actualización**. Revisa la versión ofrecida y pulsa **Actualizar**.
3. Deja la microSD insertada durante la descarga, la instalación y el reinicio. El actualizador usa la tarjeta para guardar la descarga y una copia de la versión anterior.
4. Al volver a Inicio, entra en **Info** y comprueba la versión instalada. Puedes consultar los cambios de cada versión en [GitHub Releases](https://github.com/Faga250885/Doceink-X4-Pro-Releases/releases).

**Preparación única para instalaciones antiguas.** Si ya instalaste Doceink con la distribución anterior y conservas XT 7.5.11, descarga `Doceink-X4-Pro-Preparar-WiFi.zip` desde la publicación correspondiente. Descomprímelo y sigue la comprobación de compatibilidad y los pasos de `LEEME.txt`. El archivo `Doceink-X4-Pro.bin` es la imagen de aplicación que descarga el actualizador. [Ver descargas](https://github.com/Faga250885/Doceink-X4-Pro-Releases/releases/latest)

### ¿Se puede instalar Doceink desde una microSD?

El botón **Instalar Doceink → microSD** ofrece una imagen experimental para el X4 Pro con las fuentes y los gráficos integrados en la aplicación. La instalación utiliza el actualizador del firmware que ya tiene el lector. Para la primera prueba de Doceink, usa un equipo que puedas recuperar por USB. La compatibilidad de arranque y recuperación en unidades bloqueadas está pendiente de una prueba física.

1. Descarga **Doceink-X4-Pro-microSD.bin** desde el selector y copia el archivo en la raíz de la microSD FAT32 con un lector de tarjetas. Los archivos personales pueden quedarse en la tarjeta. La imagen del instalador USB y el ZIP de preparación Wi-Fi son para la distribución USB.
2. **Firmware oficial Licorice.** En la versión 26111201, apaga totalmente el lector. Mantén pulsado Encendido y enseguida añade los dos botones laterales de página durante unos cinco segundos. En **Flash from SD card** verifica que aparezca el nombre exacto del archivo, pulsa **Flash now** y espera el arranque. Hay pruebas de este procedimiento con CrossPoint en unidades chinas con programación USB bloqueada. En versiones anteriores comprueba primero si el fabricante ofrece una actualización con esta función. [Experiencia documentada en un X4 Pro](https://github.com/crosspoint-reader/crosspoint-reader/issues/4441)
3. **Firmware personalizado.** CrossInk incluye **Settings → System → SD Card Firmware Update**, donde puedes elegir el archivo de la tarjeta. Para otro firmware, consulta si acepta aplicaciones del X4 Pro en formato BIN y si su partición de destino tiene espacio. Si solo acepta sus propios paquetes, necesitarás otro método admitido por ese firmware. [Guía de CrossInk](https://github.com/SplatTB29/CrossInk/blob/main/docs/installation.md)

La instalación desde tarjeta conserva la tabla de particiones existente. La copia completa de recuperación es una función del instalador USB. Esta edición de Doceink busca sus futuras actualizaciones Wi-Fi en el archivo independiente **Doceink-X4-Pro-microSD.bin** y solo las instala si reconoce la distribución de dos particiones de aplicación compatibles (8064 KiB por partición en la tabla de fábrica comprobada o 6400 KiB en la distribución de CrossInk).

### Cambiar de firmware

En Doceink .100 para X4 Pro, abre **Ajustes → Sistema → Info → Cambiar de firmware**. Ambas ediciones ofrecen **Recuperación USB**. Conecta un cable de datos, confirma **Reiniciar en USB** y elige el lector en el instalador del proyecto de destino. Para salir antes de iniciar una instalación, pulsa **Reset**. Si la programación USB está deshabilitada en la unidad, el lector lo indica al pulsar el botón.

### Instalar otro firmware desde microSD

En la edición microSD de Doceink, puedes elegir una aplicación de otro proyecto o reinstalar una compatible. Pide al proyecto el archivo de aplicación **.bin para el X4 Pro** y comprueba que admite la tabla de particiones de tu lector. La instalación conserva esa tabla.

1. Copia el archivo en la raíz de la tarjeta. Inserta la microSD y conecta el cargador o comprueba que tienes al menos un 25 % de batería.
2. En **Ajustes → Sistema → Info → Cambiar de firmware → Instalar firmware desde microSD**, elige el archivo por su nombre. Si los controles de actualización no responden, usa el nombre **install-x4pro.bin** y reinicia para abrir la misma confirmación durante el arranque. Esta alternativa requiere que Doceink ya tenga la función instalada. Después de instalar, retira el archivo de la raíz para evitar otra propuesta de instalación.
3. El lector comprueba el formato, la integridad, el espacio y el identificador de placa si está presente. Si el archivo carece de identificador, confirma únicamente si el autor documenta el modelo y la distribución de memoria. La comprobación de integridad no verifica la identidad del autor.
4. Revisa el nombre en la pantalla y confirma **Instalar**. Mantén la tarjeta puesta mientras el lector escribe la partición inactiva, verifica los datos y se reinicia.

Las imágenes completas de flash, los instaladores USB, los paquetes con archivos adicionales obligatorios y las distribuciones que necesitan otra tabla de particiones requieren el procedimiento de su proyecto. Para la edición USB de Doceink, utiliza el método USB. La prueba física de arranque con firmware de terceros sigue pendiente.

### Restaurar firmware anterior

Conecta el mismo X4 Pro, pulsa **Instalar Doceink → USB** debajo de la maqueta y elige **Restaurar firmware anterior → Elegir lector USB**. Selecciona su archivo `.x4backup` y pulsa **Confirmar restauración**. Se recuperan la memoria interna y los ajustes que tenía al crear la copia. El asistente verifica la memoria restaurada antes de solicitar el reinicio. [Abrir la maqueta](https://faga250885.github.io/Doceink-X4-Pro-Releases/?lang=es)

## Cómo se trabaja en Doceink

Los cambios de comportamiento se implementan primero en el firmware del X4 Pro y después se reproducen en la maqueta. La maqueta usa datos simulados para que puedas probar las pantallas desde un computador. En los juegos ejecuta código del firmware compilado para el navegador. La respuesta física de la tinta electrónica, el consumo en reposo y la iluminación se comprueban en el aparato.

Para la versión **0.75.294-x4pro.56** se compiló el firmware y se ejecutaron pruebas automatizadas del teclado, los gestos y ajustes de lectura, las instrucciones del lector y los juegos. También se probaron interacciones de la maqueta en Edge. Cada publicación tiene sus notas de cambios y su binario para Wi-Fi. [Consultar esta versión](https://github.com/Faga250885/Doceink-X4-Pro-Releases/releases/tag/v0.75.294-x4pro.56)

Este repositorio aloja el canal de distribución del X4 Pro. GitHub Pages sirve la maqueta desde [docs/index.html](docs/index.html) y el asistente desde [docs/usb](docs/usb). Las [capturas de la guía](docs/screenshots) muestran esa misma maqueta.
