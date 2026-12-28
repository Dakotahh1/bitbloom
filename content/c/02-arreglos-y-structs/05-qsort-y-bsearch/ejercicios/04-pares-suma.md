---
title: Parejas que suman k
difficulty: dificil
minutes: 18
tags:
  - qsort
  - bsearch
summary: Encuentra todas las parejas de números distintos de una lista que suman un valor dado.
hints:
  - Ordena la lista. Para cada número x, el compañero que necesita es k - x. Búscalo con bsearch.
  - text: Para no contar cada pareja dos veces ni emparejar un número consigo mismo, considera solo los casos donde x < k - x.
    after: 2
  - text: Como la lista está ordenada, si recorres x de menor a mayor, las parejas salen ordenadas por su primer número.
    after: 3
tests:
  - in: |-
      8 10
      3 7 1 9 5 4 6 12
    out: |
      1 + 9
      3 + 7
      4 + 6
      Parejas: 3
  - in: |-
      4 100
      1 2 3 4
    out: |
      Parejas: 0
  - in: |-
      6 0
      -5 5 -2 3 2 0
    hidden: true
    out: |
      -5 + 5
      -2 + 2
      Parejas: 2
  - in: |-
      5 8
      4 1 7 2 6
    hidden: true
    out: |
      1 + 7
      2 + 6
      Parejas: 2
---

Lee `n` (máximo 1000) y un entero `k`, y después `n` enteros **distintos**. Muestra todas las parejas de números de la lista que suman `k`, con el menor de cada pareja primero, ordenadas de menor a mayor por su primer número. Al final muestra cuántas parejas hay.

Usa `qsort` para ordenar y `bsearch` para buscar al compañero de cada número.

Con la entrada:

```
8 10
3 7 1 9 5 4 6 12
```

La salida es:

```output
1 + 9
3 + 7
4 + 6
Parejas: 3
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int comparar(const void *a, const void *b) {

}

int main(void) {
    int v[1000];
    int n, k;
    scanf("%d %d", &n, &k);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int comparar(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    if (x < y) return -1;
    if (x > y) return 1;
    return 0;
}

int main(void) {
    int v[1000];
    int n, k;
    scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    qsort(v, n, sizeof(int), comparar);

    int parejas = 0;
    for (int i = 0; i < n; i++) {
        int companero = k - v[i];
        if (v[i] < companero && bsearch(&companero, v, n, sizeof(int), comparar) != NULL) {
            printf("%d + %d\n", v[i], companero);
            parejas++;
        }
    }
    printf("Parejas: %d\n", parejas);
    return 0;
}
```

<!-- explicacion -->
Probar todas las combinaciones con dos ciclos también funciona, pero con mil números son medio millón de pares. Ordenando primero, cada número busca a su compañero con `bsearch` en unas diez comparaciones. La condición `v[i] < companero` hace que cada pareja aparezca una sola vez y descarta el caso de un número emparejado consigo mismo. Además, `&&` no evalúa la búsqueda si la primera parte ya es falsa, lo que ahorra trabajo.

<!-- pasos -->
1. Ordena la lista de menor a mayor.
2. Recorre los números: el compañero de cada uno es lo que le falta para llegar a la suma.
3. Considera solo los casos en que el compañero es mayor, para no repetir la pareja.
4. Busca al compañero en la lista ordenada y, si está, muestra la pareja y cuéntala.
5. Al final muestra la cantidad.

<!-- ojo -->
Un número no puede ser su propio compañero, y cada pareja sale una sola vez.
