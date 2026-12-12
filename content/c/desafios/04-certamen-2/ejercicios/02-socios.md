---
title: Socios del club
difficulty: media
minutes: 30
tags:
  - structs
  - qsort
  - bsearch
summary: Responde consultas sobre el estado de las cuotas de los socios de un club con bsearch.
tests:
  - in: |-
      4
      3021 12
      1550 9
      4800 0
      2210 12
      3
      2210 1550 9999
    out: |
      2210: Al día
      1550: Debe 3 cuotas
      9999: No es socio
  - in: |-
      1
      10 5
      2
      10 11
    out: |
      10: Debe 7 cuotas
      11: No es socio
  - in: |-
      5
      50 1
      40 2
      30 12
      20 11
      10 12
      5
      10 20 30 40 50
    hidden: true
    out: |
      10: Al día
      20: Debe 1 cuotas
      30: Al día
      40: Debe 10 cuotas
      50: Debe 11 cuotas
---

Un club deportivo guarda el número de socio y cuántas cuotas mensuales ha pagado en el año (de 0 a 12). Lee la cantidad de socios `n` (máximo 1000, números sin repetir y desordenados) y luego el número y las cuotas de cada uno. Después lee la cantidad de consultas `q` y los números consultados.

Para cada consulta muestra `Al día` si pagó las 12 cuotas, `Debe K cuotas` si le faltan, o `No es socio`. Ordena con `qsort` y busca con `bsearch`.

Con la entrada:

```
4
3021 12
1550 9
4800 0
2210 12
3
2210 1550 9999
```

La salida es:

```output
2210: Al día
1550: Debe 3 cuotas
9999: No es socio
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int numero;
    int cuotas;
} Socio;

int main(void) {
    Socio socios[1000];
    int n, q;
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
    int cuotas;
} Socio;

int porNumero(const void *a, const void *b) {
    const Socio *x = a;
    const Socio *y = b;
    if (x->numero < y->numero) return -1;
    if (x->numero > y->numero) return 1;
    return 0;
}

int main(void) {
    Socio socios[1000];
    int n, q;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d %d", &socios[i].numero, &socios[i].cuotas);
    }
    qsort(socios, n, sizeof(Socio), porNumero);

    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        Socio clave;
        scanf("%d", &clave.numero);
        Socio *s = bsearch(&clave, socios, n, sizeof(Socio), porNumero);
        if (s == NULL) {
            printf("%d: No es socio\n", clave.numero);
        } else if (s->cuotas == 12) {
            printf("%d: Al día\n", clave.numero);
        } else {
            printf("%d: Debe %d cuotas\n", clave.numero, 12 - s->cuotas);
        }
    }
    return 0;
}
```

<!-- explicacion -->
Se ordena una vez por número y se usa la misma función de comparación para buscar. La clave de búsqueda solo necesita el número lleno.
