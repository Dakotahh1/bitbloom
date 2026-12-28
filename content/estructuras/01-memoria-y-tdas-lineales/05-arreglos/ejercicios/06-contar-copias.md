---
title: Contar las copias
difficulty: facil
minutes: 12
tags:
  - arreglos
  - costo
  - long long
summary: Cuenta cuántos datos se copian al crecer de a uno y al duplicar, para ver la diferencia en números.
hints:
  - Simula sin crear arreglos. Lleva tamano y capacidad, ambos partiendo en 0 y 1, y agrega n datos uno por uno.
  - text: Antes de cada agregar, si tamano == capacidad, suma tamano a las copias y haz crecer la capacidad. Después suma 1 a tamano.
    after: 2
  - text: Con un millón de datos, las copias de la primera estrategia no caben en un int. Usa long long y el formato %lld.
    after: 3
tests:
  - in: |-
      3
      5
      1000
      1
    out: |
      n = 5: sumando 1 copia 10, duplicando copia 7
      n = 1000: sumando 1 copia 499500, duplicando copia 1023
      n = 1: sumando 1 copia 0, duplicando copia 0
  - in: |-
      2
      2
      1000000
    hidden: true
    out: |
      n = 2: sumando 1 copia 1, duplicando copia 1
      n = 1000000: sumando 1 copia 499999500000, duplicando copia 1048575
  - in: |-
      2
      3
      65
    hidden: true
    out: |
      n = 3: sumando 1 copia 3, duplicando copia 3
      n = 65: sumando 1 copia 2080, duplicando copia 127
---

Un arreglo dinámico parte con capacidad 1 y recibe `n` datos, uno por uno. Cada vez que se llena y llega otro dato, crece, y al crecer copia **todos** los datos que tenía. Compara dos formas de crecer:

- **Sumando 1**: la capacidad aumenta en una casilla.
- **Duplicando**: la capacidad se multiplica por 2.

Lee `k` y después `k` valores de `n`. Para cada uno, muestra cuántos datos se copian en total con cada estrategia. Con la entrada:

```
3
5
1000
1
```

La salida es:

```output
n = 5: sumando 1 copia 10, duplicando copia 7
n = 1000: sumando 1 copia 499500, duplicando copia 1023
n = 1: sumando 1 copia 0, duplicando copia 0
```

`n` puede llegar a un millón.

<!-- plantilla -->
```c
#include <stdio.h>

long long copiasSumando(int n) {
    return 0;
}

long long copiasDuplicando(int n) {
    return 0;
}

int main(void) {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        int n;
        scanf("%d", &n);
        printf("n = %d: sumando 1 copia %lld, duplicando copia %lld\n", n, copiasSumando(n), copiasDuplicando(n));
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

long long copiasSumando(int n) {
    long long copias = 0;
    int capacidad = 1;
    for (int tamano = 0; tamano < n; tamano++) {
        if (tamano == capacidad) {
            copias += tamano;
            capacidad++;
        }
    }
    return copias;
}

long long copiasDuplicando(int n) {
    long long copias = 0;
    int capacidad = 1;
    for (int tamano = 0; tamano < n; tamano++) {
        if (tamano == capacidad) {
            copias += tamano;
            capacidad *= 2;
        }
    }
    return copias;
}

int main(void) {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        int n;
        scanf("%d", &n);
        printf("n = %d: sumando 1 copia %lld, duplicando copia %lld\n", n, copiasSumando(n), copiasDuplicando(n));
    }
    return 0;
}
```

<!-- explicacion -->
En cada vuelta, `tamano` es la cantidad de datos antes de agregar el siguiente. Sumando 1, el arreglo se llena en cada vuelta desde la segunda y copia 1, 2, 3... hasta `n - 1` datos: en total `n(n - 1) / 2`, que con un millón da casi 500 000 millones. Duplicando, solo crece cuando `tamano` es 1, 2, 4, 8... y la suma de esas copias es menor que `2n`.

La primera cifra crece con el cuadrado de `n` y la segunda en proporción a `n`. Esa diferencia, y no la velocidad del computador, es la que decide si un programa termina en un segundo o en una hora.

<!-- pasos -->
1. Parte con capacidad 1 y simula la llegada de los datos, uno por uno.
2. Antes de cada uno, mira si el arreglo está lleno.
3. Si lo está, suma todos los datos que ya había y cambia la capacidad.
4. Las dos funciones son iguales, salvo en cuánto crece la capacidad.

<!-- ojo -->
Con un millón de datos, el total de copias no cabe en un entero normal.

<!-- pregunta -->
```quiz
question: Duplicando, llegan 3 datos. ¿Cuántas copias se hacen en total?
options:
  - "2"
  - "3"
  - "4"
answer: 1
explain: Una al pasar a capacidad 2, y dos más al pasar a capacidad 4.
```
