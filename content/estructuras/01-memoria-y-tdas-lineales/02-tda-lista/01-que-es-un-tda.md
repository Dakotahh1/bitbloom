---
title: Qué es un TDA
minutes: 13
---

Cuando usas la app del banco, transfieres y consultas tu saldo sin saber cómo guarda el banco tus movimientos. Te basta con saber **qué** puedes hacer. Un **tipo de dato abstracto** (TDA) es exactamente eso para un programa: una lista de operaciones con lo que hace cada una, sin decir cómo están guardados los datos.

## El qué y el cómo

| TDA                                   | Estructura de datos                                  |
| ------------------------------------- | ---------------------------------------------------- |
| Define **qué** operaciones hay         | Define **cómo** se guardan los datos                 |
| "Insertar al final, sacar el primero" | "Nodos enlazados" o "un arreglo con dos índices"     |
| Es lo que usa el resto del programa   | Es lo que está escondido dentro del TDA              |

Un mismo TDA se puede implementar con estructuras distintas. Al programa que lo usa no le cambia nada, pero sí cambia cuánto tarda cada operación. En este módulo primero vas a usar los TDAs como cajas cerradas y después vas a construir las estructuras que llevan adentro.

```pip
idea: "Son dos preguntas distintas: qué puedo hacer y cómo está hecho. Para usar un TDA basta con la primera."
question: ¿Cuál de estas frases habla del cómo?
options:
  - Se puede sacar el primero
  - Cada dato apunta al que sigue
  - Se puede saber cuántos hay
answer: 1
explain: Dice cómo están guardados los datos. Las otras dos son operaciones.
```

## Cómo se especifica

Una especificación dice el nombre del TDA, qué representa y, para cada operación, qué recibe, qué devuelve y qué hace. También las restricciones: lo que no se puede hacer o lo que pasa en los casos borde. Así se ve una parte del TDA Lista que vas a usar:

| Operación                      | Qué hace                                                                 |
| ------------------------------ | ------------------------------------------------------------------------ |
| `list_create()`                | Crea una lista vacía.                                                    |
| `list_pushBack(L, dato)`       | Agrega `dato` al final.                                                  |
| `list_pushFront(L, dato)`      | Agrega `dato` al comienzo.                                               |
| `list_first(L)`                | Devuelve el primer dato y lo deja como **actual**. `NULL` si está vacía. |
| `list_next(L)`                 | Avanza al dato que sigue al actual y lo devuelve. `NULL` al final.       |
| `list_popFront(L)`             | Saca el primer dato y lo devuelve. `NULL` si está vacía.                 |
| `list_size(L)`                 | Cantidad de datos.                                                       |
| `list_destroy(L)`              | Libera la lista.                                                         |

La lista completa, con `list_last`, `list_prev`, `list_pushCurrent`, `list_popCurrent` y las demás, aparece en la siguiente lección.

## Usar la lista

En Bitbloom la lista está lista para usar: escribe `#include "list.h"`, con comillas porque no es parte de la biblioteca estándar de C.

La lista guarda punteros de tipo `void *`, que pueden apuntar a cualquier cosa: un `int`, un `char` o un struct. A cambio, **la lista no copia los datos**: guarda sus direcciones. Mira qué pasa si todas las direcciones son la misma:

```c run
#include <stdio.h>
#include "list.h"

int main(void) {
    List *L = list_create();
    int x;
    for (int i = 1; i <= 3; i++) {
        x = i * 10;
        list_pushBack(L, &x);       /* siempre la misma dirección */
    }
    for (int *p = list_first(L); p != NULL; p = list_next(L)) {
        printf("%d\n", *p);
    }
    list_destroy(L);
    return 0;
}
```

```output
30
30
30
```

Las tres casillas de la lista apuntan a `x`, que al final vale 30. Cada dato necesita su propia memoria, y la forma de conseguirla es pedirla al heap:

```c run
#include <stdio.h>
#include <stdlib.h>
#include "list.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int main(void) {
    List *L = list_create();
    for (int i = 1; i <= 3; i++) {
        list_pushBack(L, nuevoEntero(i * 10));
    }
    for (int *p = list_first(L); p != NULL; p = list_next(L)) {
        printf("%d\n", *p);
    }
    printf("Datos: %d\n", list_size(L));

    int *dato;
    while ((dato = list_popFront(L)) != NULL) {
        free(dato);
    }
    list_destroy(L);
    return 0;
}
```

```output
10
20
30
Datos: 3
```

Dos detalles de este programa:

- `list_first` devuelve un `void *`, que C convierte solo a `int *`. Por eso `int *p = list_first(L)` no necesita conversión.
- Al terminar, primero se libera cada dato y después la lista. `list_destroy` libera los nodos de la lista, pero no lo que guardaban: esa memoria la pediste tú, así que también te toca liberarla.

```pip
idea: Antes de guardar algo en la lista, pregúntate si esa dirección va a seguir siendo válida después.
```

> [!NOTE]
> Los TDAs de Bitbloom siguen los nombres del ramo: `list_create`, `list_pushBack`, `list_first`... Si en otro lugar ves `createList` o `pushBack` a secas, es la misma idea con otro estilo de nombre.

```quiz
question: ¿Qué guarda la lista cuando haces list_pushBack(L, p)?
options:
  - "Una copia del dato al que apunta p"
  - "La dirección p"
  - "El tamaño del dato"
answer: 1
explain: "La lista guarda punteros void *. Si el dato al que apuntan cambia o se libera, la lista lo ve cambiado o queda apuntando a memoria que ya no es tuya."
```

```quiz
question: "Un TDA Cola se puede implementar con nodos enlazados o con un arreglo. ¿Qué cambia para el programa que la usa?"
options:
  - "Tiene que llamar a otras funciones"
  - "Nada en el código, pero puede cambiar cuánto tarda cada operación"
  - "Tiene que guardar los datos de otra forma"
answer: 1
explain: "El TDA define las operaciones; la estructura, cómo se cumplen. El programa sigue usando las mismas funciones, y lo único que cambia es su costo."
```
