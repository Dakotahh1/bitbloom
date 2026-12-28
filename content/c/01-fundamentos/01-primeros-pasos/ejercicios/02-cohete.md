---
title: Cohete de texto
difficulty: facil
minutes: 6
tags:
  - printf
  - escape
summary: Dibuja un cohete con caracteres, cuidando las barras invertidas.
hints:
  - Para mostrar una barra invertida necesitas escribir dos dentro de las comillas.
  - text: La punta del cohete, `/\`, se escribe `printf("   /\\\n");`. Ahí `\\` muestra una sola barra invertida y `\n` es el salto de línea.
    after: 2
tests:
  - in: ''
    out: |2
         /\
        /  \
        |  |
        |BB|
       /|  |\
      /_|__|_\
         ||
---

Muestra este cohete, carácter por carácter:

```output
   /\
  /  \
  |  |
  |BB|
 /|  |\
/_|__|_\
   ||
```

Ojo con la barra invertida `\`: dentro de un texto de C empieza una secuencia de escape, así que para mostrar una sola debes escribir `\\`.

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    printf("   /\\\n");

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    printf("   /\\\n");
    printf("  /  \\\n");
    printf("  |  |\n");
    printf("  |BB|\n");
    printf(" /|  |\\\n");
    printf("/_|__|_\\\n");
    printf("   ||\n");
    return 0;
}
```

<!-- explicacion -->
En la línea `printf("   /\\\n");` hay tres barras seguidas: las dos primeras forman `\\`, que muestra una barra, y la tercera empieza el `\n`. Cuando un dibujo tiene muchas barras conviene escribir una línea, ejecutar y revisar antes de seguir.

<!-- pasos -->
1. Copia el dibujo línea por línea: cada una se muestra por separado y termina con un salto.
2. Cuenta los espacios del principio de cada línea antes de escribirla.
3. Marca en el dibujo dónde hay barras invertidas: cada una se escribe dos veces dentro del texto.
4. Ejecuta y compara con el enunciado, de arriba hacia abajo.

<!-- ojo -->
Varias líneas terminan en una barra invertida: esa barra y el salto de línea son dos secuencias distintas, una al lado de la otra.

<!-- pregunta -->
```quiz
question: La última línea del cohete son las llamas. ¿Cuántos espacios van antes?
options:
  - "2"
  - "3"
  - "4"
answer: 1
explain: Quedan justo debajo de la punta, que también empieza después de tres espacios.
```
