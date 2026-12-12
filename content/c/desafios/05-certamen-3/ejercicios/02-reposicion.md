---
title: Reposición de bodega
difficulty: media
minutes: 30
tags:
  - archivos
summary: Lee un inventario desde un archivo, escribe los productos por reponer en otro y calcula el valor total.
tests:
  - files:
      inventario.txt: |
        101 12 990
        102 3 4500
        103 0 1200
        104 25 300
    expectedFiles:
      reposicion.txt: |
        102
        103
    out: |
      Por reponer: 2
      Valor del inventario: 32880
  - files:
      inventario.txt: |
        7 5 100
    expectedFiles:
      reposicion.txt: "\n"
    out: |
      Por reponer: 0
      Valor del inventario: 500
  - files:
      inventario.txt: |
        1 4 10
        2 4 20
        3 6 30
        4 1 40
        5 50 1
    expectedFiles:
      reposicion.txt: |
        1
        2
        4
    hidden: true
    out: |
      Por reponer: 3
      Valor del inventario: 390
---

El archivo `inventario.txt` tiene una línea por producto con su código, la cantidad en bodega y el precio unitario (tres enteros):

```
101 12 990
102 3 4500
103 0 1200
104 25 300
```

Crea el archivo `reposicion.txt` con los códigos de los productos que tienen menos de 5 unidades, uno por línea, en el mismo orden. Para el inventario de arriba queda:

```
102
103
```

Además muestra en la consola cuántos productos hay que reponer y el valor total del inventario (la suma de cantidad por precio de todos los productos):

```output
Por reponer: 2
Valor del inventario: 32880
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    FILE *entrada = fopen("inventario.txt", "r");
    FILE *salida = fopen("reposicion.txt", "w");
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
    FILE *entrada = fopen("inventario.txt", "r");
    FILE *salida = fopen("reposicion.txt", "w");
    if (entrada == NULL || salida == NULL) {
        printf("Error al abrir los archivos\n");
        return 1;
    }

    int codigo, cantidad, precio;
    int reponer = 0;
    long long valor = 0;
    while (fscanf(entrada, "%d %d %d", &codigo, &cantidad, &precio) == 3) {
        valor += (long long)cantidad * precio;
        if (cantidad < 5) {
            fprintf(salida, "%d\n", codigo);
            reponer++;
        }
    }
    fclose(entrada);
    fclose(salida);

    printf("Por reponer: %d\n", reponer);
    printf("Valor del inventario: %lld\n", valor);
    return 0;
}
```

<!-- explicacion -->
Un solo recorrido del archivo resuelve las tres cosas: acumula el valor, cuenta y escribe los productos por reponer. El valor se acumula en `long long` para evitar desbordes con inventarios grandes.
