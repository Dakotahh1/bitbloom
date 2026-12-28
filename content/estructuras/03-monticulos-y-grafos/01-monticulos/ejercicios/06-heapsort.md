---
title: Heapsort
difficulty: media
minutes: 25
tags:
  - montículo
  - ordenamiento
summary: Ordena 200 000 datos con heapsort, dentro del mismo arreglo.
hints:
  - armarMonticulo baja cada posición desde n / 2 - 1 hasta la 0.
  - text: ordenar repite, para fin desde n - 1 hasta 1, intercambiar la raíz con a[fin] y bajar la nueva raíz en un montículo de fin datos.
    after: 2
tests:
  - in: 8 3
    out: |
      Datos: 931867 819621 653533 516633 667951 43812 68380 979116
      Monticulo: 979116 931867 653533 819621 667951 43812 68380 516633
      Ordenado: 43812 68380 516633 653533 667951 819621 931867 979116
      Minimo: 43812, mediana: 667951, maximo: 979116
  - in: 1 5
    out: |
      Datos: 775864
      Monticulo: 775864
      Ordenado: 775864
      Minimo: 775864, mediana: 775864, maximo: 775864
  - in: 2 4
    out: |
      Datos: 465257 575232
      Monticulo: 575232 465257
      Ordenado: 465257 575232
      Minimo: 465257, mediana: 575232, maximo: 575232
  - in: 200000 9
    hidden: true
    out: |
      Minimo: 1, mediana: 491506, maximo: 999996
  - in: 199999 21
    hidden: true
    out: |
      Minimo: 4, mediana: 494652, maximo: 999997
---

La entrada trae `n` y una semilla, y la plantilla genera `n` datos entre 0 y 999 999. Completa `bajar`, `armarMonticulo`, que arma el montículo desde abajo, y `ordenar`, que deja el arreglo de menor a mayor con heapsort sin usar otro arreglo.

Con hasta 10 datos se muestran el arreglo inicial, el montículo y el resultado. Siempre se muestran el mínimo, el dato de la posición `n / 2` y el máximo. Con 200 000 datos, un ordenamiento O(n²) no alcanza.

Con la entrada `8 3`:

```output
Datos: 931867 819621 653533 516633 667951 43812 68380 979116
Monticulo: 979116 931867 653533 819621 667951 43812 68380 516633
Ordenado: 43812 68380 516633 653533 667951 819621 931867 979116
Minimo: 43812, mediana: 667951, maximo: 979116
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

void intercambiar(int *a, int i, int j) {
    int t = a[i];
    a[i] = a[j];
    a[j] = t;
}

void bajar(int *a, int n, int i) {
}

void mostrar(const char *texto, int *a, int n) {
    printf("%s", texto);
    for (int i = 0; i < n; i++) {
        printf(" %d", a[i]);
    }
    printf("\n");
}

void armarMonticulo(int *a, int n) {
}

void ordenar(int *a, int n) {
}

int main(void) {
    int n;
    scanf("%d %u", &n, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % 1000000;
    }
    if (n <= 10) {
        mostrar("Datos:", a, n);
    }
    armarMonticulo(a, n);
    if (n <= 10) {
        mostrar("Monticulo:", a, n);
    }
    ordenar(a, n);
    if (n <= 10) {
        mostrar("Ordenado:", a, n);
    }
    printf("Minimo: %d, mediana: %d, maximo: %d\n", a[0], a[n / 2], a[n - 1]);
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

void intercambiar(int *a, int i, int j) {
    int t = a[i];
    a[i] = a[j];
    a[j] = t;
}

void bajar(int *a, int n, int i) {
    while (2 * i + 1 < n) {
        int mayor = 2 * i + 1;
        if (mayor + 1 < n && a[mayor + 1] > a[mayor]) {
            mayor++;
        }
        if (a[i] >= a[mayor]) {
            return;
        }
        intercambiar(a, i, mayor);
        i = mayor;
    }
}

void mostrar(const char *texto, int *a, int n) {
    printf("%s", texto);
    for (int i = 0; i < n; i++) {
        printf(" %d", a[i]);
    }
    printf("\n");
}

void armarMonticulo(int *a, int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {
        bajar(a, n, i);
    }
}

void ordenar(int *a, int n) {
    for (int fin = n - 1; fin > 0; fin--) {
        intercambiar(a, 0, fin);
        bajar(a, fin, 0);
    }
}

int main(void) {
    int n;
    scanf("%d %u", &n, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % 1000000;
    }
    if (n <= 10) {
        mostrar("Datos:", a, n);
    }
    armarMonticulo(a, n);
    if (n <= 10) {
        mostrar("Monticulo:", a, n);
    }
    ordenar(a, n);
    if (n <= 10) {
        mostrar("Ordenado:", a, n);
    }
    printf("Minimo: %d, mediana: %d, maximo: %d\n", a[0], a[n / 2], a[n - 1]);
    free(a);
    return 0;
}
```

<!-- explicacion -->
Armar el montículo cuesta O(n), y después cada uno de los n - 1 pasos lleva el máximo al final y baja la raíz en O(log n). En total, heapsort cuesta O(n log n) en cualquier caso, sin memoria extra.

La línea `Monticulo:` depende del algoritmo exacto: armarlo desde abajo y bajar por el hijo mayor da ese arreglo y no otro, aunque haya varios montículos posibles con los mismos datos.

<!-- pasos -->
1. Bajar es el de la lección: cambia el dato con el mayor de sus hijos mientras haga falta.
2. Para armar el montículo, baja cada nodo que tiene hijos, desde el último hasta la raíz.
3. Para ordenar, cambia la raíz con el último dato: ese ya está en su lugar.
4. Achica el montículo en uno y baja la nueva raíz.
5. Repite hasta que quede un solo dato.

<!-- ojo -->
Los datos que ya están en su lugar quedan fuera del montículo. No los cuentes al bajar.

<!-- pregunta -->
```quiz
question: El montículo es 90 45 61 33. Se cambia el mayor con el último. ¿Qué dato hay que bajar ahora?
options:
  - El 45
  - El 33
  - El 90
answer: 1
explain: Quedó en la raíz al cambiarse con el 90, que ya está en su lugar final.
```
