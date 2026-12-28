---
title: Mayúscula al comienzo de cada palabra
difficulty: facil
minutes: 10
tags:
  - cadenas
  - ctype.h
summary: Corrige una frase para que cada palabra empiece con mayúscula y siga en minúsculas.
hints:
  - Lee la línea con fgets y quítale el salto de línea con strcspn.
  - text: Una letra empieza una palabra si está en la posición 0 o si el carácter anterior es un espacio.
    after: 2
  - text: Usa toupper para la primera letra de cada palabra y tolower para las demás.
    after: 3
tests:
  - in: hola MUNDO cruel
    out: |
      Hola Mundo Cruel
  - in: a b c
    out: |
      A B C
  - in: EL ULTIMO DIA
    hidden: true
    out: |
      El Ultimo Dia
  - in: x
    hidden: true
    out: |
      X
  - in: dos  espacios
    hidden: true
    out: |
      Dos  Espacios
---

Lee una frase sin tildes ni eñes, de hasta 200 caracteres, y muéstrala con la primera letra de cada palabra en mayúscula y el resto en minúscula. Las palabras están separadas por espacios, y los espacios se conservan tal cual.

Con la entrada `hola MUNDO cruel`:

```output
Hola Mundo Cruel
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char linea[201];
    fgets(linea, sizeof(linea), stdin);
    linea[strcspn(linea, "\n")] = '\0';

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char linea[201];
    fgets(linea, sizeof(linea), stdin);
    linea[strcspn(linea, "\n")] = '\0';
    for (int i = 0; linea[i] != '\0'; i++) {
        if (i == 0 || linea[i - 1] == ' ') {
            linea[i] = toupper(linea[i]);
        } else {
            linea[i] = tolower(linea[i]);
        }
    }
    printf("%s\n", linea);
    return 0;
}
```

<!-- explicacion -->
La cadena se modifica en su lugar, carácter por carácter, hasta llegar al `'\0'` que marca el final. Mirar `linea[i - 1]` es seguro porque la condición `i == 0` va primero en el `||`: en la posición 0 el programa ya sabe que es inicio de palabra y no lee fuera de la cadena. `toupper` y `tolower` dejan igual lo que no es letra, así que los espacios no cambian.

<!-- pasos -->
1. Recorre la frase carácter por carácter.
2. Averigua si cada uno empieza una palabra: es el primero de todos o viene después de un espacio.
3. Si empieza una palabra, pásalo a mayúscula. Si no, a minúscula.
4. Muestra la frase.

<!-- ojo -->
El resto de cada palabra va en minúscula, aunque haya llegado en mayúscula.
