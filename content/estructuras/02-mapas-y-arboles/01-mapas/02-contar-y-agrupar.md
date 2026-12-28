---
title: Contar y agrupar
minutes: 14
---

Hay dos usos de los mapas que aparecen una y otra vez: contar cuántas veces aparece cada cosa y agrupar los datos que comparten algo. Los dos siguen el mismo esquema, **buscar o crear**.

## Contar

Cada palabra se busca en el mapa. Si no está, entra con cuenta 1; si está, se suma 1 a su valor:

```c run
#include <stdio.h>
#include <stdlib.h>
#include "map.h"
#include "list.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int main(void) {
    char *texto[] = {"el", "perro", "y", "el", "gato", "y", "el", "raton"};
    Map *cuenta = map_create(hash_string, equal_string);
    List *orden = list_create();    /* las palabras en orden de aparición */

    for (int i = 0; i < 8; i++) {
        MapPair *par = map_search(cuenta, texto[i]);
        if (par == NULL) {
            map_insert(cuenta, texto[i], nuevoEntero(1));
            list_pushBack(orden, texto[i]);
        } else {
            int *veces = par->value;
            (*veces)++;
        }
    }

    for (char *p = list_first(orden); p != NULL; p = list_next(orden)) {
        MapPair *par = map_search(cuenta, p);
        printf("%s: %d\n", p, *(int *) par->value);
    }

    for (MapPair *par = map_first(cuenta); par != NULL; par = map_next(cuenta)) {
        free(par->value);
    }
    map_destroy(cuenta);
    list_destroy(orden);
    return 0;
}
```

```output
el: 3
perro: 1
y: 2
gato: 1
raton: 1
```

El mapa cuenta y la lista recuerda el orden en que apareció cada palabra, porque el recorrido del mapa no sigue ningún orden útil. Las dos estructuras guardan los mismos punteros, así que la memoria se libera una sola vez.

```pip
idea: Si una estructura no hace todo lo que necesitas, usa dos. Cada una se encarga de lo que hace bien.
question: Solo quieres saber cuántas palabras distintas hay. ¿Necesitas la lista?
options:
  - Sí, para contarlas
  - No, basta con el tamaño del mapa
answer: 1
explain: La lista solo hace falta si después las muestras en orden.
```

Cada búsqueda y cada inserción toman tiempo constante en promedio, así que contar `n` palabras cuesta O(n). Con una lista de pares (palabra, cuenta), cada búsqueda recorrería la lista y el total sería O(n²).

```quiz
question: Cuentas las palabras de un texto de n palabras con una lista de pares (palabra, cuenta) en vez de un mapa. ¿Cuánto cuesta en el peor caso?
options:
  - O(n)
  - O(n log n)
  - O(n²)
  - O(1)
answer: 2
explain: Cada palabra se busca recorriendo la lista, que puede llegar a tener n pares. Son n búsquedas de hasta n pasos. Con el mapa, cada búsqueda toma tiempo constante en promedio y el total es O(n).
```

## Agrupar

Para agrupar, el valor de cada clave es una lista. Por ejemplo, los alumnos de cada curso:

```c run
#include <stdio.h>
#include "map.h"
#include "list.h"

int main(void) {
    char *inscripciones[6][2] = {
        {"ana", "calculo"}, {"benja", "fisica"}, {"cata", "calculo"},
        {"dani", "quimica"}, {"eli", "fisica"}, {"fer", "calculo"},
    };
    Map *cursos = map_create(hash_string, equal_string);
    List *orden = list_create();

    for (int i = 0; i < 6; i++) {
        char *alumno = inscripciones[i][0];
        char *curso = inscripciones[i][1];
        MapPair *par = map_search(cursos, curso);
        List *alumnos;
        if (par == NULL) {
            alumnos = list_create();
            map_insert(cursos, curso, alumnos);
            list_pushBack(orden, curso);
        } else {
            alumnos = par->value;
        }
        list_pushBack(alumnos, alumno);
    }

    for (char *curso = list_first(orden); curso != NULL; curso = list_next(orden)) {
        List *alumnos = map_search(cursos, curso)->value;
        printf("%s (%d):", curso, list_size(alumnos));
        for (char *a = list_first(alumnos); a != NULL; a = list_next(alumnos)) {
            printf(" %s", a);
        }
        printf("\n");
    }

    for (MapPair *par = map_first(cursos); par != NULL; par = map_next(cursos)) {
        list_destroy(par->value);
    }
    map_destroy(cursos);
    list_destroy(orden);
    return 0;
}
```

```output
calculo (3): ana cata fer
fisica (2): benja eli
quimica (1): dani
```

El esquema es el mismo de antes: si el curso no está, se crea su lista vacía y se inserta; si está, se toma la lista que ya tiene. Después, el alumno se agrega a esa lista en los dos casos.

```pip
idea: El valor de un mapa puede ser un número, una lista o un struct. Elige lo que necesitas saber de cada clave.
question: De cada alumno quieres su promedio, y las notas llegan de a una. ¿Qué guardas?
options:
  - Solo el promedio hasta ahora
  - Solo la última nota
  - La suma y cuántas notas lleva
answer: 2
explain: Con esas dos cosas, el promedio se calcula al final. Solo con el promedio no sabrías cuánto pesa la nota nueva.
```

```quiz
question: En el ejemplo de los cursos, ¿para qué sirve la lista orden?
options:
  - Porque un mapa no puede guardar listas como valores.
  - Porque el recorrido del mapa no sigue el orden en que llegaron los cursos.
  - Para liberar la memoria de los alumnos.
  - Porque map_search es más lento que recorrer una lista.
answer: 1
explain: El mapa encuentra rápido la lista de un curso, pero su recorrido no respeta el orden de llegada. La lista orden guarda los cursos en el orden en que aparecieron, para mostrarlos así.
```

## Quién libera qué

Al final hay que liberar lo que reservaste, y solo una vez:

- Si copiaste las claves con `malloc`, se liberan recorriendo el mapa.
- Si los valores son enteros reservados, también.
- Si los valores son listas, cada una se destruye con `list_destroy`, después de liberar sus datos si eran tuyos.
- Una lista como `orden`, que guarda los mismos punteros que el mapa, se destruye sin liberar sus datos: ya se liberaron por el mapa.
