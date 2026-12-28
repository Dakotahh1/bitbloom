---
title: Los productos más caros
difficulty: media
minutes: 12
tags:
  - registros
  - qsort
summary: Ordena un catálogo por precio, desempatando por nombre, y muestra los primeros puestos.
hints:
  - La función de comparación revisa primero el precio, de mayor a menor. Si los precios son iguales, decide strcmp con los nombres.
  - text: Muestra los primeros k productos, o todos si hay menos de k.
    after: 2
tests:
  - in: |-
      5 3
      Cafe de grano
      8990
      Te verde
      3490
      Chocolate amargo
      3490
      Galletas de avena
      2290
      Mermelada
      4590
    out: |
      1. Cafe de grano - $8990
      2. Mermelada - $4590
      3. Chocolate amargo - $3490
  - in: |-
      2 5
      Pan
      1200
      Leche
      1200
    out: |
      1. Leche - $1200
      2. Pan - $1200
  - in: |-
      4 1
      Arroz
      1500
      Fideos
      990
      Aceite
      3990
      Azucar
      1290
    hidden: true
    out: |
      1. Aceite - $3990
  - in: |-
      3 3
      Queso mantecoso
      6500
      Queso de cabra
      6500
      Jamon
      4200
    hidden: true
    out: |
      1. Queso de cabra - $6500
      2. Queso mantecoso - $6500
      3. Jamon - $4200
---

Lee la cantidad de productos `n` y cuántos mostrar, `k`. Después, para cada producto, su nombre (en una línea, puede tener espacios) y su precio en la línea siguiente. Guárdalos en un arreglo dinámico de structs y ordénalos con `qsort` de mayor a menor precio; si dos cuestan lo mismo, por nombre en orden alfabético. Muestra los primeros `k`.

Con la entrada:

```
5 3
Cafe de grano
8990
Te verde
3490
Chocolate amargo
3490
Galletas de avena
2290
Mermelada
4590
```

La salida es:

```output
1. Cafe de grano - $8990
2. Mermelada - $4590
3. Chocolate amargo - $3490
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char nombre[40];
    int precio;
} Producto;

int comparar(const void *a, const void *b) {

}

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char nombre[40];
    int precio;
} Producto;

int comparar(const void *a, const void *b) {
    const Producto *p = a;
    const Producto *q = b;
    if (p->precio != q->precio) {
        return (p->precio > q->precio) ? -1 : 1;
    }
    return strcmp(p->nombre, q->nombre);
}

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);
    Producto *catalogo = malloc(n * sizeof(Producto));
    if (catalogo == NULL) {
        printf("Sin memoria\n");
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf(" %39[^\n]", catalogo[i].nombre);
        scanf("%d", &catalogo[i].precio);
    }
    qsort(catalogo, n, sizeof(Producto), comparar);
    if (k > n) {
        k = n;
    }
    for (int i = 0; i < k; i++) {
        printf("%d. %s - $%d\n", i + 1, catalogo[i].nombre, catalogo[i].precio);
    }
    free(catalogo);
    return 0;
}
```

<!-- explicacion -->
La comparación invierte el orden natural del precio devolviendo -1 cuando el primero es más caro, para que quede adelante. Cuando empatan, el resultado de `strcmp` ya tiene el formato que `qsort` espera: negativo, cero o positivo según el orden alfabético. Limitar `k` a `n` antes del ciclo evita mostrar productos que no existen.

<!-- pasos -->
1. Lee las dos cantidades y guarda los productos en un arreglo dinámico.
2. Lee los nombres completos, con sus espacios.
3. En la comparación va antes el más caro. Si cuestan lo mismo, decide el orden alfabético.
4. Ordena todo y muestra solo los primeros, con su número.

<!-- ojo -->
Pueden pedirte más productos de los que hay.
