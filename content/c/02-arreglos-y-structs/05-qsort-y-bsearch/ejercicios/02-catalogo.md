---
title: Catálogo ordenado
difficulty: media
minutes: 12
tags:
  - qsort
  - structs
summary: Ordena un catálogo de productos por precio y, si empatan, por código.
hints:
  - La función de comparación recibe punteros a Producto. Conviértelos con const Producto *p = a;
  - text: Compara primero los precios. Solo si son iguales, compara los códigos.
    after: 2
tests:
  - in: |-
      5
      310 4990
      120 1990
      455 4990
      200 990
      101 1990
    out: |
      200 $990
      101 $1990
      120 $1990
      310 $4990
      455 $4990
  - in: |-
      1
      7 100
    out: |
      7 $100
  - in: |-
      6
      60 300
      50 300
      40 300
      30 100
      20 200
      10 100
    hidden: true
    out: |
      10 $100
      30 $100
      20 $200
      40 $300
      50 $300
      60 $300
---

Lee la cantidad de productos `n` (máximo 100) y luego el código y el precio de cada uno. Ordena el catálogo con `qsort` de menor a mayor precio; si dos productos cuestan lo mismo, va primero el de código menor. Muestra el catálogo ordenado, un producto por línea.

Con la entrada:

```
5
310 4990
120 1990
455 4990
200 990
101 1990
```

La salida es:

```output
200 $990
101 $1990
120 $1990
310 $4990
455 $4990
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int codigo;
    int precio;
} Producto;

int main(void) {
    Producto catalogo[100];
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
    int codigo;
    int precio;
} Producto;

int porPrecioYCodigo(const void *a, const void *b) {
    const Producto *p = a;
    const Producto *q = b;
    if (p->precio != q->precio) {
        return (p->precio < q->precio) ? -1 : 1;
    }
    if (p->codigo != q->codigo) {
        return (p->codigo < q->codigo) ? -1 : 1;
    }
    return 0;
}

int main(void) {
    Producto catalogo[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d %d", &catalogo[i].codigo, &catalogo[i].precio);
    }
    qsort(catalogo, n, sizeof(Producto), porPrecioYCodigo);
    for (int i = 0; i < n; i++) {
        printf("%d $%d\n", catalogo[i].codigo, catalogo[i].precio);
    }
    return 0;
}
```

<!-- explicacion -->
Un criterio de desempate se escribe como una cadena: si el primer campo decide, se responde con él; si empatan, se pasa al siguiente. `qsort` no garantiza mantener el orden original de los elementos iguales, por eso el desempate por código tiene que estar explícito en la comparación.

<!-- pasos -->
1. Lee los productos en un arreglo del tipo que definiste.
2. En la función de comparación, mira primero los precios.
3. Si son iguales, decide con los códigos.
4. Ordena y muestra un producto por línea.

<!-- ojo -->
El código solo decide cuando dos productos cuestan lo mismo.

<!-- pregunta -->
```quiz
question: El 455 y el 310 cuestan lo mismo, y el 455 se leyó primero. ¿Cuál va antes?
options:
  - El 455, porque llegó primero
  - El 310, porque su código es menor
answer: 1
explain: Con el mismo precio decide el código. El orden en que se leyeron no importa.
```
