# Política de seguridad

## Versiones con soporte

Solo la última versión publicada en [dakotahh1.github.io/bitbloom](https://dakotahh1.github.io/bitbloom/)
recibe correcciones. La app se actualiza sola: al publicar un arreglo, cada navegador recibe un aviso para
aplicar la nueva versión.

## Modelo de seguridad

Bitbloom es una aplicación estática, sin servidor ni cuentas:

- El código que escribe el estudiante se compila y ejecuta en Web Workers aislados dentro de su propio
  navegador, sobre WebAssembly. No se envía a ningún servidor.
- Los programas en C corren sobre WASI con un sistema de archivos en memoria; no tienen acceso a la red ni
  a los archivos del equipo.
- El progreso y los ajustes se guardan en el almacenamiento local del navegador.
- Solo se descargan recursos de este sitio y los compiladores desde `cdn.jsdelivr.net`, con versiones fijas.

## Cómo reportar una vulnerabilidad

No abras un issue público. Usa el reporte privado de GitHub en
[Security > Report a vulnerability](https://github.com/Dakotahh1/bitbloom/security/advisories/new) e
incluye:

- una descripción del problema y su impacto,
- los pasos para reproducirlo,
- el navegador y el sistema operativo donde lo viste.

Recibirás una respuesta dentro de 7 días. Una vez corregido el problema, se publicará un aviso con el crédito
correspondiente, salvo que prefieras quedar en el anonimato.
