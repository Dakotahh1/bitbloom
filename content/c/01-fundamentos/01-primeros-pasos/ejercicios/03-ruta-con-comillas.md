---
title: Ruta con comillas
difficulty: media
minutes: 6
tags:
  - printf
  - escape
summary: Combina comillas, barras y tabulaciones en una misma salida.
hints:
  - Las comillas dobles dentro del texto se escriben como \".
  - text: Entre `Archivo:` y la comilla hay una tabulación, que se escribe `\t`.
    after: 2
tests:
  - in: ''
    out: "Archivo:\t\"C:\\Users\\pip\\tareas\\main.c\"\nEstado:\t\"listo\"\n"
---

Un programa de respaldo necesita mostrar este mensaje. Entre `Archivo:` y la comilla de apertura hay **una tabulación** (`\t`), no espacios.

```output
Archivo:	"C:\Users\pip\tareas\main.c"
Estado:	"listo"
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    printf("Archivo:\t\"C:\\Users\\pip\\tareas\\main.c\"\n");
    printf("Estado:\t\"listo\"\n");
    return 0;
}
```

<!-- explicacion -->
Aquí aparecen juntas tres secuencias de escape: `\t` para la tabulación, `\"` para cada comilla y `\\` para cada barra de la ruta. Un detalle traicionero: si escribes `\t` dentro de la ruta pensando en la carpeta `tareas`, C lo interpreta como tabulación. Por eso la ruta lleva `\\tareas`.

<!-- pasos -->
1. Mira la primera línea y marca lo que no se puede escribir directo: la tabulación, las comillas y las barras invertidas.
2. Cambia cada uno por su secuencia de escape y deja el resto como texto normal.
3. Haz lo mismo con la segunda línea.
4. Termina las dos con un salto.

<!-- ojo -->
Entre los dos puntos y la comilla hay una tabulación, no espacios.

<!-- pregunta -->
```quiz
question: ¿Cuántas barras invertidas se tienen que ver en la ruta?
options:
  - "4"
  - "5"
  - "8"
answer: 0
explain: "Se ven cuatro: una antes de cada carpeta y otra antes del archivo. En el código escribes el doble, porque cada una lleva su secuencia de escape."
```
