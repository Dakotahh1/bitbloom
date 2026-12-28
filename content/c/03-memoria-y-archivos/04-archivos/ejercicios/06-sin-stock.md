---
title: Pedido de reposición
difficulty: media
minutes: 12
tags:
  - archivos
  - fscanf
summary: Lee un archivo de productos y escribe en otro los que se quedaron sin stock.
hints:
  - Cada línea tiene un código, un nombre de una palabra y el stock. Lee con fscanf(entrada, "%d %30s %d", ...) mientras devuelva 3.
  - text: Escribe en pedido.txt solo los productos con stock 0, con su código y su nombre.
    after: 2
tests:
  - files:
      productos.txt: |
        101 lapiz 25
        102 goma 0
        103 regla 4
        104 compas 0
        105 tijeras 9
    expectedFiles:
      pedido.txt: |
        102 goma
        104 compas
    out: |
      Productos revisados: 5
      Sin stock: 2
  - files:
      productos.txt: |
        200 cuaderno 10
    expectedFiles:
      pedido.txt: ''
    out: |
      Productos revisados: 1
      Sin stock: 0
  - files:
      productos.txt: |
        1 a 0
        2 b 0
        3 c 0
    expectedFiles:
      pedido.txt: |
        1 a
        2 b
        3 c
    hidden: true
    out: |
      Productos revisados: 3
      Sin stock: 3
---

El archivo `productos.txt` tiene una línea por producto, con su código, su nombre (una palabra) y su stock. Escribe en `pedido.txt` el código y el nombre de los productos que tienen stock 0, uno por línea y en el mismo orden. En la consola, muestra cuántos productos se revisaron y cuántos están sin stock.

Si `productos.txt` contiene:

```
101 lapiz 25
102 goma 0
103 regla 4
104 compas 0
105 tijeras 9
```

`pedido.txt` queda así:

```
102 goma
104 compas
```

Y en la consola se muestra:

```output
Productos revisados: 5
Sin stock: 2
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    FILE *entrada = fopen("productos.txt", "r");
    FILE *salida = fopen("pedido.txt", "w");
    if (entrada == NULL || salida == NULL) {
        printf("Error al abrir los archivos\n");
        return 1;
    }

    fclose(entrada);
    fclose(salida);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    FILE *entrada = fopen("productos.txt", "r");
    FILE *salida = fopen("pedido.txt", "w");
    if (entrada == NULL || salida == NULL) {
        printf("Error al abrir los archivos\n");
        return 1;
    }
    int codigo, stock;
    char nombre[31];
    int revisados = 0, sin_stock = 0;
    while (fscanf(entrada, "%d %30s %d", &codigo, nombre, &stock) == 3) {
        revisados++;
        if (stock == 0) {
            fprintf(salida, "%d %s\n", codigo, nombre);
            sin_stock++;
        }
    }
    fclose(entrada);
    fclose(salida);
    printf("Productos revisados: %d\n", revisados);
    printf("Sin stock: %d\n", sin_stock);
    return 0;
}
```

<!-- explicacion -->
`fscanf` devuelve cuántos datos logró leer. Mientras sean los 3 de una línea completa, el ciclo sigue; al final del archivo devuelve menos y el ciclo termina solo. El `%30s` limita el nombre a 30 caracteres para que siempre quepa en `nombre[31]`, que necesita un espacio más para el `'\0'`.

<!-- pasos -->
1. Lee de cada línea el código, el nombre y el stock, mientras consigas los tres.
2. Cuenta cada producto que revisas.
3. Si no le queda stock, escribe su código y su nombre en el pedido, y cuéntalo aparte.
4. Cierra los archivos y muestra las dos cuentas.

<!-- ojo -->
Relee qué datos lleva cada línea del pedido.

<!-- pregunta -->
```quiz
question: ¿Qué escribes en pedido.txt por la línea 110 borrador 0?
options:
  - "110 borrador 0"
  - "110 borrador"
  - borrador
answer: 1
explain: El pedido lleva el código y el nombre. El stock solo sirve para decidir.
```
