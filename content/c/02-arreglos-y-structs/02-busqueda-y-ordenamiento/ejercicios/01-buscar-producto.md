---
title: Buscar un producto
difficulty: facil
minutes: 8
tags:
  - búsqueda lineal
summary: Busca un código en la lista de productos de una tienda y muestra su precio.
hints:
  - Usa dos arreglos paralelos, uno para los códigos y otro para los precios. El producto i tiene su código en codigos[i] y su precio en precios[i].
  - text: Busca el código en el arreglo de códigos y, si lo encuentras en la posición i, muestra precios[i].
    after: 2
tests:
  - in: |-
      4
      101 990
      205 1500
      330 2490
      412 600
      330
    out: |
      Precio: 2490
  - in: |-
      4
      101 990
      205 1500
      330 2490
      412 600
      999
    out: |
      Producto no encontrado
  - in: |-
      1
      7 100
      7
    hidden: true
    out: |
      Precio: 100
  - in: |-
      5
      11 350
      22 700
      33 1050
      44 1400
      55 1750
      11
    hidden: true
    out: |
      Precio: 350
---

Una tienda tiene `n` productos (como máximo 50). Lee `n` y después, para cada producto, su código y su precio (dos enteros por línea). Al final viene el código que se quiere buscar.

Si el código existe, muestra su precio. Si no, muestra `Producto no encontrado`.

Con la entrada:

```
4
101 990
205 1500
330 2490
412 600
330
```

La salida es:

```output
Precio: 2490
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int codigos[50], precios[50];
    int n, buscado;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int buscar(int v[], int n, int valor) {
    for (int i = 0; i < n; i++) {
        if (v[i] == valor) {
            return i;
        }
    }
    return -1;
}

int main(void) {
    int codigos[50], precios[50];
    int n, buscado;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d %d", &codigos[i], &precios[i]);
    }
    scanf("%d", &buscado);

    int pos = buscar(codigos, n, buscado);
    if (pos == -1) {
        printf("Producto no encontrado\n");
    } else {
        printf("Precio: %d\n", precios[pos]);
    }
    return 0;
}
```

<!-- explicacion -->
Los **arreglos paralelos** guardan datos relacionados en la misma posición de arreglos distintos. La búsqueda entrega una posición, y esa posición sirve para leer el precio en el otro arreglo. Más adelante, con structs, vas a poder guardar código y precio juntos en un solo arreglo.

<!-- pasos -->
1. Guarda los códigos en un arreglo y los precios en otro: la misma posición en los dos es el mismo producto.
2. Lee el código que buscan.
3. Recorre los códigos hasta encontrarlo y quédate con su posición.
4. Si lo encontraste, muestra el precio de esa posición. Si no, avisa.

<!-- ojo -->
El código que se busca viene al final, después de todos los productos.
