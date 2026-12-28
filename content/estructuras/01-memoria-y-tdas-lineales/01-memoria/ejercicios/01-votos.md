---
title: Conteo de votos
difficulty: facil
minutes: 8
tags:
  - calloc
summary: Cuenta los votos de cada candidato con un arreglo de contadores creado con calloc.
hints:
  - Pide n + 1 contadores con calloc, así el candidato c usa la casilla c y no tienes que restar 1.
  - text: Un voto es válido si está entre 1 y n. Los demás suman a los nulos.
    after: 2
tests:
  - in: |-
      3
      7
      1 3 3 2 3 5 0
    out: |
      Candidato 1: 1
      Candidato 2: 1
      Candidato 3: 3
      Nulos: 2
  - in: |-
      1
      0
    out: |
      Candidato 1: 0
      Nulos: 0
  - in: |-
      5
      10
      5 5 -1 4 2 2 6 5 1 5
    hidden: true
    out: |
      Candidato 1: 1
      Candidato 2: 2
      Candidato 3: 0
      Candidato 4: 1
      Candidato 5: 4
      Nulos: 2
---

En una elección hay `n` candidatos, numerados de 1 a `n`. Lee `n`, después la cantidad de votos `m` y los `m` votos. Cada voto es el número de un candidato; un número fuera de ese rango es un voto nulo.

Crea los contadores con `calloc`, que los deja en cero, y muestra los votos de cada candidato y la cantidad de nulos.

Con la entrada:

```
3
7
1 3 3 2 3 5 0
```

La salida es:

```output
Candidato 1: 1
Candidato 2: 1
Candidato 3: 3
Nulos: 2
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    scanf("%d", &n);
    int *votos = calloc(n + 1, sizeof(int));
    if (votos == NULL) {
        return 1;
    }

    int nulos = 0;
    scanf("%d", &m);
    for (int i = 0; i < m; i++) {
        int v;
        scanf("%d", &v);
        if (v >= 1 && v <= n) {
            votos[v]++;
        } else {
            nulos++;
        }
    }

    for (int c = 1; c <= n; c++) {
        printf("Candidato %d: %d\n", c, votos[c]);
    }
    printf("Nulos: %d\n", nulos);
    free(votos);
    return 0;
}
```

<!-- explicacion -->
Con `calloc(n + 1, sizeof(int))` los contadores parten en cero y la casilla 0 queda sin usar, a cambio de que el candidato `c` esté en `votos[c]`. Con `malloc` habría que poner los ceros con un ciclo, y olvidarlo deja los contadores con basura.

Antes de usar `v` como índice se revisa que esté en rango: un voto `5` con tres candidatos escribiría fuera del arreglo.

<!-- pasos -->
1. Lee cuántos candidatos hay y pide un contador para cada uno, todos en cero.
2. Lee cuántos votos vienen y recórrelos de a uno.
3. Si el número es de un candidato, suma uno a su contador. Si no, es un voto nulo.
4. Muestra los contadores en orden y, al final, los nulos.
5. Devuelve la memoria que pediste.

<!-- ojo -->
Los candidatos se numeran desde 1, y las casillas de un arreglo, desde 0.
