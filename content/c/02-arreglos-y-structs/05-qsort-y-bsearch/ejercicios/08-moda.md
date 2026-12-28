---
title: La moda
difficulty: dificil
minutes: 15
tags:
  - qsort
  - frecuencias
summary: Ordena una lista para contar cuántas veces aparece cada valor y encontrar la moda.
hints:
  - Después de ordenar, los valores iguales quedan juntos, formando bloques.
  - text: Recorre la lista bloque por bloque. Un segundo índice avanza mientras el valor siga siendo el mismo, y la diferencia entre los dos índices es el tamaño del bloque.
    after: 2
  - text: La moda es el valor del bloque más largo. Como los bloques van de menor a mayor, si solo cambias la moda cuando un bloque es estrictamente más largo, en un empate gana el valor menor.
    after: 3
tests:
  - in: |-
      9
      4 1 3 4 2 3 4 1 3
    out: |
      1: 2
      2: 1
      3: 3
      4: 3
      Moda: 3
  - in: |-
      1
      7
    out: |
      7: 1
      Moda: 7
  - in: |-
      5
      -1 -1 -1 2 2
    hidden: true
    out: |
      -1: 3
      2: 2
      Moda: -1
  - in: |-
      6
      10 20 30 30 20 10
    hidden: true
    out: |
      10: 2
      20: 2
      30: 2
      Moda: 10
---

La moda de una lista es el valor que más se repite. Lee `n` enteros (entre 1 y 100), que pueden ser cualquier número, negativos incluidos. Muestra cuántas veces aparece cada valor distinto, de menor a mayor, y después la moda. Si varios valores empatan, la moda es el menor de ellos.

Como los valores pueden ser cualquier número, no sirve un arreglo de contadores indexado por el valor. Ordena la lista con `qsort` y aprovecha que los iguales quedan juntos.

Con la entrada:

```
9
4 1 3 4 2 3 4 1 3
```

La salida es:

```output
1: 2
2: 1
3: 3
4: 3
Moda: 3
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int comparar(const void *a, const void *b) {

}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }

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
    if (x < y) {
        return -1;
    }
    if (x > y) {
        return 1;
    }
    return 0;
}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    qsort(v, n, sizeof(int), comparar);
    int moda = v[0];
    int mas_veces = 0;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && v[j] == v[i]) {
            j++;
        }
        int veces = j - i;
        printf("%d: %d\n", v[i], veces);
        if (veces > mas_veces) {
            mas_veces = veces;
            moda = v[i];
        }
        i = j;
    }
    printf("Moda: %d\n", moda);
    return 0;
}
```

<!-- explicacion -->
Ordenar convierte el problema de contar en el de medir bloques. El índice `i` marca el inicio de cada bloque y `j` avanza hasta el primer valor distinto, así que `j - i` es cuántas veces aparece `v[i]`. Después, `i = j` salta directo al siguiente bloque. La comparación estricta `veces > mas_veces` deja la moda en el primer valor que alcanzó la mayor frecuencia, que es el menor porque la lista está ordenada.

<!-- pasos -->
1. Ordena la lista: los valores iguales quedan juntos.
2. Parte en el primero y avanza mientras el valor no cambie: lo que avanzaste es cuántas veces aparece.
3. Muestra el valor y su cuenta.
4. Si esa cuenta supera a la mayor que llevabas, el valor pasa a ser la moda.
5. Sigue desde donde quedaste, hasta el final.

<!-- ojo -->
Relee quién gana cuando varios valores empatan.

<!-- pregunta -->
```quiz
question: La lista es 5 2 5 2 9. ¿Cuál es la moda?
options:
  - "5"
  - "2"
  - "9"
answer: 1
explain: El 2 y el 5 aparecen dos veces, y en un empate la moda es el menor.
```
