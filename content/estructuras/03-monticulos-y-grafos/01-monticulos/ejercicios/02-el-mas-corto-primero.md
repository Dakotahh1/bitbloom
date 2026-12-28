---
title: El más corto primero
difficulty: facil
minutes: 15
tags:
  - heap.h
  - prioridad negativa
summary: Ordena trabajos del más corto al más largo con heap.h y calcula la espera promedio.
hints:
  - heap.h saca la prioridad mayor. Para que salga primero el trabajo más corto, usa como prioridad sus minutos con el signo cambiado.
  - text: Lleva un reloj que empieza en 0. Cada trabajo espera lo que marca el reloj al empezar, y al terminar el reloj avanza sus minutos.
    after: 2
  - text: Para el promedio, divide la suma de las esperas por n como double y muéstralo con %.2f.
    after: 3
tests:
  - in: |-
      5
      respaldo 30
      factura 5
      reporte 12
      correo 5
      compilacion 60
    out: |
      factura: espera 0, termina en 5
      correo: espera 5, termina en 10
      reporte: espera 10, termina en 22
      respaldo: espera 22, termina en 52
      compilacion: espera 52, termina en 112
      Espera promedio: 17.80
  - in: |-
      3
      a 10
      b 10
      c 5
    out: |
      c: espera 0, termina en 5
      a: espera 5, termina en 15
      b: espera 15, termina en 25
      Espera promedio: 6.67
  - in: |-
      1
      unico 7
    hidden: true
    out: |
      unico: espera 0, termina en 7
      Espera promedio: 0.00
  - in: |-
      8
      t1 20
      t2 3
      t3 15
      t4 3
      t5 40
      t6 8
      t7 15
      t8 1
    hidden: true
    out: |
      t8: espera 0, termina en 1
      t2: espera 1, termina en 4
      t4: espera 4, termina en 7
      t6: espera 7, termina en 15
      t3: espera 15, termina en 30
      t7: espera 30, termina en 45
      t1: espera 45, termina en 65
      t5: espera 65, termina en 105
      Espera promedio: 20.88
---

Una impresora tiene `n` trabajos esperando, cada uno con su duración en minutos, y los hace del más corto al más largo. Si dos duran lo mismo, va primero el que aparece antes en la entrada.

Para cada trabajo, en el orden en que se hacen, muestra cuánto esperó antes de empezar y en qué minuto termina. Al final, muestra la espera promedio con dos decimales.

Con la entrada:

```
5
respaldo 30
factura 5
reporte 12
correo 5
compilacion 60
```

La salida es:

```output
factura: espera 0, termina en 5
correo: espera 5, termina en 10
reporte: espera 10, termina en 22
respaldo: espera 22, termina en 52
compilacion: espera 52, termina en 112
Espera promedio: 17.80
```

<!-- plantilla -->
```c
#include <stdio.h>
#include "heap.h"

typedef struct {
    char nombre[21];
    int minutos;
} Trabajo;

int main(void) {
    int n;
    scanf("%d", &n);
    Trabajo trabajos[100];
    for (int i = 0; i < n; i++) {
        scanf("%20s %d", trabajos[i].nombre, &trabajos[i].minutos);
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include "heap.h"

typedef struct {
    char nombre[21];
    int minutos;
} Trabajo;

int main(void) {
    int n;
    scanf("%d", &n);
    Trabajo trabajos[100];
    Heap *cola = heap_create();
    for (int i = 0; i < n; i++) {
        scanf("%20s %d", trabajos[i].nombre, &trabajos[i].minutos);
        heap_push(cola, &trabajos[i], -trabajos[i].minutos);
    }
    int reloj = 0;
    int esperaTotal = 0;
    while (heap_size(cola) > 0) {
        Trabajo *t = heap_pop(cola);
        printf("%s: espera %d, termina en %d\n", t->nombre, reloj, reloj + t->minutos);
        esperaTotal += reloj;
        reloj += t->minutos;
    }
    printf("Espera promedio: %.2f\n", (double) esperaTotal / n);
    heap_destroy(cola);
    return 0;
}
```

<!-- explicacion -->
Con la duración cambiada de signo, el trabajo más corto tiene la prioridad más alta y sale primero. Los empates se resuelven solos, porque `heap.h` saca primero al que entró antes.

Hacer primero lo más corto da la menor espera promedio posible: cada trabajo hace esperar a todos los que vienen después, así que conviene que los que hacen esperar sean los cortos. Como los trabajos viven en un arreglo, la cola guarda punteros a sus casillas y no hace falta pedir memoria.

<!-- pasos -->
1. Agrega todos los trabajos a la cola con prioridad, de modo que salga primero el más corto.
2. Lleva un reloj que parte en cero.
3. Saca un trabajo. Su espera es lo que marca el reloj, y termina cuando pasa su duración.
4. Suma la espera al total y avanza el reloj.
5. Al final, divide el total por la cantidad de trabajos.

<!-- ojo -->
El promedio lleva decimales. Si divides dos enteros, los pierdes.
