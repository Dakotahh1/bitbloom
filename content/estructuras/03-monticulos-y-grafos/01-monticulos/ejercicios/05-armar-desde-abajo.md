---
title: Armar desde abajo
difficulty: media
minutes: 25
tags:
  - montículo
  - complejidad
summary: Arma un montículo de dos formas y cuenta los intercambios de cada una.
hints:
  - subir y bajar son las de la lección, con un contador que suma 1 en cada intercambio.
  - text: unoPorUno sube cada posición desde la 1 hasta la n - 1, como si los datos se insertaran en ese orden. desdeAbajo baja cada posición desde n / 2 - 1 hasta la 0.
    after: 2
  - text: 'Usa long long para los totales: con datos crecientes, los intercambios pasan de tres millones.'
    after: 3
tests:
  - in: AZAR 8 3
    out: |
      Datos: 867 621 533 633 951 812 380 116
      Uno por uno: 951 867 812 621 633 533 380 116
      Desde abajo: 951 867 812 633 621 533 380 116
      Intercambios uno por uno: 4
      Intercambios desde abajo: 3
  - in: CRECIENTE 8
    out: |
      Datos: 1 2 3 4 5 6 7 8
      Uno por uno: 8 7 6 4 3 2 5 1
      Desde abajo: 8 5 7 4 1 6 3 2
      Intercambios uno por uno: 13
      Intercambios desde abajo: 6
  - in: CRECIENTE 1
    out: |
      Datos: 1
      Uno por uno: 1
      Desde abajo: 1
      Intercambios uno por uno: 0
      Intercambios desde abajo: 0
  - in: AZAR 200000 5
    hidden: true
    out: |
      Intercambios uno por uno: 254729
      Intercambios desde abajo: 148818
  - in: CRECIENTE 200000
    hidden: true
    out: |
      Intercambios uno por uno: 3137875
      Intercambios desde abajo: 199989
---

Hay dos formas de convertir un arreglo en montículo:

- **Uno por uno**: sube cada posición, desde la 1 hasta la última, como si los datos se insertaran en orden.
- **Desde abajo**: baja cada nodo interno, desde la posición `n / 2 - 1` hasta la 0.

Completa las funciones, que cuentan los intercambios que hacen. La entrada es `AZAR n semilla`, para `n` datos generados entre 0 y 999, o `CRECIENTE n`, para los datos 1, 2, ..., `n`. Con hasta 10 datos se muestran los dos montículos, que pueden ser distintos y ser los dos correctos.

Con la entrada `CRECIENTE 8`:

