---
title: Hola, Bitbloom
difficulty: facil
minutes: 3
tags:
  - printf
summary: Muestra dos líneas de texto exactamente como se piden.
hints:
  - Cada línea necesita su propio \n al final.
  - text: 'Revisa mayúsculas, espacios y la coma: la salida debe ser idéntica.'
    after: 2
tests:
  - in: ''
    out: |
      Hola, Bitbloom
      Estoy aprendiendo C
---

Escribe un programa que muestre exactamente estas dos líneas:

```output
Hola, Bitbloom
Estoy aprendiendo C
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    // Escribe aquí tus printf

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    printf("Hola, Bitbloom\n");
    printf("Estoy aprendiendo C\n");
    return 0;
}
```

<!-- explicacion -->
Cada `printf` muestra una línea y el `\n` del final hace el salto. También podrías hacerlo con un solo `printf("Hola, Bitbloom\nEstoy aprendiendo C\n");`, las dos formas son correctas.
