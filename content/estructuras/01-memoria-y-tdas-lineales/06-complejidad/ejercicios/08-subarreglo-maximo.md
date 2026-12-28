---
title: El mejor tramo
difficulty: dificil
minutes: 25
tags:
  - complejidad
  - recorrido único
summary: Encuentra el tramo de datos seguidos con la mayor suma en una sola pasada.
hints:
  - Recorre los datos llevando la mejor suma de un tramo que termina justo en el dato actual.
  - text: El mejor tramo que termina en a[i] es a[i] solo o a[i] pegado al mejor tramo que terminaba en a[i - 1]. Conviene pegarlo solo si esa suma anterior es positiva.
    after: 2
  - text: La respuesta es la mayor de todas esas sumas. Parte con el primer dato, no con 0, para que funcione cuando todos son negativos.
    after: 3
tests:
  - in: 8 9
    out: |
      Datos: -545 -199 244 0 318 25 238 -371
      Mejor tramo: 825
  - in: 1 1
    out: |
      Datos: -500
      Mejor tramo: -500
  - in: 4 2
    hidden: true
    out: |
      Datos: -47 -692 -549 -226
      Mejor tramo: -47
  - in: 200000 13
    hidden: true
    out: |
      Mejor tramo: 440674
  - in: 200000 500
    hidden: true
    out: |
      Mejor tramo: 203956
---

La entrada trae `n` y una semilla, y la plantilla genera `n` datos entre -1000 y 1000: las ganancias y pérdidas de una tienda, día a día. Completa `mejorTramo`, que devuelve la mayor suma de un tramo de días **seguidos**, con al menos un día.

Con la entrada `8 9`:

```output
Datos: -545 -199 244 0 318 25 238 -371
Mejor tramo: 825
```

Si todos los días son pérdidas, el mejor tramo es el día con la menor pérdida.

Con 200 000 datos hay unos 20 000 millones de tramos, así que no se pueden revisar todos. Se puede resolver en una sola pasada.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

long long mejorTramo(int *a, int n) {
    return 0;
}

int main(void) {
    int n;
    scanf("%d %u", &n, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % 2001 - 1000;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }
    printf("Mejor tramo: %lld\n", mejorTramo(a, n));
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

long long mejorTramo(int *a, int n) {
    long long aqui = a[0];
    long long mejor = a[0];
    for (int i = 1; i < n; i++) {
        if (aqui > 0) {
            aqui += a[i];
        } else {
            aqui = a[i];
        }
        if (aqui > mejor) {
            mejor = aqui;
        }
    }
    return mejor;
}

int main(void) {
    int n;
    scanf("%d %u", &n, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % 2001 - 1000;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }
    printf("Mejor tramo: %lld\n", mejorTramo(a, n));
    free(a);
    return 0;
}
```

<!-- explicacion -->
`aqui` es la mejor suma de un tramo que termina en el día actual. Si la suma que se traía es positiva, al día de hoy le conviene sumarse a ella; si es cero o negativa, solo resta, y lo mejor es empezar un tramo nuevo en el día de hoy. El mejor tramo de todos termina en algún día, así que es el mayor valor que alcanza `aqui`.

Revisar todos los tramos es O(n²) incluso sumando con cuidado, y O(n³) si cada suma se recalcula. Esta pasada es O(n). Se la conoce como el algoritmo de Kadane, y es un primer ejemplo de una idea que vuelve en muchos problemas: resolver el problema para el prefijo que termina en `i` a partir de la respuesta para `i - 1`.

<!-- pasos -->
1. Recorre los días de a uno. En cada uno pregúntate cuál es el mejor tramo que termina justo ahí.
2. Si el tramo que traías suma más que cero, conviene alargarlo con este día.
3. Si no, empieza uno nuevo en este día.
4. Guarda el mejor de todos los que vas viendo.

<!-- ojo -->
Si todos los días son pérdidas, la respuesta es negativa: no partas comparando con cero.

<!-- pregunta -->
```quiz
question: Los datos son -2, 5, -1, 4 y -9. ¿Cuál es la mejor suma de un tramo?
options:
  - "5"
  - "8"
  - "9"
answer: 1
explain: Es el tramo 5, -1, 4. Aceptar una pérdida chica permite llegar al 4.
```
