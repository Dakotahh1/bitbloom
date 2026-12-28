---
title: De segundos a horas
difficulty: media
minutes: 8
tags:
  - división entera
  - módulo
summary: Convierte una cantidad de segundos en horas, minutos y segundos.
hints:
  - Una hora tiene 3600 segundos. ¿Cuántas horas completas caben? Eso es una división entera.
  - text: Lo que sobra después de sacar las horas se obtiene con %. Repite la idea con los minutos.
    after: 2
tests:
  - in: '7509'
    out: |
      2 h 5 min 9 s
  - in: '59'
    out: |
      0 h 0 min 59 s
  - in: '3600'
    hidden: true
    out: |
      1 h 0 min 0 s
  - in: '86399'
    hidden: true
    out: |
      23 h 59 min 59 s
---

El cronómetro de una carrera entrega el tiempo total en segundos. Escribe un programa que lea esa cantidad (un entero) y la muestre en horas, minutos y segundos.

Con la entrada `7509`:

```output
2 h 5 min 9 s
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int total;
    scanf("%d", &total);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int total;
    scanf("%d", &total);
    int horas = total / 3600;
    int minutos = (total % 3600) / 60;
    int segundos = total % 60;
    printf("%d h %d min %d s\n", horas, minutos, segundos);
    return 0;
}
```

<!-- explicacion -->
`total / 3600` cuenta las horas completas. `total % 3600` es lo que sobra después de quitar esas horas, y al dividirlo por 60 salen los minutos. Los segundos que quedan son el resto de dividir por 60. Todo es división entera, así que no hace falta ningún `if`.

<!-- pasos -->
1. Guarda el total de segundos en una variable entera.
2. Piensa cuántos segundos tiene una hora: las horas son las veces completas que cabe en el total.
3. Con los segundos que sobran, calcula los minutos de la misma manera.
4. Lo que sobra de los minutos son los segundos. Muestra los tres valores en una línea.

<!-- ojo -->
Los tres valores se muestran siempre, aunque alguno sea cero.
