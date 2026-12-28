---
title: Hora de llegada
difficulty: dificil
minutes: 12
tags:
  - módulo
  - formato
summary: Calcula a qué hora llega un viaje y cuántos días después, solo con divisiones y restos.
hints:
  - Pasa la hora de salida a minutos desde la medianoche y súmale la duración.
  - text: Un día tiene 1440 minutos. La división entera por 1440 da los días que pasaron y el resto da los minutos dentro del día de llegada.
    after: 2
  - text: Con esos minutos del día, la hora es la división por 60 y los minutos son el resto. Muéstralos con %02d.
    after: 3
tests:
  - in: |-
      22 30
      300
    out: |
      Llegada: 03:30
      Días después: 1
  - in: |-
      8 15
      45
    out: |
      Llegada: 09:00
      Días después: 0
  - in: |-
      23 59
      1
    hidden: true
    out: |
      Llegada: 00:00
      Días después: 1
  - in: |-
      0 0
      4320
    hidden: true
    out: |
      Llegada: 00:00
      Días después: 3
  - in: |-
      13 5
      1000
    hidden: true
    out: |
      Llegada: 05:45
      Días después: 1
---

Un bus sale a una hora dada y el viaje dura cierta cantidad de minutos. Lee la hora de salida (horas y minutos, en formato de 24 horas) y la duración del viaje en minutos. Muestra la hora de llegada y cuántos días después llega.

Para que la hora siempre tenga dos cifras, usa `%02d` en `printf`: muestra el número con al menos dos cifras y rellena con un cero a la izquierda, así `3` se ve como `03`.

Con la entrada:

```
22 30
300
```

La salida es:

```output
Llegada: 03:30
Días después: 1
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int horas, minutos, duracion;
    scanf("%d %d %d", &horas, &minutos, &duracion);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int horas, minutos, duracion;
    scanf("%d %d %d", &horas, &minutos, &duracion);
    int total = horas * 60 + minutos + duracion;
    int dias = total / 1440;
    int del_dia = total % 1440;
    printf("Llegada: %02d:%02d\n", del_dia / 60, del_dia % 60);
    printf("Días después: %d\n", dias);
    return 0;
}
```

<!-- explicacion -->
Trabajar todo en minutos evita tener que sumar horas y minutos por separado. `total / 1440` cuenta los días completos que pasaron, y `total % 1440` deja los minutos dentro del día de llegada, que vuelven a separarse en horas y minutos con `/ 60` y `% 60`. Así el cambio de día sale solo, sin ningún `if`.

<!-- pasos -->
1. Convierte la hora de salida a minutos contados desde la medianoche y súmale la duración del viaje.
2. Un día tiene 1440 minutos: los días completos que caben en ese total dicen cuántos días después llega.
3. Con los minutos que sobran, vuelve a separar horas y minutos.
4. Muestra la hora y los minutos siempre con dos cifras.

<!-- ojo -->
Si llega el mismo día, los días después también se muestran.
