---
title: Consultas rápidas
difficulty: media
minutes: 12
tags:
  - búsqueda binaria
summary: Responde varias consultas sobre una lista ordenada usando búsqueda binaria.
hints:
  - Escribe la búsqueda binaria en una función que devuelva el índice o -1, y llámala una vez por consulta.
  - text: La zona de búsqueda empieza en izq = 0 y der = n - 1, y se repite mientras izq <= der.
    after: 2
tests:
  - in: |-
      8
      2 5 9 14 20 33 41 58
      3
      14 3 58
    out: |
      14: índice 3
      3: No está
      58: índice 7
  - in: |-
      1
      10
      2
      10 11
    out: |
      10: índice 0
      11: No está
  - in: |-
      10
      -20 -8 0 4 9 15 22 37 50 81
      4
      -20 81 16 0
    hidden: true
    out: |
      -20: índice 0
      81: índice 9
      16: No está
      0: índice 2
---

Lee `n` (entre 1 y 1000) y después `n` enteros distintos ordenados de menor a mayor. Luego lee la cantidad de consultas `q` y `q` valores a buscar.

Para cada consulta, muestra el índice donde está el valor (partiendo en 0) o `No está` si no aparece. Usa búsqueda binaria.

Con la entrada:

```
8
2 5 9 14 20 33 41 58
3
14 3 58
```

La salida es:

```output
14: índice 3
3: No está
58: índice 7
```

<!-- plantilla -->
```c
#include <stdio.h>

int busquedaBinaria(int v[], int n, int valor) {

}

int main(void) {
    int v[1000];
    int n, q;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int busquedaBinaria(int v[], int n, int valor) {
    int izq = 0, der = n - 1;
    while (izq <= der) {
        int medio = (izq + der) / 2;
        if (v[medio] == valor) {
            return medio;
        } else if (v[medio] < valor) {
            izq = medio + 1;
        } else {
            der = medio - 1;
        }
    }
    return -1;
}

int main(void) {
    int v[1000];
    int n, q, x;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        scanf("%d", &x);
        int pos = busquedaBinaria(v, n, x);
        if (pos == -1) {
            printf("%d: No está\n", x);
        } else {
            printf("%d: índice %d\n", x, pos);
        }
    }
    return 0;
}
```

<!-- explicacion -->
Como la lista viene ordenada, cada consulta se resuelve en unas pocas comparaciones, aunque haya mil datos. Separar la búsqueda en una función permite llamarla tantas veces como consultas haya sin repetir código.

<!-- pasos -->
1. Marca la zona donde puede estar el valor: al principio, el arreglo completo.
2. Compara el elemento del medio con lo que buscas.
3. Si no es, descarta la mitad donde no puede estar, moviendo uno de los extremos.
4. Repite hasta encontrarlo o hasta que la zona quede vacía.
5. Haz lo mismo para cada consulta y muestra su línea.

<!-- ojo -->
El índice se cuenta desde 0, y cada respuesta empieza con el valor consultado.
