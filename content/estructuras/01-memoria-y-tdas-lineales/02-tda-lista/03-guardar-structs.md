---
title: Guardar structs
minutes: 14
---

La gracia de que la lista guarde `void *` es que sirve para cualquier dato. En la práctica, casi siempre guarda structs: productos, alumnos, tickets o canciones.

## Una lista de productos

Cada producto se crea en el heap y la lista guarda su dirección. Al sacarlo de la lista, el puntero se recibe como `Producto *` y se usa con `->`:

```c run
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"

typedef struct {
    char nombre[30];
    int precio;
    int stock;
} Producto;

Producto *crearProducto(const char *nombre, int precio, int stock) {
    Producto *p = malloc(sizeof(Producto));
    strcpy(p->nombre, nombre);
    p->precio = precio;
    p->stock = stock;
    return p;
}

Producto *buscar(List *L, const char *nombre) {
    for (Producto *p = list_first(L); p != NULL; p = list_next(L)) {
        if (strcmp(p->nombre, nombre) == 0) {
            return p;
        }
    }
    return NULL;
}

int main(void) {
    List *bodega = list_create();
    list_pushBack(bodega, crearProducto("arroz", 1290, 14));
    list_pushBack(bodega, crearProducto("porotos", 1890, 0));
    list_pushBack(bodega, crearProducto("tallarines", 990, 31));

    Producto *p = buscar(bodega, "porotos");
    if (p != NULL) {
        printf("%s: $%d, quedan %d\n", p->nombre, p->precio, p->stock);
    }

    int valor = 0;
    for (p = list_first(bodega); p != NULL; p = list_next(bodega)) {
        valor += p->precio * p->stock;
    }
    printf("Valor de la bodega: $%d\n", valor);

    while ((p = list_popFront(bodega)) != NULL) {
        free(p);
    }
    list_destroy(bodega);
    return 0;
}
```

```output
porotos: $1890, quedan 0
Valor de la bodega: $48750
```

`buscar` devuelve el puntero al producto que está **dentro** de la lista. Si el programa le cambia el stock, el cambio queda guardado en la lista, porque es el mismo struct.

```pip
idea: "Pasar punteros de un lado a otro no crea productos nuevos: hay uno solo, y todos miran el mismo."
question: Sacas un producto con list_popFront y lo guardas en p. ¿Qué pasó con el producto?
options:
  - Se liberó
  - Sigue en la memoria, y p es la forma de llegar a él
  - Quedó al final de la lista
answer: 1
explain: La lista solo lo soltó. Si no lo vas a usar más, te toca liberarlo.
```

## Dos listas con los mismos structs

Para separar productos, no hace falta copiarlos: una segunda lista puede guardar las mismas direcciones.

```c
List *agotados = list_create();
for (Producto *p = list_first(bodega); p != NULL; p = list_next(bodega)) {
    if (p->stock == 0) {
        list_pushBack(agotados, p);
    }
}
```

Ahora cada producto agotado está en las dos listas. Al liberar, cada struct se libera **una sola vez**: por ejemplo, vaciando `bodega` con `free` y destruyendo `agotados` sin liberar sus datos.

```pip
idea: Elige una sola lista como dueña, que es la que libera. Las demás solo miran.
```

## Listas dentro de structs

Un struct puede tener una lista como campo. Así se modela un curso con sus alumnos, o una playlist con sus canciones:

```c
typedef struct {
    char nombre[40];
    List *alumnos;      /* lista de Alumno * */
} Curso;
```

```text
cursos:  [ Algoritmos ] -> [ Bases de datos ] -> NULL
              |                  |
              v                  v
         Ana -> Beto        Cata -> Dani -> Ema
```

Recorrer los alumnos de cada curso usa dos listas distintas, una dentro de la otra, y eso funciona: cada lista tiene su propio actual.

```quiz
question: "Dos listas guardan los mismos Producto *. ¿Cómo se libera la memoria sin errores?"
options:
  - "Se hace free de los datos de las dos listas"
  - "Se hace free de los datos de una sola lista y después se destruyen ambas"
  - "Basta con list_destroy en las dos"
answer: 1
explain: "Cada struct se pidió una vez, así que se libera una vez. Liberarlo desde las dos listas sería un doble free, y list_destroy no libera los datos."
```

```quiz
question: "buscar devuelve un Producto * que está en la lista y el programa hace p->stock = 5. ¿Qué pasa con la lista?"
options:
  - "Nada, p es una copia"
  - "El producto dentro de la lista ahora tiene stock 5"
  - "Se agrega un producto nuevo"
answer: 1
explain: "La lista guarda la dirección del struct y buscar devuelve esa misma dirección. Es el mismo producto."
```
