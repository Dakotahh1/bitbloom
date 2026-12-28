# Cambios

Todos los cambios relevantes del proyecto se registran aquí. El formato sigue
[Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las versiones siguen
[Semantic Versioning](https://semver.org/lang/es/).

## [Sin publicar]

## [1.6.3] - 2026-12-28

### Corregido

- La página ya no queda en blanco cuando no logra cargar la app, por una versión recién publicada o por la
  conexión. Se recarga sola una vez y, si no basta, lo dice y ofrece volver a intentarlo.

## [1.6.2] - 2026-12-28

### Corregido

- El ranking guarda también las partidas que terminan porque se acabó el tiempo. En «Predice la salida»,
  «Completa» y «Caza el bug» solo entraban las que respondían todo antes de que el reloj llegara a cero.
- Un desafío entregado con una conexión lenta ya no se queda fuera del ranking.
- Un curso completo puede unirse al ranking desde la misma red. Entraban diez personas por hora, y probar un
  apodo ocupado también gastaba un cupo.
- Si sales de la app en medio de un juego y vuelves después, el reloj sigue donde estaba. En el celular se
  descontaba de golpe el tiempo que estuviste fuera.
- En Safari, la primera visita ya no muestra a veces «Hay una versión nueva».
- Lecciones de C: el tipo `bool` existe desde C99, `#define` se reemplaza antes de compilar, y para ordenar de
  mayor a menor la comparación de selección cambia al revés que las de burbuja e inserción. Los textos se leen
  con un límite de letras.
- Los enunciados muestran todos los mensajes que piden las pruebas. En 30 ejercicios de los seis mundos había
  uno que solo aparecía en las pruebas, a veces en las ocultas.
- Los datos de entrada de los enunciados se ven como texto. Llevaban la etiqueta «C» o «Python» y colores de
  código.
- Las fórmulas de Herón, del interés compuesto y de la ecuación de segundo grado ya no se pueden leer de dos
  formas.

### Cambiado

- El ranking explica que cuenta tu mejor resultado y que el tablero semanal empieza de cero cada lunes.
- El curso de Python ya no se explica comparándolo con C, porque puede ser el primero. Enseña `pass` y el
  formato `02d` antes de los ejercicios que los usan.
- El curso de C enseña el rango de un `int`, `long long`, `const` y las matrices dinámicas antes de los
  ejercicios que los usan.
- «Torres de Hanoi» devuelve la cantidad de movimientos en lugar de llevarla en una variable global. Las
  soluciones de «Matriz a la medida» y «Mezclar dos listas ordenadas» revisan cada `malloc`.

## [1.6.1] - 2026-12-28

### Corregido

- Las pestañas que estaban abiertas y los enlaces a los ejercicios de Java que cambiaron de tema en la 1.6.0
  vuelven a abrirlos.

## [1.6.0] - 2026-12-28

### Agregado

- Pip ayuda con los ejercicios sin dar la respuesta. Con el botón «Ayuda» o desde su menú pregunta dónde te
  quedaste: hace un caso a mano contigo para entender el enunciado, dice los pasos en palabras, de a uno, o
  explica en qué se diferencia tu salida de la esperada y dónde conviene mirar.
- Dudas de la materia: escribe la tuya con tus palabras y Pip responde corto y abre la lección en la sección
  donde está. Hay 1187 dudas escritas en los seis mundos, y si la tuya no está, muestra lo más parecido.
- Pip en las lecciones: camina hasta las ideas importantes, las dice, a veces suma una pregunta corta y vuelve
  a su esquina. Mientras ayuda crece a casi el doble, con letra más grande.
- Hojas de Pip: tiene cinco al día. Ver los pasos o revisar la salida gasta una, y resolver un ejercicio sin
  ayuda la devuelve. Entender el enunciado y preguntar por la materia no gastan, y durante un desafío no hay
  ayuda. Todo funciona sin conexión.
- Mundo Algoritmos en Python, para el ramo Análisis y Diseño de Algoritmos. Tiene cinco módulos (algoritmos
  iterativos, divide y vencerás, grafos, programación dinámica y problemas NP-difíciles) con 13 temas, 39
  lecciones y 104 ejercicios con su solución de referencia. Las pruebas grandes generan sus datos con una
  semilla, así que solo pasan los algoritmos con la complejidad que pide cada enunciado.
- Seis desafíos para el mundo nuevo: dos controles, tres informes por partes con el formato de los del ramo
  (la silueta de una ciudad, un párrafo repartido en líneas y un calendario de exámenes) y un examen final.
- Campo `forbid` en los ejercicios: prohíbe una regla en un ejercicio cuyo enunciado pide escribir esa parte
  a mano, como ordenar o buscar.
- Los siete juegos en el mundo nuevo, con tres niveles cada uno, y sus tableros en el ranking.
- Pétalo orquídea para el mundo nuevo, con su versión para cada tema.
- El mundo de Java sigue ahora las unidades de Programación Avanzada, en ocho módulos. Suma ocho temas, 30
  lecciones y 73 ejercicios. Los temas nuevos son sobrecarga y arreglos de objetos, sistemas con
  colecciones, diagramas de clases, asociaciones, sobrescritura y polimorfismo, diseñar con interfaces,
  responsabilidades y tres principios de diseño.
- Colecciones que «ya existen» en Java (`Bolsa`, `Riel`, `Estante`, `Fichero` y `FilaPorFecha`), como en las
  pruebas del ramo: el enunciado da sus métodos y el programa las usa sin escribirlas.
- Diagramas de clases dibujados en las lecciones y ejercicios de Java, con sus relaciones, multiplicidades y
  roles, en lugar de los que estaban hechos con texto. Los lectores de pantalla reciben una descripción.

### Cambiado

- Los fundamentos de Java leen el teclado con `BufferedReader`, y suman conversiones, arreglos de filas con
  distinto largo, paquetes y `args`. Las colecciones suman `Vector`, `Stack`, `Iterator` y `Hashtable`.
- Los certámenes de Java pasan a llamarse cátedras y examen. La primera cátedra tiene dos problemas nuevos con
  el formato del ramo, un sistema de tres niveles sobre colecciones dadas; la segunda y el examen empiezan
  con uno. Sus tableros del ranking parten de cero.
- El módulo de plotnine del mundo de datos se llama ahora «ggplot con plotnine», para que se reconozca.
- El recorrido guiado muestra en qué ayuda Pip.
- Los ejercicios y lecciones que cambiaron de tema o de nombre conservan su progreso, sus notas y su código.

### Corregido

- Las pistas de Java vuelven a mostrar los tipos entre `<` y `>`, como en `ArrayList<String>`. Antes
  desaparecían y solo se leía `ArrayList`.
- Las palabras largas y el código dentro de un texto ya no se salen de la pantalla en ventanas angostas.
- La lección de geometrías decía que `geom_smooth()` falla sin `method`. En realidad dibuja una curva
  suavizada.
- Las pestañas del espacio de trabajo ya no muestran barras de desplazamiento.
- La barra superior ya no tapa el botón para cerrar el material de apoyo.
- Importar un respaldo de una versión anterior ya no falla con los mundos que todavía no existían en ella.
- En el celular, los botones del editor caben en la pantalla y el nombre de la sección se lee completo.
- Pip ya no queda sobre el menú lateral cuando vive a la izquierda.

## [1.5.0] - 2026-12-16

### Agregado

- Mundo Estructuras en C, para el ramo Estructura de Datos. Tiene tres módulos (memoria y TDAs lineales,
  mapas y árboles, montículos y grafos) con 13 temas, 39 lecciones y 104 ejercicios con su solución de
  referencia. Cada estructura se usa primero como TDA y después se programa por dentro. Los árboles
  rojo-negro, splay y B se presentan en una lectura con preguntas.
- Siete desafíos para el mundo nuevo: tres controles, tres tareas de tres partes que construyen una
  aplicación (tickets de soporte, un catálogo de canciones y rutas entre ciudades) y un examen final.
- Biblioteca de estructuras para C: `list.h`, `stack.h`, `queue.h`, `map.h` (con tabla hash u ordenado) y
  `heap.h`. Un programa la incluye como cualquier cabecera, y la app compila solo lo que usa. Si un
  programa usa una de sus funciones sin la cabecera, el error dice cuál agregar, y los errores del
  enlazador (una función que no existe o que la biblioteca ya define) se explican en español.
- Los siete juegos en el mundo nuevo, con tres niveles cada uno, y sus tableros en el ranking.
- Pétalo menta para el mundo nuevo, con su versión para cada tema.

## [1.4.0] - 2026-12-15

### Cambiado

- Los ejercicios de Java apuntan a aprender el lenguaje y la programación orientada a objetos. Los de
  fundamentos que repetían problemas de C y de Python ahora usan la biblioteca de Java: `String`,
  `StringBuilder`, `Character`, `Math`, `Arrays` y la sobrecarga de métodos. El control 1 cambia dos
  ejercicios por un cupón de descuento y un horario de buses.
- Los ejercicios de colecciones y de archivos se resuelven dentro de clases. Los primeros de cada tema
  traen una plantilla con la clase que hay que completar, y los últimos piden diseñarla.
- Los desafíos de Java giran en torno a clases: el control 3 pide clases que guardan colecciones, el
  conversor usa una interfaz, y gastos y palabras reparten la lógica en clases propias.
- 21 enunciados traen el diagrama de clases que hay que programar, y cinco ejercicios de diseño libre lo
  muestran en la explicación, después de resolverlos. Las lecciones explican cómo se dibujan lo
  `static`, la composición, lo `protected`, las clases abstractas, las interfaces y los enum.
- Los juegos de Java suman 17 rondas con clases y objetos en el nivel 2, y las parejas de ese nivel
  trabajan con una clase `Cuenta` en lugar de una pila.

## [1.3.1] - 2026-12-15

Versión de mantenimiento: la app funciona igual.

### Cambiado

- `humans.txt` suma los motores de Java y de datos y sus librerías, corrige la lista de tipografías y
  agradece a quienes cursan los ramos sin nombrar la institución.
- `docs/RESEARCH.md` describe los cursos sin nombrar la institución.

## [1.3.0] - 2026-12-15

### Agregado

- El mundo de Java, para Programación Avanzada: cinco módulos (fundamentos, clases y objetos,
  colecciones, herencia y polimorfismo, y excepciones y archivos) con 31 lecciones en 13 temas, 104
  ejercicios, cinco controles, dos certámenes y un certamen global. El código se compila con javac de
  OpenJDK 25 y corre con TeaVM, dentro del navegador, y los errores se explican en español con la línea
  donde ocurrieron.
- El mundo de Python para datos, para Análisis Inteligente de Datos: NumPy, pandas, matplotlib y plotnine
  (el ggplot de Python), con 27 lecciones en 14 temas, 112 ejercicios, cinco controles, un certamen y un
  certamen global. Los gráficos aparecen en la consola en el orden en que el programa los muestra, y los
  ejercicios pueden leer archivos CSV y pedir gráficos.
- Los siete juegos en Java y en datos, con sus tres niveles y sus tableros en el ranking.
- Cada mundo tiene su color: mandarina para Java y uva para datos.
- Restricciones por módulo, como en los ramos: un ejercicio de práctica solo puede usar lo que el curso
  enseñó hasta su tema, y un control o certamen, lo de su módulo y los anteriores. Si las pruebas pasan
  pero el código usa algo de más adelante, el ejercicio no cuenta como resuelto y el panel de pruebas dice
  qué quitar y en qué tema se ve.
- La solución de referencia después de resolver un ejercicio, escrita solo con lo que se vio hasta ese
  punto. Al terminar un desafío, los resultados muestran la de cada ejercicio y piden confirmación antes de
  mostrar las de los que quedaron sin resolver.
- Más ejercicios en C y en Python: cada tema tiene ahora al menos ocho, de dificultad variada, y la
  práctica de los dos cursos pasa de 104 a 225 ejercicios.

### Cambiado

- La presentación, el título de la página y la imagen para redes dicen "Aprende a programar" en lugar de
  nombrar solo C y Python. La imagen para redes va sobre un fondo plano y muestra un color por mundo.
- Acerca de explica cómo corre cada lenguaje y suma los créditos de javac, TeaVM y las librerías de datos.
- Los lenguajes que vienen son C++, SQL y JavaScript.

### Corregido

- Abrir el material del tema desde un ejercicio dejaba la página congelada.
- Siglas y letras, del Certamen 3 de Python, dice "1 vez" en vez de "1 veces".

## [1.2.0] - 2026-12-13

### Agregado

- Una presentación corta la primera vez que se abre Bitbloom y un recorrido guiado por cada sección, con
  un ejemplo que se prueba ahí mismo: ejecutar una lección, completar un ejercicio hasta que pasen las
  pruebas, entregar un simulacro, jugar una ronda y más. Se puede saltar en cualquier momento y volver a ver
  desde Ajustes o desde el menú de Pip.
- Quienes ya usaban Bitbloom reciben una sola invitación para verlo.
- Tres juegos nuevos: Traza (escribir exactamente lo que imprime un programa), Completa (elegir la pieza
  que falta para que imprima lo pedido) y Parejas (unir expresiones con sus valores contra el reloj).
- Cada juego tiene tres niveles que siguen el curso, con un récord propio por nivel. Los récords
  anteriores quedan en el nivel Fácil.
- Al terminar una partida se repasa cada ronda con su código; las falladas vienen abiertas, con la
  respuesta correcta y su explicación.
- Más rondas en los juegos que ya existían, por lenguaje: 13 más en Predice la salida, 15 en Caza el bug,
  9 programas en Ordena el código y uno en Teclado veloz.
- Cinco desafíos nuevos de Python, todos de 90 minutos: el Control 3, una forma B de cada certamen y un
  certamen global con seis preguntas de todo el curso. Traen 18 ejercicios nuevos, como validar tarjetas con
  el algoritmo de Luhn, la constante de Kaprekar, una sopa de letras o comparar dos formas de contar votos.
- Tres temas que cambian de color solos y se desbloquean subiendo de nivel: Floración (nivel 7) pasa de
  verde menta a rosa a medida que cumples tu meta del día, Cielo (nivel 11) toma el color del cielo según
  la hora y Aurora (nivel 15) va de verde a violeta y magenta cada diez minutos. El contraste es el mismo en
  todo momento y no cambian mientras escribes código.
- Seis fondos para elegir en Ajustes, en vez del interruptor de la textura: Pétalos, Símbolos (nivel 3),
  Hojas (nivel 6), Bits en flor (nivel 9), Pétalos al viento (nivel 13), que caen muy despacio, y Jardín
  (nivel 17), una franja de flores al pie de la pantalla. Cada uno toma los colores del tema.
- Un ranking global en los juegos y desafíos, opcional: con un apodo, tu mejor resultado en cada nivel y en
  cada desafío entra a un ranking semanal y a uno histórico. En los juegos gana el puntaje y desempata el
  tiempo; en los desafíos, los ejercicios resueltos y luego el tiempo al estilo ICPC, con 5 minutos por
  cada comprobación fallida. Muestra a los diez primeros y a quienes van justo antes y después de ti, y se
  puede salir en cualquier momento borrando todo del servidor.

### Cambiado

- Pip habla sin que le preguntes solo cuando importa: al subir de nivel, ganar un logro, cumplir la meta, hacer un récord o terminar un desafío. "Cuánto habla" pasa a ser "Cuándo habla", con "Si le hablo", "Lo importante" (por defecto) y "Seguido".
- Durante una ronda de un juego o un desafío con tiempo, Pip no interrumpe: lo importante lo dice al
  terminar.
- En los juegos, el reloj se detiene al responder para leer la explicación con calma, y sigue al pulsar
  "Siguiente".
- La sala de juegos agrupa los juegos por lo que se practica y cada uno abre una antesala con sus reglas,
  los niveles y el récord de cada nivel.
- Los botones ya no terminan en una flecha.
- En un desafío con más de cuatro ejercicios, las pestañas muestran solo el número y la abierta, el título.
- Las pistas sobre un error ya no interrumpen: aparece una ampolleta junto a Pip y la pista queda en su menú.
- La versión pequeña de Pip pasea, se deja tomar y celebra igual que la normal.
- La letra de la interfaz y del código pasa a ser Atkinson Hyperlegible, pensada para que ninguna letra se
  confunda con otra. El logo conserva su letra.
- Las secciones muestran menos a la vez: la barra superior queda en tres indicadores compactos, Inicio se
  reduce a lo siguiente que conviene hacer, la meta de hoy y la agenda cuando hay algo próximo, y las
  tarjetas de temas, ejercicios y desafíos muestran solo lo necesario.
- En Practicar, la dificultad y el tema quedan detrás de "Filtros".
- El fondo es liso por defecto, y la trama de pétalos pasa a ser uno de los fondos de Ajustes.
- Los indicadores vacíos se distinguen mejor en los temas oscuros.

### Eliminado

- La voz de Pip, con sus ajustes de timbre, tono y velocidad.

## [1.1.0] - 2026-12-12

Bitbloom cambia de cara: nueva identidad visual, una voz nueva para Pip y Pip paseando por la pantalla.

### Cambiado

- Nueva identidad visual: cada sección y cada juego toma uno de seis colores (lima, cielo, sol, mandarina,
  rosa y uva) en varias tonalidades, con superficies planas y botones que se apoyan en una base de su mismo
  color.
- La tipografía pasa a ser Recursive, servida desde la propia app, en lugar de tres familias distintas.
- Los títulos de sección son insignias de color en lugar de etiquetas en mayúsculas.
- Los créditos de Acerca de son más llamativos y muestran solo el perfil del autor.
- La voz de Pip canta una nota suave por sílaba, con una melodía que sigue la frase y su ánimo. Sus picos
  quedan entre 7 y 16 dB más bajos y casi no tiene agudos ásperos.
- Los sonidos de error y de cuenta regresiva son más suaves.
- La acción de GitHub que prepara Node pasa a la versión 7.

### Agregado

- Botón "Instalar Bitbloom" en Acerca de, para instalarla como app y usarla sin conexión.
- Tres timbres para la voz de Pip: Burbuja, Campanita y Silbido. El tono, la velocidad y la personalidad
  se mantienen.
- Pip pasea por la pantalla: camina por el borde inferior, se sube a las tarjetas, se asoma por los bordes,
  se deja arrastrar y lanzar, da una voltereta con pétalos al celebrar y hace gestos pequeños mientras
  espera. Se apaga con "Pasear por la pantalla" en Ajustes, y desde su menú se le puede pedir que dé una
  vuelta.

### Corregido

- Los números de línea del editor tienen un contraste de al menos 4,5:1 en ambos temas.

## [1.0.1] - 2026-12-12

Versión de mantenimiento: la app funciona igual.

### Cambiado

- Las acciones de GitHub que revisan y publican el proyecto pasan a sus versiones más recientes.
- Dependabot deja de proponer TypeScript 7, que `typescript-eslint` todavía no soporta.

## [1.0.0] - 2026-12-12

Primera versión pública.

### Curso

- C, para Fundamentos de Programación: 3 módulos, 16 temas, 28 lecciones y 58 ejercicios. Va desde `printf`
  y `scanf` hasta recursividad, punteros, arreglos, matrices, structs, `qsort`, `bsearch`, memoria dinámica,
  cadenas y archivos.
- Python, para Fundamentos de Algoritmos: 3 módulos, 12 temas, 19 lecciones y 46 ejercicios. Va desde la
  entrada y salida hasta ciclos, descomposición numérica, funciones, listas, tuplas y cadenas, incluido un
  tema para leer e interpretar errores.
- Desafíos con tiempo para cada lenguaje: dos controles y tres certámenes.
- Rondas para los cuatro minijuegos en ambos lenguajes.

### Aplicación

- Lecciones con ejemplos que se editan y ejecutan en la página, y preguntas rápidas.
- Espacio de práctica con editor, consola interactiva, archivos de entrada y salida, pruebas visibles y
  ocultas, pistas graduales, solución, explicación y modo examen.
- C compilado con Clang 22 y Python con CPython 3.14, ambos en WebAssembly dentro de Web Workers, con
  errores marcados en la línea y explicados en español.
- Controles y certámenes con tiempo, puntaje y revisión de los ejercicios pendientes.
- Minijuegos: Predice la salida, Caza el bug, Ordena el código y Teclado veloz.
- XP, niveles, racha diaria, logros, recompensas desbloqueables, mapa de actividad y agenda.
- Pip, un compañero animado con voz sintetizada que explica cada sección, da pistas y celebra los avances.
- Recorrido inicial, ajustes de apariencia, editor, compañero, aprendizaje y sonido, y respaldo del
  progreso en JSON.
- Aplicación instalable que funciona sin conexión, con aviso cuando hay una versión nueva.
- La interfaz carga unos 84 kB comprimidos al inicio; el resto se descarga a medida que se usa.

[Sin publicar]: https://github.com/Dakotahh1/bitbloom/compare/v1.6.3...HEAD
[1.6.3]: https://github.com/Dakotahh1/bitbloom/compare/v1.6.2...v1.6.3
[1.6.2]: https://github.com/Dakotahh1/bitbloom/compare/v1.6.1...v1.6.2
[1.6.1]: https://github.com/Dakotahh1/bitbloom/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/Dakotahh1/bitbloom/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/Dakotahh1/bitbloom/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/Dakotahh1/bitbloom/compare/v1.3.1...v1.4.0
[1.3.1]: https://github.com/Dakotahh1/bitbloom/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/Dakotahh1/bitbloom/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/Dakotahh1/bitbloom/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/Dakotahh1/bitbloom/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/Dakotahh1/bitbloom/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/Dakotahh1/bitbloom/releases/tag/v1.0.0
