---
title: Precio con descuento
difficulty: facil
minutes: 8
tags:
  - funciones
  - return
summary: Escribe una función que aplique un descuento y úsala para calcular una compra completa.
hints:
  - El descuento en pesos es precio * descuento / 100. La función devuelve el precio menos ese monto.
  - text: En main, usa un for que lea cada producto, llame a la función y vaya sumando el total.
    after: 2
tests:
  - in: |-
      3
      19990 15
      4990 0
      12000 50
    out: |
      Producto 1: $16992
      Producto 2: $4990
      Producto 3: $6000
      Total: $27982
  - in: |-
      1
      1000 100
    out: |
      Producto 1: $0
      Total: $0
  - in: |-
      2
      999 10
      15990 25
    hidden: true
    out: |
      Producto 1: $900
      Producto 2: $11993
      Total: $12893
  - in: |-
      4
      100 1
      100 99
      250 20
      3333 33
    hidden: true
    out: |
      Producto 1: $99
      Producto 2: $1
      Producto 3: $200
      Producto 4: $2234
      Total: $2534
---

Escribe la función `int precio_final(int precio, int descuento)`, que recibe un precio y un descuento en porcentaje y devuelve el precio con el descuento aplicado. El descuento en pesos se calcula como `precio * descuento / 100`, con división entera.

En `main`, lee la cantidad de productos y, para cada uno, su precio y su descuento. Muestra el precio final de cada producto y el total de la compra.

Con la entrada:

```
3
19990 15
4990 0
12000 50
```

La salida es:

```output
Producto 1: $16992
Producto 2: $4990
Producto 3: $6000
Total: $27982
```

<!-- plantilla -->
```c
#include <stdio.h>

int precio_final(int precio, int descuento) {

}

int main(void) {
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int precio_final(int precio, int descuento) {
    return precio - precio * descuento / 100;
}

int main(void) {
    int n;
    scanf("%d", &n);
    int total = 0;
    for (int i = 1; i <= n; i++) {
        int precio, descuento;
        scanf("%d %d", &precio, &descuento);
        int final = precio_final(precio, descuento);
        printf("Producto %d: $%d\n", i, final);
        total += final;
    }
    printf("Total: $%d\n", total);
    return 0;
}
```

<!-- explicacion -->
La función hace una sola cosa, calcular un precio, y no sabe nada de cómo se leen los datos ni de cómo se muestran. Eso permite usarla dentro del ciclo con cada producto. La multiplicación va antes de la división: `precio * descuento / 100` conserva el resultado, mientras que `descuento / 100 * precio` daría 0 para cualquier descuento menor que 100, por la división entera.

<!-- pasos -->
1. En la función, calcula el descuento en pesos y réstaselo al precio.
2. Lee cuántos productos vienen y repite esa cantidad de veces.
3. En cada vuelta lee el precio y el descuento, y guarda lo que devuelve la función.
4. Muestra el producto con su número y agrega su precio final al total.
5. Después del ciclo, muestra el total.

<!-- ojo -->
El total suma los precios ya rebajados, y los productos se numeran desde el 1.
