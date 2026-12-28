---
title: ¿Es segura la contraseña?
difficulty: media
minutes: 12
tags:
  - cadenas
  - ctype.h
summary: Revisa una contraseña contra cinco reglas y muestra todas las que no cumple.
hints:
  - Recorre la contraseña una vez y cuenta mayúsculas, minúsculas, dígitos y espacios con isupper, islower, isdigit e isspace.
  - text: Después del recorrido, revisa cada regla con un if propio, no con else if, para mostrar todas las que fallan.
    after: 2
tests:
  - in: Hola1234
    out: |
      Contraseña segura
  - in: hola
    out: |
      Muy corta: tiene 4 caracteres
      Le falta una mayúscula
      Le falta un dígito
  - in: CLAVE SEGURA 9
    hidden: true
    out: |
      Le falta una minúscula
      No puede tener espacios
  - in: abcdefgh
    hidden: true
    out: |
      Le falta una mayúscula
      Le falta un dígito
  - in: Abc 1
    hidden: true
    out: |
      Muy corta: tiene 5 caracteres
      No puede tener espacios
---

Una contraseña es segura si cumple todas estas reglas. Lee una contraseña (una línea de hasta 100 caracteres, sin tildes) y muestra, en este orden, los mensajes de las reglas que no cumple:

| Regla | Mensaje si falla |
| --- | --- |
| tener al menos 8 caracteres | `Muy corta: tiene N caracteres` |
| tener una mayúscula | `Le falta una mayúscula` |
| tener una minúscula | `Le falta una minúscula` |
| tener un dígito | `Le falta un dígito` |
| no tener espacios | `No puede tener espacios` |

Si cumple todas, muestra `Contraseña segura`.

Con la entrada `hola`:

```output
Muy corta: tiene 4 caracteres
Le falta una mayúscula
Le falta un dígito
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char clave[101];
    fgets(clave, sizeof(clave), stdin);
    clave[strcspn(clave, "\n")] = '\0';

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char clave[101];
    fgets(clave, sizeof(clave), stdin);
    clave[strcspn(clave, "\n")] = '\0';
    int largo = strlen(clave);
    int mayusculas = 0, minusculas = 0, digitos = 0, espacios = 0;
    for (int i = 0; i < largo; i++) {
        if (isupper(clave[i])) {
            mayusculas++;
        } else if (islower(clave[i])) {
            minusculas++;
        } else if (isdigit(clave[i])) {
            digitos++;
        } else if (isspace(clave[i])) {
            espacios++;
        }
    }
    int problemas = 0;
    if (largo < 8) {
        printf("Muy corta: tiene %d caracteres\n", largo);
        problemas++;
    }
    if (mayusculas == 0) {
        printf("Le falta una mayúscula\n");
        problemas++;
    }
    if (minusculas == 0) {
        printf("Le falta una minúscula\n");
        problemas++;
    }
    if (digitos == 0) {
        printf("Le falta un dígito\n");
        problemas++;
    }
    if (espacios > 0) {
        printf("No puede tener espacios\n");
        problemas++;
    }
    if (problemas == 0) {
        printf("Contraseña segura\n");
    }
    return 0;
}
```

<!-- explicacion -->
Un solo recorrido junta toda la información y después cada regla se decide por separado. Los cinco `if` son independientes a propósito: con `else if`, el programa mostraría solo el primer problema y el usuario tendría que adivinar el resto. El contador `problemas` sirve únicamente para saber si hay que felicitar al final.

<!-- pasos -->
1. Averigua el largo de la contraseña.
2. Recórrela contando mayúsculas, minúsculas, dígitos y espacios.
3. Revisa las reglas en el orden de la tabla y muestra el mensaje de cada una que falle.
4. Lleva la cuenta de las que fallaron: si no hubo ninguna, es segura.

<!-- ojo -->
Pueden fallar varias reglas a la vez, y los mensajes salen en el orden de la tabla.
