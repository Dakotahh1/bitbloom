---
title: Consultar el inventario
difficulty: media
minutes: 15
tags:
  - qsort
  - bsearch
  - structs
summary: Ordena un inventario por código y responde consultas de stock con bsearch.
hints:
  - Ordena con qsort usando una comparación por código. Usa exactamente la misma función en bsearch.
  - text: Para buscar, arma un Item clave con el código buscado y pasa &clave a bsearch.
    after: 2
  - text: bsearch devuelve un puntero. Si no es NULL, el stock se lee con resultado->stock.
    after: 3
tests:
  - in: |-
      4
      530 12
      115 0
      872 40
      301 7
      3
      301 999 115
    out: |
      301: 7
      999: No existe
      115: Agotado
  - in: |-
      1
      10 5
      2
      10 11
    out: |
      10: 5
      11: No existe
  - in: |-
      6
      9 90
      3 30
      7 70
      1 10
      5 50
      11 110
      4
      1 11 6 7
    hidden: true
    out: |
      1: 10
      11: 110
      6: No existe
      7: 70
---

Lee la cantidad de productos `n` (máximo 500) y luego el código y el stock de cada uno; los códigos no se repiten y vienen desordenados. Después lee la cantidad de consultas `q` y `q` códigos.

Para cada consulta muestra el stock, `Agotado` si el stock es 0, o `No existe` si el código no está. Ordena con `qsort` y busca con `bsearch`.

Con la entrada:

```
4
530 12
115 0
872 40
301 7
3
301 999 115
```

La salida es:

```output
301: 7
999: No existe
115: Agotado
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int codigo;
    int stock;
} Item;

int main(void) {
    Item inventario[500];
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
    int codigo;
    int stock;
} Item;

int porCodigo(const void *a, const void *b) {
    const Item *p = a;
    const Item *q = b;
    if (p->codigo < q->codigo) return -1;
    if (p->codigo > q->codigo) return 1;
    return 0;
}

int main(void) {
    Item inventario[500];
    int n, q;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d %d", &inventario[i].codigo, &inventario[i].stock);
    }
    qsort(inventario, n, sizeof(Item), porCodigo);

    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        Item clave;
        scanf("%d", &clave.codigo);
        Item *res = bsearch(&clave, inventario, n, sizeof(Item), porCodigo);
        if (res == NULL) {
            printf("%d: No existe\n", clave.codigo);
        } else if (res->stock == 0) {
            printf("%d: Agotado\n", clave.codigo);
        } else {
            printf("%d: %d\n", clave.codigo, res->stock);
        }
    }
    return 0;
}
```

<!-- explicacion -->
Ordenar una vez y después buscar muchas veces es la combinación clásica: el orden cuesta algo al principio, pero cada consulta se responde en pocas comparaciones. La clave de búsqueda es un `Item` con solo el código lleno, porque `porCodigo` no mira el stock.

<!-- pasos -->
1. Lee los productos y ordénalos por código.
2. Para cada consulta, arma un producto que solo tenga el código buscado.
3. Búscalo con la misma función de comparación con que ordenaste.
4. Revisa primero si no se encontró, después si el stock es cero y, si no, muestra el stock.

<!-- ojo -->
Un producto agotado sí existe: son dos mensajes distintos.
