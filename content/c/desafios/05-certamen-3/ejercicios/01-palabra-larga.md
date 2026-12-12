---
title: La palabra más larga
difficulty: media
minutes: 25
tags:
  - cadenas
  - fgets
summary: Encuentra la palabra más larga de una frase y cuántas letras tiene.
tests:
  - in: El puerto principal de Chile
    out: |
      principal (9 letras)
  - in: sol
    out: |
      sol (3 letras)
  - in: '  dos   espacios  entre   palabras '
    hidden: true
    out: |
      espacios (8 letras)
  - in: uno dos tres
    hidden: true
    out: |
      tres (4 letras)
---

Lee una línea de texto (máximo 200 caracteres, sin tildes). Las palabras están separadas por uno o más espacios. Muestra la palabra más larga y su largo; si hay empate, la primera que aparece.

Con la entrada `El puerto principal de Chile`:

```output
principal (9 letras)
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char linea[202];
    fgets(linea, sizeof(linea), stdin);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char linea[202];
    fgets(linea, sizeof(linea), stdin);
    linea[strcspn(linea, "\n")] = '\0';

    int mejorInicio = 0, mejorLargo = 0;
    int i = 0;
    while (linea[i] != '\0') {
        while (linea[i] != '\0' && isspace(linea[i])) {
            i++;
        }
        int inicio = i;
        while (linea[i] != '\0' && !isspace(linea[i])) {
            i++;
        }
        int largo = i - inicio;
        if (largo > mejorLargo) {
            mejorLargo = largo;
            mejorInicio = inicio;
        }
    }

    printf("%.*s (%d letras)\n", mejorLargo, linea + mejorInicio, mejorLargo);
    return 0;
}
```

<!-- explicacion -->
Cada vuelta del ciclo externo salta los espacios y después avanza mientras haya letras: lo recorrido es una palabra. El formato `%.*s` muestra solo `mejorLargo` caracteres a partir de la posición de inicio, sin necesidad de copiar la palabra a otro arreglo.
