---
title: Un gato de texto
difficulty: media
minutes: 8
tags:
  - printf
  - escape
summary: Dibuja un gato con caracteres, cuidando las barras invertidas y los espacios.
hints:
  - La barra invertida se escribe \\ dentro de printf, aunque en pantalla se vea una sola.
  - text: La primera y la tercera línea empiezan con un espacio. Cópialo también.
    after: 2
tests:
  - in: ''
    out: " /\\_/\\\n( o.o )  \"Miau\"\n > ^ <\n/_____\\\n"
---

Dibuja este gato en la consola. La primera y la tercera línea empiezan con un espacio, y entre el gato y su `"Miau"` hay dos espacios.

```output
 /\_/\
( o.o )  "Miau"
 > ^ <
/_____\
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
    printf(" /\\_/\\\n");
    printf("( o.o )  \"Miau\"\n");
    printf(" > ^ <\n");
    printf("/_____\\\n");
    return 0;
}
```

<!-- explicacion -->
Cada barra invertida del dibujo se escribe doble en el código. En la primera línea quedan juntas la `\\` de la oreja y el `\n` del salto, por eso termina en `\\\n`: tres barras y una `n`. Las comillas del maullido se escriben `\"`.

<!-- pasos -->
1. Cuenta los espacios de cada línea: la primera y la tercera empiezan con uno.
2. Escribe las cuatro líneas por separado, con las barras invertidas escritas dos veces.
3. En la segunda, deja dos espacios después del gato y usa la secuencia de escape de las comillas.
4. Compara tu gato con el del enunciado antes de comprobar.

<!-- ojo -->
El maullido va entre comillas, y esas comillas también son parte del dibujo.

<!-- pregunta -->
```quiz
question: ¿Cuál de estas líneas del gato no lleva ninguna barra invertida?
options:
  - La primera
  - La tercera
  - La cuarta
answer: 1
explain: La primera lleva dos y la cuarta una, al final. En el código, cada una se escribe dos veces.
```
