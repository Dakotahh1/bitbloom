---
title: Vecinos en común
difficulty: facil
minutes: 15
tags:
  - grafos
  - matriz de adyacencia
summary: Guarda un grafo en una matriz de adyacencia y cuenta grados y vecinos en común.
hints:
  - Por cada arista u v, marca matriz[u][v] y matriz[v][u], porque el grafo no es dirigido.
  - text: El grado de u es la suma de su fila. Un vecino en común de u y v es un w con matriz[u][w] y matriz[v][w] en 1.
    after: 2
tests:
  - in: |-
      5 5
      0 1
      0 2
      1 2
      1 3
      3 4
      4
      0 1
      0 3
      2 4
      1 2
    out: |
      Grados: 2 3 2 2 1
      Mas conectado: 1 (grado 3)
      0 y 1: vecinos (en comun: 1)
      0 y 3: no son vecinos (en comun: 1)
      2 y 4: no son vecinos (en comun: 0)
      1 y 2: vecinos (en comun: 1)
  - in: |-
      3 0
      1
      0 2
    out: |
      Grados: 0 0 0
      Mas conectado: 0 (grado 0)
      0 y 2: no son vecinos (en comun: 0)
  - in: |-
      12 20
      1 7
      3 8
      8 10
      11 7
      7 2
      9 4
      0 9
      10 0
      7 8
      6 11
      5 0
      6 9
      6 2
      9 5
      0 1
      3 9
      1 5
      7 9
      2 4
      11 5
      6
      2 0
      5 2
      2 6
      7 2
      7 11
      7 6
    hidden: true
    out: |
      Grados: 4 3 3 2 2 4 3 5 3 6 2 3
      Mas conectado: 9 (grado 6)
      2 y 0: no son vecinos (en comun: 0)
      5 y 2: no son vecinos (en comun: 0)
      2 y 6: vecinos (en comun: 0)
      7 y 2: vecinos (en comun: 0)
      7 y 11: vecinos (en comun: 0)
      7 y 6: no son vecinos (en comun: 3)
  - in: |-
      30 90
      17 6
      29 17
      18 0
      2 12
      5 21
      5 22
      7 9
      14 4
      11 6
      25 19
      29 16
      18 23
      12 29
      8 0
      23 16
      20 3
      5 23
      26 5
      0 25
      28 18
      15 25
      15 2
      8 4
      28 6
      28 14
      16 15
      3 0
      7 18
      27 3
      3 5
      18 21
      27 8
      24 4
      14 18
      6 13
      18 2
      13 7
      19 5
      23 21
      19 17
      15 6
      6 29
      21 16
      23 11
      25 8
      19 9
      19 27
      23 22
      4 23
      5 6
      8 20
      14 20
      13 1
      11 15
      28 17
      9 0
      25 11
      17 8
      15 23
      20 26
      27 9
      17 16
      6 22
      10 5
      13 16
      28 15
      4 26
      22 12
      10 9
      9 21
      15 4
      3 26
      23 19
      1 12
      3 29
      2 10
      0 1
      0 10
      10 18
      13 26
      22 8
      28 27
      26 22
      12 6
      22 29
      5 12
      29 14
      19 20
      0 20
      20 25
      8
      10 24
      22 16
      27 4
      1 26
      21 6
      25 2
      8 23
      10 13
    hidden: true
    out: |
      Grados: 8 3 4 6 6 9 9 3 7 6 5 4 6 5 5 8 6 6 8 7 7 5 7 9 1 6 6 5 6 7
      Mas conectado: 5 (grado 9)
      10 y 24: no son vecinos (en comun: 0)
      22 y 16: no son vecinos (en comun: 2)
      27 y 4: no son vecinos (en comun: 1)
      1 y 26: no son vecinos (en comun: 1)
      21 y 6: no son vecinos (en comun: 1)
      25 y 2: no son vecinos (en comun: 1)
      8 y 23: no son vecinos (en comun: 2)
      10 y 13: no son vecinos (en comun: 0)
---

Una red tiene `n` personas, numeradas de 0 a `n - 1`, y `m` amistades. Guarda el grafo en una **matriz de adyacencia** y muestra:

- El grado de cada persona, y la más conectada. Si hay empate, la de menor número.
- Para cada consulta `u v`, si son vecinos y cuántos vecinos tienen en común.

La entrada trae `n` y `m`, con `n` hasta 100, las `m` aristas y después `q` consultas. No hay aristas repetidas ni de una persona consigo misma.

Con la entrada:

```
5 5
0 1
0 2
1 2
1 3
3 4
4
0 1
0 3
2 4
1 2
```

La salida es:

```output
Grados: 2 3 2 2 1
Mas conectado: 1 (grado 3)
0 y 1: vecinos (en comun: 1)
0 y 3: no son vecinos (en comun: 1)
2 y 4: no son vecinos (en comun: 0)
1 y 2: vecinos (en comun: 1)
```

<!-- plantilla -->
```c
#include <stdio.h>

int matriz[100][100];

int main(void) {
    int n, m;
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
    }

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int matriz[100][100];

int main(void) {
    int n, m;
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        matriz[u][v] = 1;
        matriz[v][u] = 1;
    }

    int mejor = 0;
    int mejorGrado = -1;
    printf("Grados:");
    for (int u = 0; u < n; u++) {
        int grado = 0;
        for (int v = 0; v < n; v++) {
            grado += matriz[u][v];
        }
        printf(" %d", grado);
        if (grado > mejorGrado) {
            mejor = u;
            mejorGrado = grado;
        }
    }
    printf("\n");
    printf("Mas conectado: %d (grado %d)\n", mejor, mejorGrado);

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        int comunes = 0;
        for (int w = 0; w < n; w++) {
            if (matriz[u][w] && matriz[v][w]) {
                comunes++;
            }
        }
        if (matriz[u][v]) {
            printf("%d y %d: vecinos (en comun: %d)\n", u, v, comunes);
        } else {
            printf("%d y %d: no son vecinos (en comun: %d)\n", u, v, comunes);
        }
    }
    return 0;
}
```

<!-- explicacion -->
Con la matriz, saber si dos personas son vecinas es mirar una casilla, en O(1). Contar los vecinos en común recorre las dos filas a la vez, en O(n). Con listas de adyacencia, la misma pregunta obligaría a cruzar dos listas.

La matriz es global porque las variables globales parten en 0 y no ocupan la pila, que tiene poco espacio.

<!-- pasos -->
1. Por cada amistad, marca dos casillas de la matriz: la de ida y la de vuelta.
2. El grado de una persona es la suma de su fila.
3. Mientras los calculas, guarda la más conectada. Cámbiala solo si otra tiene un grado mayor.
4. En cada consulta, recorre a todas las personas y cuenta las que son vecinas de las dos.

<!-- ojo -->
Dos personas pueden tener vecinos en común sin ser vecinas entre sí.

<!-- pregunta -->
```quiz
question: Las amistades son 0-1, 0-2, 1-3 y 2-3. ¿Cuántos vecinos en común tienen el 0 y el 3?
options:
  - "0"
  - "1"
  - "2"
answer: 2
explain: El 1 y el 2 son vecinos de los dos.
```
