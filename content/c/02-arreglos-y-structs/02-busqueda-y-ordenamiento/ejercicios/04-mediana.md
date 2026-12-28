---
title: La mediana
difficulty: dificil
minutes: 15
tags:
  - ordenamiento
  - selección
summary: Ordena los datos con selección y calcula la mediana, con cantidad par o impar de datos.
hints:
  - La mediana es el valor del centro de los datos ordenados. Primero ordénalos.
  - text: Si n es impar, la mediana es v[n / 2]. Si es par, es el promedio de v[n / 2 - 1] y v[n / 2].
    after: 2
  - text: Cuidado con la división entera al promediar los dos centrales. Divide por 2.0.
    after: 3
tests:
  - in: |-
      5
      7 3 9 1 5
    out: |
      1 3 5 7 9
      Mediana: 5.0
  - in: |-
      6
      10 2 8 4 6 12
    out: |
      2 4 6 8 10 12
      Mediana: 7.0
  - in: |-
      1
      42
    hidden: true
    out: |
      42
      Mediana: 42.0
  - in: |-
      4
      5 6 1 2
    hidden: true
    out: |
      1 2 5 6
      Mediana: 3.5
  - in: |-
      7
      -3 10 0 -8 4 4 7
    hidden: true
    out: |
      -8 -3 0 4 4 7 10
      Mediana: 4.0
---

La mediana es el valor que queda justo al centro cuando los datos se ordenan. Si la cantidad de datos es par, hay dos valores al centro y la mediana es su promedio.

Lee `n` (entre 1 y 100) y `n` enteros. Ordénalos con el método de selección, muéstralos ordenados y después muestra la mediana con un decimal.

Con la entrada:

```
5
7 3 9 1 5
```

La salida es:

```output
1 3 5 7 9
Mediana: 5.0
```

<!-- plantilla -->
```c
#include <stdio.h>

void seleccion(int v[], int n) {

}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void seleccion(int v[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int posMenor = i;
        for (int j = i + 1; j < n; j++) {
            if (v[j] < v[posMenor]) {
                posMenor = j;
            }
        }
        int aux = v[i];
        v[i] = v[posMenor];
        v[posMenor] = aux;
    }
}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }

    seleccion(v, n);
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", v[i]);
    }
    printf("\n");

    float mediana;
    if (n % 2 == 1) {
        mediana = v[n / 2];
    } else {
        mediana = (v[n / 2 - 1] + v[n / 2]) / 2.0;
    }
    printf("Mediana: %.1f\n", mediana);
    return 0;
}
```

<!-- explicacion -->
Con 5 datos, `n / 2` es 2, y `v[2]` es el tercero: justo el del medio. Con 6 datos, los centrales son los de índice 2 y 3, es decir, `n / 2 - 1` y `n / 2`. Al dividir por `2.0` el resultado conserva los decimales.

<!-- pasos -->
1. Ordena el arreglo: en cada posición, busca el menor de los que faltan y ponlo ahí.
2. Muestra los datos ordenados.
3. Si la cantidad es impar, la mediana es el elemento del centro.
4. Si es par, es el promedio de los dos del centro, sin perder los decimales.

<!-- ojo -->
Con una cantidad par de datos hay dos valores al centro.
