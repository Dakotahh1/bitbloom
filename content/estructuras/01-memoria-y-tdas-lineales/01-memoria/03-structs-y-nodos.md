---
title: Structs en el heap y nodos
minutes: 16
---

Las estructuras de datos se arman con structs pedidos al heap y unidos con punteros. Antes de construir una lista, veamos las dos piezas por separado.

## Un struct en el heap

`malloc(sizeof(Alumno))` reserva espacio para un struct completo. Con un puntero a struct, los campos se leen con `->`, que es lo mismo que escribir `(*a).campo`:

```c
typedef struct {
    char *nombre;
    double nota;
} Alumno;

Alumno *a = malloc(sizeof(Alumno));
a->nota = 6.1;
```

Pero `nombre` es solo un puntero: el struct no trae espacio para el texto. Hay que pedirlo aparte, con un byte más para el `'\0'` del final:

```c run
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *nombre;
    double nota;
} Alumno;

Alumno *crearAlumno(const char *nombre, double nota) {
    Alumno *a = malloc(sizeof(Alumno));
    a->nombre = malloc(strlen(nombre) + 1);
    strcpy(a->nombre, nombre);
    a->nota = nota;
    return a;
}

void liberarAlumno(Alumno *a) {
    free(a->nombre);    /* primero lo que el struct tiene adentro */
    free(a);            /* después el struct */
}

int main(void) {
    Alumno *a = crearAlumno("Valentina", 6.4);
    printf("%s tiene un %.1f\n", a->nombre, a->nota);
    liberarAlumno(a);
    return 0;
}
```

```output
Valentina tiene un 6.4
```

> [!WARNING]
> Si liberas el struct antes que su nombre, ya no puedes leer `a->nombre` para liberarlo: la memoria del texto queda perdida.

## Copiar un struct no copia lo que apunta

Al asignar un struct a otro, C copia campo por campo. Un campo puntero se copia como dirección, no como texto:

```text
Alumno b = *a;

  a ---> [ nombre: o----+   nota: 6.4 ]
                        |
                        v
                    "Valentina"
                        ^
  b:     [ nombre: o----+   nota: 6.4 ]
```

Los dos structs comparten el mismo texto. Si cambias una letra a través de `b`, también cambia en `a`, y si liberas el nombre de uno, el otro queda con un puntero colgante. Esto se llama **copia superficial**. Para una copia independiente hay que pedir memoria nueva y copiar el texto con `strcpy`, como hace `crearAlumno`.

## Nodos que apuntan a nodos

Un nodo es un struct que guarda un dato y la dirección del siguiente nodo:

```c
typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;
```

Dentro del struct todavía no existe el nombre `Nodo` del `typedef`, por eso el campo se declara como `struct Nodo *`. Con tres nodos enlazados se forma una cadena:

```text
cabeza
  |
  v
+---+---+    +---+---+    +---+------+
| 3 | o----> | 8 | o----> | 5 | NULL |
+---+---+    +---+---+    +---+------+
```

El último nodo apunta a `NULL`: así se sabe dónde termina. Para recorrer la cadena se avanza de nodo en nodo hasta llegar a `NULL`:

```c run
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

Nodo *crearNodo(int dato) {
    Nodo *n = malloc(sizeof(Nodo));
    n->dato = dato;
    n->sig = NULL;
    return n;
}

int main(void) {
    Nodo *cabeza = crearNodo(3);
    cabeza->sig = crearNodo(8);
    cabeza->sig->sig = crearNodo(5);

    for (Nodo *p = cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\n");

    Nodo *p = cabeza;
    while (p != NULL) {
        Nodo *siguiente = p->sig;   /* se guarda antes de liberar */
        free(p);
        p = siguiente;
    }
    return 0;
}
```

```output
3 -> 8 -> 5 -> NULL
```

Fíjate en el ciclo que libera: guarda `p->sig` antes del `free`. Escribir `free(p); p = p->sig;` lee un campo de un nodo que ya se devolvió.

```pip
idea: A una cadena se llega solo por su cabeza. Si la pierdes, pierdes todos los nodos, aunque sigan en la memoria.
question: ¿Qué pasa si recorres la cadena moviendo la propia cabeza?
options:
  - Nada, es lo mismo
  - Al terminar ya no sabes dónde empieza
  - Los nodos se liberan solos
answer: 1
explain: Por eso se recorre con otra variable, que parte apuntando al mismo lugar.
```

## Insertar al comienzo

Agregar un nodo al principio no requiere recorrer nada: el nodo nuevo apunta a la cabeza actual y pasa a ser la nueva cabeza.

```c
Nodo *insertarAlInicio(Nodo *cabeza, int dato) {
    Nodo *n = crearNodo(dato);
    n->sig = cabeza;
    return n;           /* la nueva cabeza */
}
```

Quien llama guarda el resultado: `cabeza = insertarAlInicio(cabeza, 4);`. Funciona igual cuando la cadena está vacía, porque entonces `cabeza` vale `NULL` y el nodo nuevo queda apuntando a `NULL`.

A diferencia de un arreglo, aquí insertar al comienzo cuesta lo mismo con 3 nodos que con un millón. Esa diferencia de costos es el corazón del ramo.

```pip
idea: Dibuja las cajas y las flechas antes de escribir. Casi todos los errores con punteros se notan en el dibujo.
```

```quiz
question: "¿Qué tiene de malo este ciclo? while (p != NULL) { free(p); p = p->sig; }"
options:
  - "Nada, libera todos los nodos"
  - "Lee p->sig de un nodo que ya se liberó"
  - "Se salta el último nodo"
answer: 1
explain: "Después de free(p), el nodo ya no te pertenece. Hay que guardar p->sig en otra variable antes de liberar."
```

```quiz
question: "Un struct tiene un campo char *nombre. ¿Qué copia la asignación b = a?"
options:
  - "El texto completo del nombre"
  - "Solo la dirección del texto: los dos structs comparten el mismo nombre"
  - "Nada, en C no se pueden asignar structs"
answer: 1
explain: "La asignación copia campo por campo. Un campo puntero se copia como dirección, así que los dos structs apuntan al mismo texto."
```
