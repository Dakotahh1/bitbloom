---
title: Arreglos de structs
minutes: 10
---

La combinación más útil es un arreglo de structs: una lista donde cada elemento es un registro completo. Es lo más parecido a una tabla de una base de datos o a una planilla.

```c run
#include <stdio.h>

typedef struct {
    char nombre[20];
    int stock;
    int precio;
} Producto;

int main(void) {
    Producto bodega[4] = {
        {"Cuaderno", 30, 1990},
        {"Lápiz", 120, 350},
        {"Mochila", 5, 24990},
        {"Regla", 0, 890}
    };

    int valorTotal = 0;
    for (int i = 0; i < 4; i++) {
        valorTotal += bodega[i].stock * bodega[i].precio;
        if (bodega[i].stock == 0) {
            printf("Sin stock: %s\n", bodega[i].nombre);
        }
    }
    printf("Valor del inventario: %d\n", valorTotal);
    return 0;
}
```

`bodega[i]` es un `Producto` completo, y `bodega[i].stock` es su campo `stock`. Todo lo que aprendiste de arreglos sirve igual: recorrerlos, buscar, contar, encontrar el máximo.

## Buscar el mejor

Para encontrar el elemento con el mayor valor en algún campo, guarda la **posición** del mejor y no solo el valor. Así después puedes mostrar todos sus datos:

```pip
idea: "Cuando busques el mejor, guarda su posición y no su valor: con la posición llegas a todos sus datos."
question: Guardaste solo el precio más alto, 24990. ¿Puedes mostrar el nombre de ese producto?
options:
  - Sí, el precio trae el nombre
  - No, hay que volver a buscar de quién es
answer: 1
explain: "Un número suelto no dice de dónde salió. La posición sí: bodega[mejor] tiene todos los campos."
```

```c
int mejor = 0;
for (int i = 1; i < n; i++) {
    if (bodega[i].precio > bodega[mejor].precio) {
        mejor = i;
    }
}
printf("El más caro es %s\n", bodega[mejor].nombre);
```

## Ordenar structs

Los algoritmos de ordenamiento funcionan igual. La diferencia es que comparas un campo y, al intercambiar, mueves el struct completo:

```c
if (v[j].precio < v[posMenor].precio) {
    posMenor = j;
}
...
Producto aux = v[i];
v[i] = v[posMenor];
v[posMenor] = aux;
```

> [!TIP]
> Si los structs son grandes y los ordenas muchas veces, intercambiar copias completas es lento. En esos casos se ordena un arreglo de punteros o de índices. Para los ejercicios de este curso, intercambiar el struct completo está bien.

```quiz
question: Tienes Producto bodega[10]; ¿cómo accedes al precio del tercer producto?
options:
  - "bodega.precio[2]"
  - "bodega[2].precio"
  - "bodega[3].precio"
answer: 1
explain: "Primero eliges el elemento del arreglo (índice 2 para el tercero) y después el campo con el punto."
```
