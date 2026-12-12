---
title: Contar vocales
difficulty: facil
minutes: 8
tags:
  - cadenas
  - fgets
summary: Lee una frase completa y cuenta sus vocales, mayúsculas o minúsculas.
hints:
  - Lee la línea con fgets y recórrela hasta el '\0'.
  - text: Convierte cada carácter con tolower antes de comparar, así solo revisas las cinco vocales minúsculas.
    after: 2
tests:
  - in: Hola Mundo
    out: |
      Vocales: 4
  - in: xyz
    out: |
      Vocales: 0
  - in: AEIOU aeiou
    hidden: true
    out: |
      Vocales: 10
  - in: El Puerto de Valparaiso
    hidden: true
    out: |
      Vocales: 10
---

Lee una línea de texto (máximo 200 caracteres, sin tildes) y muestra cuántas vocales tiene. Cuentan tanto las mayúsculas como las minúsculas.

Con la entrada `Hola Mundo`:

```output
Vocales: 4
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char linea[201];
    fgets(linea, sizeof(linea), stdin);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <ctype.h>

int esVocal(char c) {
    c = tolower(c);
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int main(void) {
    char linea[201];
    fgets(linea, sizeof(linea), stdin);

    int vocales = 0;
    for (int i = 0; linea[i] != '\0'; i++) {
        if (esVocal(linea[i])) {
            vocales++;
        }
    }
    printf("Vocales: %d\n", vocales);
    return 0;
}
```

<!-- explicacion -->
Pasar cada letra a minúscula reduce diez comparaciones a cinco. Aquí no hace falta quitar el `'\n'` que deja `fgets`, porque no es una vocal y no afecta el conteo.
