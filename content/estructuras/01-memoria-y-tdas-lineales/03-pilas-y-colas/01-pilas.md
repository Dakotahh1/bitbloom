---
title: Pilas
minutes: 12
---

Una **pila** es una colección donde el último dato que entra es el primero que sale. Se le dice LIFO, por *last in, first out*. Funciona como una pila de platos: pones arriba y sacas de arriba.

Está en más lugares de los que parece:

- **Deshacer** en un editor: cada cambio se apila y Ctrl+Z saca el último.
- **El botón Atrás** del navegador: cada página visitada se apila.
- **Las llamadas a funciones**: cada llamada apila su marco en el stack, como viste en la primera lección.

## El TDA Pila

| Operación             | Qué hace                                                        |
| --------------------- | --------------------------------------------------------------- |
| `stack_create()`      | Crea una pila vacía.                                            |
| `stack_push(S, dato)` | Pone `dato` en el tope.                                         |
| `stack_top(S)`        | Devuelve el dato del tope sin sacarlo. `NULL` si está vacía.    |
| `stack_pop(S)`        | Saca el dato del tope y lo devuelve. `NULL` si está vacía.      |
| `stack_size(S)`       | Cantidad de datos.                                              |
| `stack_clean(S)`      | Saca todos los datos.                                           |
| `stack_destroy(S)`    | Libera la pila.                                                 |

Se usa con `#include "stack.h"`. Como la lista, guarda punteros y no libera tus datos.

```text
push(1)  push(2)  push(3)          pop() devuelve 3

  | 3 |  <- tope                     | 2 |  <- tope
  | 2 |                              | 1 |
  | 1 |                              +---+
  +---+
```

Fíjate en lo que **no** tiene: no hay forma de mirar el dato del fondo ni de recorrer la pila. Esa restricción es la gracia del TDA: si algo es una pila, sabes que solo se toca por arriba.

```pip
idea: "Una pila responde siempre la misma pregunta: ¿qué fue lo último que quedó pendiente?"
question: Entran 1, 2 y 3 a una pila vacía. ¿Cuántos hay que sacar para ver el 1?
options:
  - Ninguno
  - "2"
  - "3"
answer: 1
explain: El 3 y el 2 están encima.
```

## Dar vuelta una palabra

Los datos salen al revés de como entraron, así que una pila invierte cualquier secuencia. Aquí cada dato es la dirección de una letra dentro del arreglo `palabra`, que sigue existiendo mientras se usa la pila:

```c run
#include <stdio.h>
#include "stack.h"

int main(void) {
    char palabra[] = "recursos";
    Stack *S = stack_create();
    for (int i = 0; palabra[i] != '\0'; i++) {
        stack_push(S, &palabra[i]);
    }
    while (stack_size(S) > 0) {
        char *c = stack_pop(S);
        printf("%c", *c);
    }
    printf("\n");
    stack_destroy(S);
    return 0;
}
```

```output
sosrucer
```

No hizo falta `malloc`: las letras ya tienen su memoria en el arreglo. Lo importante es que lo apuntado viva al menos tanto como la pila lo use.

```pip
idea: Antes de pedir memoria, mira si el dato ya vive en otra parte. La pila solo necesita una dirección que siga siendo válida.
```

## Guardar el estado anterior

Muchos problemas usan la pila para recordar "dónde iba" y volver después. Para revisar si los paréntesis de `(a[i] + b) * c` están bien cerrados, cada símbolo que abre se apila, y cada uno que cierra tiene que coincidir con el tope. Lo vas a programar en los ejercicios.

```quiz
question: "Una pila vacía recibe push(1), push(2), pop(), push(3) y push(4). ¿Qué devuelve stack_top?"
options:
  - "1"
  - "3"
  - "4"
answer: 2
explain: "Después del pop quedan 1 y, sobre él, 3 y 4. El tope es el último que entró: 4."
```

```quiz
question: ¿Qué operación NO es parte del TDA Pila?
options:
  - "Mirar el tope"
  - "Ver el dato del fondo"
  - "Saber cuántos datos hay"
answer: 1
explain: "Una pila solo se toca por arriba. Para llegar al fondo habría que sacar todo lo demás."
```
