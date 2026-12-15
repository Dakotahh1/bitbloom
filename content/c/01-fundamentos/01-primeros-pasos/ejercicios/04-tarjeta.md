---
title: Tarjeta de presentación
difficulty: facil
minutes: 5
tags:
  - printf
  - formato
summary: Muestra una tarjeta enmarcada, cuidando que todas sus líneas midan lo mismo.
hints:
  - Escribe un printf por línea y termina cada una con \n.
  - text: Todas las líneas tienen 26 caracteres, igual que el borde. Los espacios que faltan van antes de la barra de la derecha.
    after: 2
tests:
  - in: ''
    out: |
      +------------------------+
      |  Pip                   |
      |  Programador en curso  |
      |  Lenguaje favorito: C  |
      +------------------------+
---

Muestra esta tarjeta de presentación tal como aparece. Los bordes de arriba y de abajo tienen 24 guiones entre los signos `+`, y cada línea del medio mide lo mismo que el borde: los espacios que faltan van antes de la barra `|` de la derecha.

```output
+------------------------+
|  Pip                   |
|  Programador en curso  |
|  Lenguaje favorito: C  |
+------------------------+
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
    printf("+------------------------+\n");
    printf("|  Pip                   |\n");
    printf("|  Programador en curso  |\n");
    printf("|  Lenguaje favorito: C  |\n");
    printf("+------------------------+\n");
    return 0;
}
```

<!-- explicacion -->
Cada línea de la tarjeta es un `printf` con su `\n` al final. El texto entre comillas se muestra tal cual, con sus espacios, así que la única dificultad está en contar: las líneas del medio llevan la barra de la izquierda, dos espacios, el texto y los espacios que faltan para llegar a 26 caracteres.
