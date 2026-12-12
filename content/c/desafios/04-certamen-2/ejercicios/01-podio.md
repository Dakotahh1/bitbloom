---
title: El podio de la carrera
difficulty: media
minutes: 30
tags:
  - structs
  - qsort
summary: Ordena a los atletas por su tiempo con qsort y muestra el podio y el tiempo promedio.
tests:
  - in: |-
      5
      101 312.5
      102 298.0
      103 305.2
      104 290.7
      105 330.1
    out: |
      1. Atleta 104: 290.7 s
      2. Atleta 102: 298.0 s
      3. Atleta 103: 305.2 s
      Promedio: 307.3 s
  - in: |-
      2
      7 60.0
      3 59.9
    out: |
      1. Atleta 3: 59.9 s
      2. Atleta 7: 60.0 s
      Promedio: 60.0 s
  - in: |-
      4
      10 100.0
      20 100.5
      30 99.5
      40 101.0
    hidden: true
    out: |
      1. Atleta 30: 99.5 s
      2. Atleta 10: 100.0 s
      3. Atleta 20: 100.5 s
      Promedio: 100.2 s
---

En una carrera se registra el número de cada atleta y su tiempo en segundos. Define un struct `Atleta` con esos dos campos.

Lee la cantidad de atletas `n` (máximo 200; no hay tiempos repetidos) y luego el número y el tiempo de cada uno. Ordénalos con `qsort` de menor a mayor tiempo. Muestra el podio (los tres primeros, o menos si hay menos atletas) y el tiempo promedio de todos con un decimal.

Con la entrada:

```
5
101 312.5
102 298.0
103 305.2
104 290.7
105 330.1
```

La salida es:

```output
1. Atleta 104: 290.7 s
2. Atleta 102: 298.0 s
3. Atleta 103: 305.2 s
Promedio: 307.3 s
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int numero;
    float tiempo;
} Atleta;

int main(void) {
    Atleta atletas[200];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int numero;
    float tiempo;
} Atleta;

int porTiempo(const void *a, const void *b) {
    const Atleta *x = a;
    const Atleta *y = b;
    if (x->tiempo < y->tiempo) return -1;
    if (x->tiempo > y->tiempo) return 1;
    return 0;
}

int main(void) {
    Atleta atletas[200];
    int n;
    float suma = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d %f", &atletas[i].numero, &atletas[i].tiempo);
        suma += atletas[i].tiempo;
    }
    qsort(atletas, n, sizeof(Atleta), porTiempo);
    for (int i = 0; i < n && i < 3; i++) {
        printf("%d. Atleta %d: %.1f s\n", i + 1, atletas[i].numero, atletas[i].tiempo);
    }
    printf("Promedio: %.1f s\n", suma / n);
    return 0;
}
```

<!-- explicacion -->
La comparación usa `<` y `>` porque los tiempos son decimales. La condición `i < n && i < 3` muestra a lo más tres atletas, aunque haya menos.