```output
Datos: 1 2 3 4 5 6 7 8
Uno por uno: 8 7 6 4 3 2 5 1
Desde abajo: 8 5 7 4 1 6 3 2
Intercambios uno por uno: 13
Intercambios desde abajo: 6
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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

/* Las cuatro devuelven cuántos intercambios hicieron. */
int subir(int *a, int i) {
    return 0;
}

int bajar(int *a, int n, int i) {
    return 0;
}

long long unoPorUno(int *a, int n) {
    return 0;
}

long long desdeAbajo(int *a, int n) {
    return 0;
}

void mostrar(const char *texto, int *a, int n) {
    printf("%s", texto);
    for (int i = 0; i < n; i++) {
        printf(" %d", a[i]);
    }
    printf("\n");
}

int main(void) {
    char modo[20];
    int n;
    scanf("%19s %d", modo, &n);
    int *a = malloc(n * sizeof(int));
    int *b = malloc(n * sizeof(int));
    if (strcmp(modo, "AZAR") == 0) {
        scanf("%u", &semilla);
        for (int i = 0; i < n; i++) {
            a[i] = siguiente() % 1000;
        }
    } else {
        for (int i = 0; i < n; i++) {
            a[i] = i + 1;
        }
    }
    for (int i = 0; i < n; i++) {
        b[i] = a[i];
    }
    if (n <= 10) {
        mostrar("Datos:", a, n);
    }
    long long c1 = unoPorUno(a, n);
    long long c2 = desdeAbajo(b, n);
    if (n <= 10) {
        mostrar("Uno por uno:", a, n);
        mostrar("Desde abajo:", b, n);
    }
    printf("Intercambios uno por uno: %lld\n", c1);
    printf("Intercambios desde abajo: %lld\n", c2);
    free(a);
    free(b);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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

/* Las cuatro devuelven cuántos intercambios hicieron. */
int subir(int *a, int i) {
    int cambios = 0;
    while (i > 0 && a[(i - 1) / 2] < a[i]) {
        intercambiar(a, i, (i - 1) / 2);
        i = (i - 1) / 2;
        cambios++;
    }
    return cambios;
}

int bajar(int *a, int n, int i) {
    int cambios = 0;
    while (2 * i + 1 < n) {
        int mayor = 2 * i + 1;
        if (mayor + 1 < n && a[mayor + 1] > a[mayor]) {
            mayor++;
        }
        if (a[i] >= a[mayor]) {
            break;
        }
        intercambiar(a, i, mayor);
        i = mayor;
        cambios++;
    }
    return cambios;
}

long long unoPorUno(int *a, int n) {
    long long cambios = 0;
    for (int i = 1; i < n; i++) {
        cambios += subir(a, i);
    }
    return cambios;
}

long long desdeAbajo(int *a, int n) {
    long long cambios = 0;
    for (int i = n / 2 - 1; i >= 0; i--) {
        cambios += bajar(a, n, i);
    }
    return cambios;
}

void mostrar(const char *texto, int *a, int n) {
    printf("%s", texto);
    for (int i = 0; i < n; i++) {
        printf(" %d", a[i]);
    }
    printf("\n");
}

int main(void) {
    char modo[20];
    int n;
    scanf("%19s %d", modo, &n);
    int *a = malloc(n * sizeof(int));
    int *b = malloc(n * sizeof(int));
    if (strcmp(modo, "AZAR") == 0) {
        scanf("%u", &semilla);
        for (int i = 0; i < n; i++) {
            a[i] = siguiente() % 1000;
        }
    } else {
        for (int i = 0; i < n; i++) {
            a[i] = i + 1;
        }
    }
    for (int i = 0; i < n; i++) {
        b[i] = a[i];
    }
    if (n <= 10) {
        mostrar("Datos:", a, n);
    }
    long long c1 = unoPorUno(a, n);
    long long c2 = desdeAbajo(b, n);
    if (n <= 10) {
        mostrar("Uno por uno:", a, n);
        mostrar("Desde abajo:", b, n);
    }
    printf("Intercambios uno por uno: %lld\n", c1);
    printf("Intercambios desde abajo: %lld\n", c2);
    free(a);
    free(b);
    return 0;
}
```

<!-- explicacion -->
Uno por uno, cada dato puede subir hasta la raíz, y con datos crecientes eso pasa siempre: el total es cercano a n log₂ n, más de tres millones de intercambios para 200 000 datos. Desde abajo, la mitad de los nodos no se mueven y los que bajan mucho son pocos, así que el total queda siempre bajo n.

Los dos montículos cumplen la regla, aunque sus arreglos sean distintos. Es una diferencia importante cuando hay que armar un montículo grande de una vez, como en heapsort.

<!-- pasos -->
1. Subir y bajar son los de la lección, pero cuentan sus intercambios y devuelven el total.
2. Uno por uno: sube cada posición, desde la 1 hasta la última, y suma lo que devuelve cada llamada.
3. Desde abajo: baja cada nodo que tiene hijos, desde el último hasta la raíz, y suma igual.

<!-- ojo -->
Las dos formas pueden dar montículos distintos, y los dos están bien.

<!-- pregunta -->
```quiz
question: Los datos son 1, 2, 3, 4 y 5. Al armar desde abajo, ¿cuál es el primero que baja?
options:
  - El 1
  - El 2
  - El 5
answer: 1
explain: Está en la posición 5 / 2 - 1, que es la 1. Los que vienen después son hojas.
```
