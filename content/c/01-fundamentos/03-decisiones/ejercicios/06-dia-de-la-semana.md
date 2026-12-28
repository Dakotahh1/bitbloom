---
title: Día de la semana
difficulty: facil
minutes: 6
tags:
  - switch
summary: Muestra el nombre del día que corresponde a un número del 1 al 7.
hints:
  - Usa un switch sobre el número, con un case para cada día.
  - text: No olvides el break al final de cada case, y usa default para los números fuera de rango.
    after: 2
tests:
  - in: '3'
    out: |
      Miércoles
  - in: '8'
    out: |
      Día inválido
  - in: '1'
    hidden: true
    out: |
      Lunes
  - in: '7'
    hidden: true
    out: |
      Domingo
  - in: '0'
    hidden: true
    out: |
      Día inválido
  - in: '6'
    hidden: true
    out: |
      Sábado
---

Lee un número del 1 al 7 y muestra el día de la semana que le corresponde, contando el lunes como el día 1. Si el número está fuera de ese rango, muestra `Día inválido`.

Con la entrada `3`:

```output
Miércoles
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int dia;
    scanf("%d", &dia);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int dia;
    scanf("%d", &dia);
    switch (dia) {
        case 1:
            printf("Lunes\n");
            break;
        case 2:
            printf("Martes\n");
            break;
        case 3:
            printf("Miércoles\n");
            break;
        case 4:
            printf("Jueves\n");
            break;
        case 5:
            printf("Viernes\n");
            break;
        case 6:
            printf("Sábado\n");
            break;
        case 7:
            printf("Domingo\n");
            break;
        default:
            printf("Día inválido\n");
    }
    return 0;
}
```

<!-- explicacion -->
`switch` compara el número con cada `case` y salta directo al que coincide, lo que se lee mejor que siete `else if` seguidos. El `break` corta la ejecución al terminar cada día; sin él, el programa seguiría mostrando los días siguientes. `default` atrapa todo lo que no calzó con ningún caso.

<!-- pasos -->
1. Lee el número.
2. Compáralo con cada valor del 1 al 7 y muestra el nombre del día que le toca.
3. Cierra cada caso para que no siga con el de abajo.
4. Deja un caso final para los números que no son ningún día.

<!-- ojo -->
La semana empieza en lunes, y no todos los números corresponden a un día.
