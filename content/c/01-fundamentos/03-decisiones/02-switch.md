---
title: switch para menús y opciones
minutes: 8
---

Cuando comparas una misma variable con varios valores exactos, una cadena de `else if` se vuelve larga. Para ese caso existe `switch`:

```c run
#include <stdio.h>

int main(void) {
    int opcion = 2;

    switch (opcion) {
        case 1:
            printf("Ver saldo\n");
            break;
        case 2:
            printf("Cargar tarjeta\n");
            break;
        case 3:
            printf("Salir\n");
            break;
        default:
            printf("Opción no válida\n");
    }
    return 0;
}
```

`switch` salta directo al `case` que coincide con el valor. `default` se ejecuta cuando ningún caso coincide, igual que el `else` final.

## No olvides el break

`break` termina el `switch`. Si lo omites, el programa sigue ejecutando los casos de abajo aunque no coincidan. A veces eso se usa a propósito para agrupar casos:

```c run
#include <stdio.h>

int main(void) {
    char letra = 'e';

    switch (letra) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            printf("Es vocal\n");
            break;
        default:
            printf("No es vocal\n");
    }
    return 0;
}
```

```pip
idea: Cada `case` termina con su `break`. Sin él, el programa sigue de largo por los casos de abajo.
question: En el menú del ejemplo borras todos los break y la opción es 1. ¿Qué se muestra?
options:
  - Solo Ver saldo
  - Las cuatro líneas
  - Nada
answer: 1
explain: Entra en el caso 1 y sigue hacia abajo, con el default incluido, porque nada lo detiene.
```

## Cuándo usar cada uno

- `switch` sirve solo para comparar igualdad con valores constantes enteros o caracteres: `case 1`, `case 'a'`.
- Para rangos (`nota >= 4.0`), decimales o condiciones combinadas, usa `if`.

```quiz
question: ¿Qué pasa si un case no tiene break?
options:
  - "El compilador marca un error"
  - "Se ejecutan también los casos siguientes"
  - "Se salta al default"
answer: 1
explain: "Sin break, la ejecución continúa hacia abajo por los casos siguientes hasta encontrar un break o el final del switch."
```
