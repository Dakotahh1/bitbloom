---
title: Colas con prioridad
minutes: 12
---

En una cola común sale primero el que llegó primero. En una **cola con prioridad**, cada dato entra con un número, su prioridad, y sale primero el de prioridad más alta, sin importar cuándo llegó. Así funcionan la sala de urgencias de un hospital, el planificador de procesos de un sistema operativo y muchos algoritmos de grafos que verás en este módulo.

## El TDA cola con prioridad

La biblioteca del curso la trae en `heap.h`:

| Operación                      | Qué hace                                                   |
| ------------------------------ | ---------------------------------------------------------- |
| `heap_create()`                | Crea una cola con prioridad vacía.                         |
| `heap_push(H, dato, prioridad)` | Agrega un dato con su prioridad, un `int`.                |
| `heap_top(H)`                  | Devuelve el dato de mayor prioridad sin sacarlo, o `NULL`. |
| `heap_pop(H)`                  | Saca el dato de mayor prioridad y lo devuelve, o `NULL`.   |
| `heap_size(H)`                 | Cantidad de datos.                                         |
| `heap_destroy(H)`              | Libera la cola, pero no los datos.                         |

Como las demás estructuras de la biblioteca, guarda punteros `void *` y nunca libera los datos. Con prioridades iguales, sale primero el que entró antes.

```c run
#include <stdio.h>
#include "heap.h"

int main(void) {
    Heap *urgencias = heap_create();
    heap_push(urgencias, "Ana, tos", 1);
    heap_push(urgencias, "Beto, fractura", 4);
    heap_push(urgencias, "Carla, fiebre alta", 3);
    heap_push(urgencias, "Dani, corte profundo", 4);
    heap_push(urgencias, "Elena, dolor de cabeza", 2);

    printf("Esperando: %d\n", heap_size(urgencias));
    printf("Siguiente: %s\n", (char *) heap_top(urgencias));
    while (heap_size(urgencias) > 0) {
        char *paciente = heap_pop(urgencias);
        printf("Atiendo a %s\n", paciente);
    }
    heap_destroy(urgencias);
    return 0;
}
```

```output
Esperando: 5
Siguiente: Beto, fractura
Atiendo a Beto, fractura
Atiendo a Dani, corte profundo
Atiendo a Carla, fiebre alta
Atiendo a Elena, dolor de cabeza
Atiendo a Ana, tos
```

Beto y Dani tienen la misma prioridad, y Beto sale primero porque llegó antes.

```quiz
question: Entran A con prioridad 2, B con prioridad 5 y C con prioridad 5, en ese orden. ¿En qué orden salen?
options:
  - A, B, C
  - B, C, A
  - C, B, A
  - B, A, C
answer: 1
explain: Salen primero los de prioridad 5, y entre ellos el que entró antes, que es B. A sale al final porque su prioridad es la más baja.
```

## Que salga primero el menor

`heap.h` saca siempre la prioridad **mayor**. Si necesitas que salga primero lo más chico, como la tarea más corta o el camino más barato, usa la prioridad con el signo cambiado: entre -5 y -45, el mayor es -5.

```c run
#include <stdio.h>
#include "heap.h"

typedef struct {
    char nombre[20];
    int minutos;
} Tarea;

int main(void) {
    Tarea tareas[] = {{"informe", 45}, {"correo", 5}, {"llamada", 15}, {"revision", 5}};
    Heap *pendientes = heap_create();
    for (int i = 0; i < 4; i++) {
        heap_push(pendientes, &tareas[i], -tareas[i].minutos);
    }
    int reloj = 0;
    while (heap_size(pendientes) > 0) {
        Tarea *t = heap_pop(pendientes);
        reloj += t->minutos;
        printf("%s termina en el minuto %d\n", t->nombre, reloj);
    }
    heap_destroy(pendientes);
    return 0;
}
```

```output
correo termina en el minuto 5
revision termina en el minuto 10
llamada termina en el minuto 25
informe termina en el minuto 70
```

Hacer primero las tareas cortas minimiza el tiempo que esperan en total: si el informe fuera primero, las otras tres esperarían 45 minutos antes de empezar.

```pip
idea: "El signo menos da vuelta el orden: lo más chico pasa a tener la prioridad más alta. El dato no cambia, solo su prioridad."
```

```quiz
question: Con heap.h quieres sacar primero el producto más barato. ¿Qué prioridad le das a un producto de precio p?
options:
  - "p"
  - "-p"
  - "1 / p"
  - "0"
answer: 1
explain: heap.h saca la prioridad mayor. Con -p, el precio más bajo da la prioridad más alta. Con 1 / p, la división entera entre enteros da 0 para casi todos los precios.
```

## ¿Por qué no una lista ordenada?

Una cola con prioridad se podría hacer con una lista que se mantiene ordenada, pero insertar en ella cuesta O(n), porque hay que buscar el lugar. Con una lista desordenada, insertar es O(1), pero sacar cuesta O(n), porque hay que buscar el mayor. `heap.h` usa un **montículo**, que hace las dos operaciones en O(log n). La próxima lección muestra cómo.

| Implementación    | Insertar | Sacar el mayor | Ver el mayor |
| ----------------- | -------- | -------------- | ------------ |
| Lista desordenada | O(1)     | O(n)           | O(n)         |
| Lista ordenada    | O(n)     | O(1)           | O(1)         |
| Montículo         | O(log n) | O(log n)       | O(1)         |

```pip
idea: Cada lista hace una operación muy rápida y otra muy lenta. El montículo hace las dos bastante rápido, y eso conviene cuando se mezclan.
question: Insertas 1000 datos en una lista desordenada y después los sacas todos, del mayor al menor. ¿Qué es lo caro?
options:
  - Insertar
  - Sacar
  - Las dos cosas por igual
answer: 1
explain: Cada vez hay que recorrer todo lo que queda para encontrar el mayor.
```

