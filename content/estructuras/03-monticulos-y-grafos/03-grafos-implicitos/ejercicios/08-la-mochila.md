---
title: La mochila
difficulty: dificil
minutes: 30
tags:
  - vuelta atrás
  - poda
summary: Calcula el mayor valor que cabe en una mochila, con vuelta atrás y las podas de la lección.
hints:
  - Calcula una vez restante[i], la suma de los valores desde el objeto i hasta el final, con restante[n] = 0.
  - text: probar(i, pesoActual, valorActual) actualiza mejor, y si quedan objetos, prueba llevar el objeto i si cabe y después no llevarlo.
    after: 2
  - text: Abandona la rama si valorActual + restante[i] no supera a mejor. Para cada capacidad, reinicia mejor en 0 antes de llamar a probar(0, 0, 0).
    after: 3
tests:
  - in: |-
      5
      4 10
      3 7
      2 4
      5 12
      1 1
      3
      7
      10
      15
    out: |
      Capacidad 7: valor 17
      Capacidad 10: valor 23
      Capacidad 15: valor 34
  - in: |-
      1
      5 3
      2
      4
      5
    out: |
      Capacidad 4: valor 0
      Capacidad 5: valor 3
  - in: |-
      20
      9 15
      11 5
      24 41
      26 58
      20 10
      7 9
      2 36
      30 58
      18 51
      14 41
      4 43
      6 38
      8 27
      8 17
      2 40
      10 9
      20 36
      9 5
      16 59
      24 10
      5
      0
      25
      89
      134
      268
    hidden: true
    out: |
      Capacidad 0: valor 0
      Capacidad 25: valor 184
      Capacidad 89: valor 367
      Capacidad 134: valor 468
      Capacidad 268: valor 608
  - in: |-
      20
      33 24
      40 12
      27 20
      36 35
      12 24
      23 38
      26 40
      15 34
      28 18
      37 20
      26 11
      35 12
      29 38
      13 27
      29 21
      15 16
      29 32
      16 17
      29 20
      21 37
      2
      129
      259
    hidden: true
    out: |
      Capacidad 129: valor 217
      Capacidad 259: valor 347
---

La entrada trae `n` objetos, con `n` hasta 20, cada uno con su peso y su valor, y después `q` capacidades. Para cada capacidad, muestra el mayor valor que se puede llevar en una mochila sin pasarse de ese peso. Cada objeto se lleva entero o no se lleva.

Con la entrada:

```
5
4 10
3 7
2 4
5 12
1 1
3
7
10
15
```

La salida es:

```output
Capacidad 7: valor 17
Capacidad 10: valor 23
Capacidad 15: valor 34
```

<!-- plantilla -->
```c
#include <stdio.h>

int n;
int peso[20], valor[20];
int restante[21];
int capacidad;
int mejor;

void probar(int i, int pesoActual, int valorActual) {
}

int main(void) {
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d %d", &peso[i], &valor[i]);
    }
    int q;
    scanf("%d", &q);
    for (int j = 0; j < q; j++) {
        scanf("%d", &capacidad);
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int n;
int peso[20], valor[20];
int restante[21];
int capacidad;
int mejor;

void probar(int i, int pesoActual, int valorActual) {
    if (valorActual > mejor) {
        mejor = valorActual;
    }
    if (i == n || valorActual + restante[i] <= mejor) {
        return;
    }
    if (pesoActual + peso[i] <= capacidad) {
        probar(i + 1, pesoActual + peso[i], valorActual + valor[i]);
    }
    probar(i + 1, pesoActual, valorActual);
}

int main(void) {
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d %d", &peso[i], &valor[i]);
    }
    restante[n] = 0;
    for (int i = n - 1; i >= 0; i--) {
        restante[i] = restante[i + 1] + valor[i];
    }
    int q;
    scanf("%d", &q);
    for (int j = 0; j < q; j++) {
        scanf("%d", &capacidad);
        mejor = 0;
        probar(0, 0, 0);
        printf("Capacidad %d: valor %d\n", capacidad, mejor);
    }
    return 0;
}
```

<!-- explicacion -->
Con capacidad 7, llevar el objeto que vale 12 deja espacio solo para objetos que suman 4 o 1, y el mejor es llevar los que pesan 4 y 3, que suman 17. Por eso no sirve elegir primero el objeto más valioso: hay que comparar combinaciones, y la vuelta atrás lo hace sin revisarlas todas.

Las dos podas cortan las ramas que se pasan del peso y las que no pueden superar lo que ya se encontró. `restante` se calcula una sola vez, y sirve para todas las capacidades.

<!-- pasos -->
1. Antes de empezar, calcula para cada posición cuánto valen juntos los objetos desde ahí hasta el final.
2. La función decide un objeto. Recibe su posición, y el peso y el valor que ya llevas.
3. Si lo que llevas supera al mejor valor, actualízalo.
4. Vuelve si no quedan objetos, o si ni con todos los que faltan se supera al mejor.
5. Si el objeto cabe, prueba llevarlo. Después prueba no llevarlo.

<!-- ojo -->
Cada capacidad es un problema nuevo: el mejor valor parte otra vez en cero.

<!-- pregunta -->
```quiz
question: Los objetos pesan 4, 3 y 3, y valen 10, 7 y 6. ¿Cuánto es lo máximo con capacidad 6?
options:
  - "10"
  - "13"
  - "17"
answer: 1
explain: El primero no deja espacio para otro. Los dos de peso 3 caben justo y valen más.
```
