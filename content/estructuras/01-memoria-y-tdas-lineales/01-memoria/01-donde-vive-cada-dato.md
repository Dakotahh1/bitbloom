---
title: Dónde vive cada dato
minutes: 12
---

En este ramo la pregunta cambia: ya sabes escribir programas en C, y ahora se trata de **organizar los datos** para que cada operación sea rápida. Una lista de espera, un catálogo de canciones o un mapa de rutas no son más que datos guardados en memoria y conectados con punteros. Por eso partimos repasando cómo usa la memoria un programa.

## Tres zonas

| Zona       | Qué guarda                                           | Cuánto dura                                 |
| ---------- | ---------------------------------------------------- | ------------------------------------------- |
| Estática   | Variables globales y variables `static`              | Todo el programa                            |
| Stack      | Variables locales y parámetros de cada función       | Desde que la función empieza hasta que termina |
| Heap       | Lo que pides con `malloc`, `calloc` o `realloc`       | Hasta que llamas a `free`                   |

Este programa guarda contadores en la zona estática y en el stack. Fíjate en cuáles se reinician:

```c run
#include <stdio.h>

int llamadas = 0;           /* estática: existe todo el programa */

void saludar(void) {
    int veces = 0;          /* stack: nace y muere en cada llamada */
    static int total = 0;   /* estática, aunque esté dentro de la función */
    veces++;
    total++;
    llamadas++;
    printf("veces=%d total=%d llamadas=%d\n", veces, total, llamadas);
}

int main(void) {
    saludar();
    saludar();
    saludar();
    return 0;
}
```

```output
veces=1 total=1 llamadas=1
veces=1 total=2 llamadas=2
veces=1 total=3 llamadas=3
```

`veces` vuelve a valer 0 en cada llamada porque vive en el stack: se crea al entrar a `saludar` y desaparece al salir.

```pip
idea: "El stack se ordena solo: lo que usa una función aparece al llamarla y desaparece al terminar. El heap, en cambio, lo administras tú."
question: Si llamas a saludar una cuarta vez, ¿qué muestra?
options:
  - veces=4 total=4 llamadas=4
  - veces=1 total=4 llamadas=4
  - veces=1 total=1 llamadas=4
answer: 1
explain: Solo veces vive en el stack. Las otras dos conservan su valor.
```

## El stack es una pila

Cada vez que llamas a una función, se apila un **marco** con sus variables locales. Cuando la función termina, su marco se saca. Siempre sale el último que entró:

```text
main llama a promedio, que llama a sumar:

   | sumar    |  <- se saca primero, al terminar sumar
   | promedio |
   | main     |
   +----------+
```

Esa forma de trabajar, donde el último en entrar es el primero en salir, vuelve más adelante como un TDA: la pila.

## Pasar la dirección

Un parámetro es una copia del valor. Para que una función cambie una variable de quien la llama, recibe su dirección:

```c run
#include <stdio.h>

void intercambiar(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void) {
    int x = 3, y = 7;
    intercambiar(&x, &y);
    printf("x=%d y=%d\n", x, y);
    return 0;
}
```

```output
x=7 y=3
```

Los arreglos siempre llegan así: lo que recibe la función es la dirección de la primera casilla. Por eso una función puede modificar un arreglo sin devolverlo.

## La trampa de las variables locales

Esta función devuelve la dirección de una variable local:

```c
int *mal(void) {
    int x = 42;
    return &x;      /* x deja de existir al salir de la función */
}
```

Cuando `mal` termina, su marco se saca del stack y `x` ya no existe. El puntero que recibe `main` apunta a memoria que se va a reutilizar en la siguiente llamada. Clang lo advierte: *address of stack memory associated with local variable 'x' returned*.

La solución es guardar el dato en el heap, que no depende de la función:

```c
int *bien(void) {
    int *p = malloc(sizeof(int));
    *p = 42;
    return p;       /* sigue vivo hasta que alguien haga free(p) */
}
```

Todas las estructuras de este ramo funcionan así: cada nodo, cada par de un mapa y cada vértice de un grafo se pide al heap, porque tienen que seguir existiendo después de que termina la función que los creó.

```pip
idea: "Una pregunta ordena todo: ¿este dato tiene que seguir vivo cuando la función termine? Si la respuesta es sí, va al heap."
```

```quiz
question: ¿Dónde vive una variable declarada dentro de una función, sin static?
options:
  - "En el heap"
  - "En el stack"
  - "En la zona estática"
answer: 1
explain: "Las variables locales y los parámetros viven en el marco de la función, en el stack, y desaparecen cuando la función termina."
```

```quiz
question: Una función crea un nodo con malloc y devuelve su dirección. ¿Qué pasa con el nodo cuando la función termina?
options:
  - "Se libera solo, como las variables locales"
  - "Sigue existiendo hasta que alguien llame a free"
  - "Queda en el stack hasta que termine main"
answer: 1
explain: "Lo que se pide con malloc vive en el heap y no depende de ninguna función. Solo se libera con free, o al terminar el programa."
```
