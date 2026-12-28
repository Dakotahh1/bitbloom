---
title: Productos por reponer
difficulty: media
minutes: 10
tags:
  - arreglos de structs
  - inventario
summary: Revisa un inventario guardado en un arreglo de structs y calcula cuánto comprar de cada producto con poco stock.
hints:
  - Lee cada producto con scanf("%19s %d %d", ...). El nombre es un arreglo de char, así que va sin &.
  - text: Un producto se repone si su stock es menor que su mínimo, y se compra lo necesario para llegar al doble del mínimo.
    after: 2
tests:
  - in: |-
      4
      lapices 5 15
      cuadernos 40 20
      gomas 0 10
      reglas 10 10
    out: |
      lapices: comprar 25
      gomas: comprar 20
  - in: |-
      1
      tijeras 8 3
    out: |
      Todo el inventario está en orden
  - in: |-
      3
      a 0 1
      b 1 1
      c 2 5
    hidden: true
    out: |
      a: comprar 2
      c: comprar 8
  - in: |-
      2
      pegamento 9 10
      clips 100 50
    hidden: true
    out: |
      pegamento: comprar 11
---

Una librería guarda, para cada producto, su nombre (una sola palabra, de hasta 19 letras), el stock actual y el stock mínimo. Define el tipo `Producto` con esos tres campos y guarda el inventario en un arreglo.

Lee la cantidad de productos (entre 1 y 50) y sus datos. Para cada producto con stock **menor** que su mínimo, muestra cuántas unidades hay que comprar para llegar al doble del mínimo, en el mismo orden de la entrada. Si ninguno lo necesita, muestra `Todo el inventario está en orden`.

Con la entrada:

```
4
lapices 5 15
cuadernos 40 20
gomas 0 10
reglas 10 10
```

La salida es:

```output
lapices: comprar 25
gomas: comprar 20
```

<!-- plantilla -->
```c
#include <stdio.h>

typedef struct {
    char nombre[20];
    int stock;
    int minimo;
} Producto;

int main(void) {
    Producto inventario[50];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

typedef struct {
    char nombre[20];
    int stock;
    int minimo;
} Producto;

int main(void) {
    Producto inventario[50];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%19s %d %d", inventario[i].nombre, &inventario[i].stock, &inventario[i].minimo);
    }
    int por_reponer = 0;
    for (int i = 0; i < n; i++) {
        if (inventario[i].stock < inventario[i].minimo) {
            int comprar = 2 * inventario[i].minimo - inventario[i].stock;
            printf("%s: comprar %d\n", inventario[i].nombre, comprar);
            por_reponer++;
        }
    }
    if (por_reponer == 0) {
        printf("Todo el inventario está en orden\n");
    }
    return 0;
}
```

<!-- explicacion -->
Cada `Producto` mantiene juntos los tres datos de un mismo artículo, así que `inventario[i]` siempre trae el nombre con su stock y su mínimo. El contador `por_reponer` sirve solo para saber, al final, si hay que mostrar el mensaje de inventario en orden. Un producto con stock igual al mínimo no se repone: la condición es estrictamente menor.

<!-- pasos -->
1. Lee los productos en el arreglo.
2. Recórrelo y revisa cuáles tienen el stock por debajo del mínimo.
3. Para esos, calcula cuánto falta para llegar al doble del mínimo y muéstralo.
4. Cuenta los que mostraste, para saber si hay que avisar que todo está en orden.

<!-- ojo -->
Tener justo el mínimo no es estar por debajo de él.
