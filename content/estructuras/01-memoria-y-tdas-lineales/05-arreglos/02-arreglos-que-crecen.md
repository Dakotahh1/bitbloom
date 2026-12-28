---
title: Arreglos que crecen
minutes: 15
---

Una pila o una cola con capacidad fija sirve si sabes cuántos datos vendrán. Cuando no lo sabes, necesitas un **arreglo dinámico**: un arreglo en el heap que crece con `realloc` cuando se llena. Así funcionan las listas de Python o el `ArrayList` de Java.

```c
typedef struct {
    int *datos;
    int tamano;        /* casillas usadas */
    int capacidad;     /* casillas reservadas */
} Arreglo;
```

`tamano` es lo que ve quien usa el arreglo; `capacidad` es un detalle interno. Llegar a la casilla `i` es directo, `datos[i]`, igual que en un arreglo normal.

## Agregar al final

Si hay espacio, `agregar` escribe en `datos[tamano]`. Si no, primero duplica la capacidad:

```c run
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int *datos;
    int tamano;
    int capacidad;
} Arreglo;

Arreglo *crearArreglo(void) {
    Arreglo *A = malloc(sizeof(Arreglo));
    A->capacidad = 1;
    A->tamano = 0;
    A->datos = malloc(A->capacidad * sizeof(int));
    return A;
}

void agregar(Arreglo *A, int x) {
    if (A->tamano == A->capacidad) {
        int *nuevo = realloc(A->datos, 2 * A->capacidad * sizeof(int));
        if (nuevo == NULL) {
            exit(1);
        }
        A->datos = nuevo;
        A->capacidad *= 2;
    }
    A->datos[A->tamano] = x;
    A->tamano++;
}

int main(void) {
    Arreglo *A = crearArreglo();
    for (int i = 0; i < 10; i++) {
        int antes = A->capacidad;
        agregar(A, i * 3);
        if (A->capacidad != antes) {
            printf("Al agregar el dato %d: capacidad %d -> %d\n", i + 1, antes, A->capacidad);
        }
    }
    printf("tamano = %d, capacidad = %d, datos[7] = %d\n", A->tamano, A->capacidad, A->datos[7]);
    free(A->datos);
    free(A);
    return 0;
}
```

```output
Al agregar el dato 2: capacidad 1 -> 2
Al agregar el dato 3: capacidad 2 -> 4
Al agregar el dato 5: capacidad 4 -> 8
Al agregar el dato 9: capacidad 8 -> 16
tamano = 10, capacidad = 16, datos[7] = 21
```

## Por qué duplicar

Cada vez que el arreglo crece, `realloc` puede tener que copiar todos los datos a un lugar nuevo. Si creciera de a una casilla, se copiaría casi en cada `agregar`: 1 dato, después 2, después 3... Para llegar a un millón de datos serían unas 500 000 millones de copias.

Duplicando, las copias son 1, 2, 4, 8... y su suma siempre es menor que el doble de la cantidad final de datos: menos de dos millones de copias para un millón de datos. Repartido entre todos los `agregar`, cada uno cuesta en promedio unos pocos pasos. A esto se le llama **costo amortizado**: hay operaciones caras, pero son tan escasas que el promedio se mantiene bajo.

```pip
idea: Una operación cara no es un problema si ocurre pocas veces. Lo que importa es cuánto cuestan todas juntas.
```

## Insertar y eliminar en medio

Llegar a una casilla es directo, pero insertar en medio no: hay que correr un lugar hacia la derecha todos los datos que vienen después, empezando por el último para no pisar ninguno.

```text
insertar 7 en la posición 1:

antes:     [5] [9] [4] [ ]
correr:    [5] [9] [9] [4]      se copia de atrás hacia adelante
escribir:  [5] [7] [9] [4]
```

Eliminar es lo inverso: los datos que vienen después se corren un lugar hacia la izquierda.

```pip
idea: Al insertar se parte por el último, y al eliminar, por el que sigue al que sale. Al revés, un dato pisa a otro antes de que lo copies.
question: Un arreglo tiene 10 datos y eliminas el primero. ¿Cuántos se corren?
options:
  - "1"
  - "9"
  - "10"
answer: 1
explain: Todos los que venían después.
```

## Arreglo dinámico o lista enlazada

| Operación                              | Arreglo dinámico         | Lista enlazada            |
| -------------------------------------- | ------------------------ | ------------------------- |
| Llegar a la posición i                 | Directo                  | Recorre i nodos           |
| Agregar al final                       | Directo, en promedio     | Directo, con cola         |
| Agregar al comienzo                    | Corre todos los datos    | Directo                   |
| Insertar donde ya estás parado         | Corre los de atrás       | Cambia unos punteros      |
| Memoria extra                          | Casillas sin usar        | Uno o dos punteros por nodo |

Ninguna gana en todo. Elegir una estructura es elegir qué operaciones quieres que sean baratas.

```quiz
question: "Un arreglo dinámico que se duplica tiene tamano = 8 y capacidad = 8. ¿Qué pasa al agregar un dato?"
options:
  - "La capacidad pasa a 9 y se copian 8 datos"
  - "La capacidad pasa a 16 y se copian 8 datos"
  - "No cabe"
answer: 1
explain: "Está lleno, así que se duplica la capacidad. Al crecer se copian los 8 datos que había, y el nuevo queda en la casilla 8."
```

```quiz
question: ¿Qué operación es más barata en una lista enlazada que en un arreglo dinámico?
options:
  - "Llegar a la posición 500"
  - "Agregar al comienzo"
  - "Agregar al final"
answer: 1
explain: "En la lista basta con un nodo nuevo que apunte a la cabeza. En el arreglo hay que correr todos los datos un lugar."
```
