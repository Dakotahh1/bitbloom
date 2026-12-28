---
title: Sumas de tramos
difficulty: media
minutes: 18
tags:
  - complejidad
  - acumulados
summary: Responde cientos de miles de sumas de tramos de un arreglo con acumulados.
hints:
  - Antes del ciclo de consultas, arma un arreglo de long long acum de tamaño n + 1, con acum[0] = 0 y acum[i + 1] = acum[i] + a[i].
  - text: La suma de a[l] hasta a[r] es acum[r + 1] - acum[l]. Cada consulta queda en O(1).
    after: 2
tests:
  - in: 5 3 7
    out: |
      Datos: 77 415 288 693 80
      Consulta 1: [0, 2] = 780
      Consulta 2: [2, 2] = 288
      Consulta 3: [3, 4] = 773
      Total: 1841
  - in: 10 4 1
    out: |
      Datos: 654 832 156 603 887 236 350 46 68 229
      Consulta 1: [4, 6] = 1473
      Consulta 2: [8, 8] = 68
      Consulta 3: [1, 9] = 3407
      Total: 7070
  - in: 1 5 9
    hidden: true
    out: |
      Datos: 74
      Consulta 1: [0, 0] = 74
      Consulta 2: [0, 0] = 74
      Consulta 3: [0, 0] = 74
      Total: 370
  - in: 200000 200000 42
    hidden: true
    out: |
      Consulta 1: [137856, 167623] = 14897569
      Consulta 2: [35694, 173654] = 69014107
      Consulta 3: [134563, 178447] = 21936214
      Total: 6651897101404
  - in: 200000 200000 2026
    hidden: true
    out: |
      Consulta 1: [5133, 121973] = 58661685
      Consulta 2: [88666, 165097] = 38191258
      Consulta 3: [23784, 110700] = 43642931
      Total: 6655234583775
---

La entrada trae tres números: `n`, `q` y una semilla. La plantilla genera un arreglo de `n` datos entre 0 y 999 y después `q` consultas, cada una un tramo `[l, r]` del arreglo. Para cada consulta hay que sumar los datos desde la posición `l` hasta la `r`, ambas incluidas.

La plantilla muestra los datos si son pocos, el resultado de las tres primeras consultas y el total de todas. Con la entrada `5 3 7`:

```output
Datos: 77 415 288 693 80
Consulta 1: [0, 2] = 780
Consulta 2: [2, 2] = 288
Consulta 3: [3, 4] = 773
Total: 1841
```

Las pruebas grandes tienen 200 000 datos y 200 000 consultas. Sumar cada tramo con un ciclo serían miles de millones de pasos: prepara algo antes de las consultas para que cada una cueste O(1).

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int main(void) {
    int n, q;
    scanf("%d %d %u", &n, &q, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % 1000;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }

    /* Prepara aquí lo que necesites. */

    long long total = 0;
    for (int k = 0; k < q; k++) {
        int x = siguiente() % n, y = siguiente() % n;
        int l = x < y ? x : y;
        int r = x < y ? y : x;
        long long suma = 0;
        /* Calcula en suma la suma de a[l] hasta a[r]. */

        total += suma;
        if (k < 3) {
            printf("Consulta %d: [%d, %d] = %lld\n", k + 1, l, r, suma);
        }
    }
    printf("Total: %lld\n", total);
    free(a);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int main(void) {
    int n, q;
    scanf("%d %d %u", &n, &q, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % 1000;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }

    long long *acum = malloc((n + 1) * sizeof(long long));
    acum[0] = 0;
    for (int i = 0; i < n; i++) {
        acum[i + 1] = acum[i] + a[i];
    }

    long long total = 0;
    for (int k = 0; k < q; k++) {
        int x = siguiente() % n, y = siguiente() % n;
        int l = x < y ? x : y;
        int r = x < y ? y : x;
        long long suma = acum[r + 1] - acum[l];

        total += suma;
        if (k < 3) {
            printf("Consulta %d: [%d, %d] = %lld\n", k + 1, l, r, suma);
        }
    }
    printf("Total: %lld\n", total);
    free(acum);
    free(a);
    return 0;
}
```

<!-- explicacion -->
Sumar cada tramo con un ciclo cuesta O(n) por consulta, O(n·q) en total: con 200 000 de cada uno son miles de millones de pasos. Los acumulados cuestan O(n) una sola vez y dejan cada consulta en una resta, así que el total es O(n + q).

`acum` es de `long long` porque la suma de 200 000 datos de hasta 999 no cabe en un `int` de 32 bits sin riesgo, y el total de todas las consultas tampoco.

<!-- pasos -->
1. Antes de las consultas, arma un arreglo con lo que suman los primeros datos: ninguno, uno, dos, y así.
2. Cada casilla es la anterior más el dato que sigue.
3. La suma de un tramo es lo acumulado hasta su final, menos lo acumulado antes de su comienzo.

<!-- ojo -->
El arreglo de acumulados tiene una casilla más que el de los datos.

<!-- pregunta -->
```quiz
question: Los datos son 4, 1, 5 y 2. ¿Cuánto suma el tramo [1, 2]?
options:
  - "5"
  - "6"
  - "7"
answer: 1
explain: "Las posiciones parten en 0 y las dos puntas cuentan: son el 1 y el 5."
```
