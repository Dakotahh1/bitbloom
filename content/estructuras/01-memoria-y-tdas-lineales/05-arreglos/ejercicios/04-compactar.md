---
title: Compactar en una pasada
difficulty: facil
minutes: 10
tags:
  - arreglos
  - dos índices
summary: Saca todas las apariciones de un valor de un arreglo moviendo cada dato una sola vez.
hints:
  - Usa dos índices. leer recorre todo el arreglo; escribir marca la próxima casilla donde va un dato que se queda.
  - text: Si a[leer] no es el valor a sacar, cópialo en a[escribir] y avanza escribir. Al final, escribir es el nuevo tamaño.
    after: 2
tests:
  - in: |-
      8
      3 0 1 0 0 4 0 5
      0
    out: |
      Quedan: 4
      3 1 4 5
  - in: |-
      3
      7 7 7
      7
    out: |
      Quedan: 0
      (vacio)
  - in: |-
      5
      1 2 3 4 5
      9
    hidden: true
    out: |
      Quedan: 5
      1 2 3 4 5
  - in: |-
      6
      -1 2 -1 -1 3 -1
      -1
    hidden: true
    out: |
      Quedan: 2
      2 3
---

Lee `n`, los `n` datos de un arreglo y un valor `x`. Completa `compactar`, que saca todas las apariciones de `x` dejando los demás datos al comienzo del arreglo, en su orden, y devuelve cuántos quedaron.

Usar `eliminar` de la lección para cada aparición correría los datos una vez por cada `x` encontrado. Hazlo en **una sola pasada**: cada dato que se queda se copia a lo más una vez.

Con la entrada:

```
8
3 0 1 0 0 4 0 5
0
```

La salida es:

```output
Quedan: 4
3 1 4 5
```

Si no queda ninguno, la segunda línea es `(vacio)`.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int compactar(int *a, int n, int x) {
    return n;
}

int main(void) {
    int n, x;
    scanf("%d", &n);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }
    scanf("%d", &x);

    int quedan = compactar(a, n, x);
    printf("Quedan: %d\n", quedan);
    if (quedan == 0) {
        printf("(vacio)");
    }
    for (int i = 0; i < quedan; i++) {
        printf(i == 0 ? "%d" : " %d", a[i]);
    }
    printf("\n");
    free(a);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int compactar(int *a, int n, int x) {
    int escribir = 0;
    for (int leer = 0; leer < n; leer++) {
        if (a[leer] != x) {
            a[escribir] = a[leer];
            escribir++;
        }
    }
    return escribir;
}

int main(void) {
    int n, x;
    scanf("%d", &n);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }
    scanf("%d", &x);

    int quedan = compactar(a, n, x);
    printf("Quedan: %d\n", quedan);
    if (quedan == 0) {
        printf("(vacio)");
    }
    for (int i = 0; i < quedan; i++) {
        printf(i == 0 ? "%d" : " %d", a[i]);
    }
    printf("\n");
    free(a);
    return 0;
}
```

<!-- explicacion -->
`escribir` nunca adelanta a `leer`, así que al copiar `a[leer]` en `a[escribir]` no se pisa ningún dato que falte por revisar. Los que se quedan avanzan hacia el comienzo y los `x` quedan cubiertos o fuera del nuevo tamaño.

Con un arreglo de un millón de datos con la mitad de ceros, eliminar uno por uno correría cientos de miles de datos por cada cero, cientos de miles de millones de copias en total. La pasada con dos índices hace un millón de pasos. En el siguiente tema vas a medir esa diferencia con nombre propio.

<!-- pasos -->
1. Lleva dos posiciones, una para leer y otra para escribir. Las dos parten en 0.
2. Lee todos los datos, de a uno.
3. Si el dato se queda, cópialo donde toca escribir y avanza esa posición.
4. Si es el que hay que sacar, no escribas nada.
5. Al final, la posición de escritura dice cuántos quedaron.

<!-- ojo -->
La posición de escritura nunca adelanta a la de lectura, así que no pisas nada que falte leer.
