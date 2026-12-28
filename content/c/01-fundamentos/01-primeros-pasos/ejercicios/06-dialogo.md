---
title: Un diálogo con comillas
difficulty: media
minutes: 8
tags:
  - printf
  - escape
summary: Muestra un diálogo que incluye comillas y barras invertidas.
hints:
  - Las comillas dobles dentro del texto se escriben \".
  - text: Para que aparezcan los caracteres \ y n tal cual, la barra tiene que ir doble. Una barra que se ve en pantalla siempre se escribe \\ en el código.
    after: 2
tests:
  - in: ''
    out: |
      Ana: "¿Por qué no salta de línea?"
      Pip: "Te faltó el \n al final."
      Pip: "Y una barra se escribe \\."
---

Muestra este diálogo exactamente igual. Ojo: en la segunda línea se ven los caracteres `\` y `n` (no un salto de línea), y en la tercera se ven dos barras seguidas.

```output
Ana: "¿Por qué no salta de línea?"
Pip: "Te faltó el \n al final."
Pip: "Y una barra se escribe \\."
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
    printf("Ana: \"¿Por qué no salta de línea?\"\n");
    printf("Pip: \"Te faltó el \\n al final.\"\n");
    printf("Pip: \"Y una barra se escribe \\\\.\"\n");
    return 0;
}
```

<!-- explicacion -->
Dentro de `printf`, la barra invertida empieza una secuencia de escape. `\"` muestra una comilla sin cerrar el texto y `\\` muestra una barra. Por eso, para que se vea `\n` hay que escribir `\\n`, y para que se vean dos barras hay que escribir cuatro.

<!-- pasos -->
1. Escribe cada línea por separado y marca las comillas: todas las que se ven necesitan su secuencia de escape.
2. En la segunda línea, haz que se vean la barra y la letra, en vez de saltar de línea.
3. En la tercera, cuenta cuántas barras se ven y escribe el doble.
4. Termina cada línea con un salto de verdad.

<!-- ojo -->
Una cosa es el salto que termina cada frase y otra la barra y la letra que tienen que verse en la pantalla.

<!-- pregunta -->
```quiz
question: En la segunda línea, ¿qué se tiene que ver después de «Te faltó el»?
options:
  - Un salto de línea
  - Una barra invertida seguida de la letra n
  - Nada, porque es una secuencia de escape
answer: 1
explain: Pip está mostrando cómo se escribe el salto, así que la barra y la letra se ven como dos caracteres.
```
