---
title: El TDA Mapa
minutes: 14
---

En una lista, encontrar un dato obliga a recorrerla. Un **mapa** guarda pares **(clave, valor)** y encuentra un valor directamente por su clave. Por ejemplo, el precio de un producto por su nombre, un alumno por su número de matrícula o las veces que aparece una palabra. Las claves no se repiten; los valores sí pueden repetirse.

| Clave  | Valor |
| ------ | ----- |
| pan    | 1990  |
| leche  | 1250  |
| huevos | 3600  |

## Sus operaciones

| Operación                      | Qué hace                                                                 |
| ------------------------------ | ------------------------------------------------------------------------ |
| `map_create(hash, igual)`      | Crea un mapa vacío. Recibe dos funciones para comparar claves (abajo).   |
| `map_insert(M, clave, valor)`  | Agrega el par. **Si la clave ya está, no hace nada.**                    |
| `map_search(M, clave)`         | Devuelve el par con esa clave, o `NULL`.                                 |
| `map_remove(M, clave)`         | Saca el par con esa clave y lo devuelve, o devuelve `NULL`.              |
| `map_first(M)`, `map_next(M)`  | Recorren todos los pares.                                                |
| `map_size(M)`                  | Cantidad de pares.                                                       |
| `map_destroy(M)`               | Libera el mapa.                                                          |

Se usa con `#include "map.h"`. Cada par es un struct con dos campos `void *`:

```c
typedef struct {
    void *key;
    void *value;
} MapPair;
```

## Claves de texto y claves numéricas

El mapa no sabe de qué tipo son tus claves. Por eso, al crearlo le pasas dos funciones: una que convierte una clave en un número (su *hash*, que verás en el tema siguiente) y otra que dice si dos claves son iguales. La biblioteca trae las dos para los casos comunes:

| Claves              | Se crea con                                |
| ------------------- | ------------------------------------------ |
| Cadenas (`char *`)  | `map_create(hash_string, equal_string)`    |
| Enteros (`int *`)   | `map_create(hash_int, equal_int)`          |

## Una lista de precios

Las claves de este ejemplo son textos fijos del programa, que duran hasta el final, y cada precio vive en el heap:

```c run
#include <stdio.h>
#include <stdlib.h>
#include "map.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int main(void) {
    Map *precios = map_create(hash_string, equal_string);
    map_insert(precios, "pan", nuevoEntero(1990));
    map_insert(precios, "leche", nuevoEntero(1250));
    map_insert(precios, "huevos", nuevoEntero(3600));

    char *buscados[] = {"leche", "cafe"};
    for (int i = 0; i < 2; i++) {
        MapPair *par = map_search(precios, buscados[i]);
        if (par == NULL) {
            printf("%s: no esta\n", buscados[i]);
        } else {
            printf("%s: %d\n", buscados[i], *(int *) par->value);
        }
    }
    printf("Productos: %d\n", map_size(precios));

    for (MapPair *par = map_first(precios); par != NULL; par = map_next(precios)) {
        free(par->value);
    }
    map_destroy(precios);
    return 0;
}
```

```output
leche: 1250
cafe: no esta
Productos: 3
```

El valor llega como `void *`: para leerlo se convierte a `int *` y se desreferencia, `*(int *) par->value`.

```pip
idea: La clave es lo que sabes, y el valor, lo que quieres averiguar. Antes de programar, decide cuál es cuál.
question: Quieres saber cuántas unidades quedan de cada producto. ¿Qué va como clave?
options:
  - La cantidad
  - El nombre del producto
  - Las dos cosas juntas
answer: 1
explain: Partes del nombre y llegas a la cantidad. Además, dos productos pueden tener la misma cantidad, y las claves no se repiten.
```

## Cambiar un valor

Como `map_insert` no hace nada si la clave ya existe, insertar de nuevo no cambia un precio. Se busca el par y se cambia su valor:

```c
MapPair *par = map_search(precios, "pan");
if (par != NULL) {
    *(int *) par->value = 2100;
}
```

> [!WARNING]
> `map_insert(precios, "pan", nuevoEntero(2100))` no cambia nada, y el entero nuevo queda reservado sin que nadie lo libere.

```pip
idea: "Casi todo lo que se hace con un mapa empieza igual: buscar la clave y ver si está. Lo que cambia es qué haces en cada caso."
```

```quiz
question: ¿Qué hace map_insert(M, "pan", v) si "pan" ya es una clave del mapa?
options:
  - Reemplaza el valor anterior por v.
  - No hace nada.
  - Agrega un segundo par con la misma clave.
  - Termina el programa con un error.
answer: 1
explain: Las claves no se repiten, y la biblioteca deja el par que ya estaba. Para cambiar el valor se busca el par con map_search y se modifica su campo value.
```

## Claves que duran

El mapa guarda la dirección de la clave, no una copia. Si lees palabras con `scanf` en un mismo arreglo y lo insertas tal cual, todas las claves apuntan a ese arreglo, que cambia con cada lectura. Es el mismo problema de guardar `&x` en una lista. Cada clave leída se copia a su propio espacio:

```c
char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}
```

```c
char palabra[31];
while (scanf("%30s", palabra) == 1) {
    if (map_search(M, palabra) == NULL) {
        map_insert(M, copiar(palabra), nuevoEntero(0));
    }
}
```

Buscar con `palabra` sí está bien: `map_search` solo compara, no guarda nada.

```quiz
question: Un programa lee palabras con scanf("%30s", palabra) y hace map_insert(M, palabra, valor) sin copiarlas. ¿Qué pasa?
options:
  - Funciona bien, porque el mapa copia la clave.
  - Todas las claves apuntan al mismo arreglo, que al final tiene la última palabra leída.
  - No compila, porque palabra es un arreglo.
  - El mapa queda vacío.
answer: 1
explain: El mapa guarda la dirección que recibe. Con cada lectura cambia el contenido de ese único arreglo, y con él cambian todas las claves. Por eso cada clave se copia con malloc antes de insertarla.
```

## Recorrer y liberar

`map_first` y `map_next` visitan todos los pares en un orden que no sirve para nada: no es el de inserción ni el alfabético. Úsalos cuando el orden no importa, como para sumar o liberar memoria, y no insertes ni elimines mientras recorres.

El mapa no libera tus claves ni tus valores. Antes de `map_destroy` se recorre y se libera lo que reservaste:

```c
for (MapPair *par = map_first(M); par != NULL; par = map_next(M)) {
    free(par->key);
    free(par->value);
}
map_destroy(M);
```

`map_remove` devuelve el par que sacó, y desde ese momento el par, su clave y su valor quedan a tu cargo:

```c
MapPair *par = map_remove(M, palabra);
if (par != NULL) {
    free(par->key);
    free(par->value);
    free(par);
}
```
