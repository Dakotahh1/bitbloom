---
title: Arreglos ordenados
minutes: 14
---

Para saber si un dato está en un arreglo desordenado hay que mirarlo entero. Si el arreglo está **ordenado**, basta con mucho menos: es lo que haces al buscar una palabra en un diccionario de papel, abriéndolo por la mitad y descartando la parte que no sirve.

## Búsqueda binaria

Se mira la casilla del medio. Si tiene el dato buscado, listo. Si tiene uno mayor, el dato solo puede estar en la mitad izquierda; si tiene uno menor, en la derecha. Cada comparación descarta la mitad de lo que quedaba.

```c run
#include <stdio.h>

/* Devuelve la posición de x en a, o -1 si no está. a está ordenado. */
int buscar(int *a, int n, int x) {
    int izq = 0, der = n - 1;
    while (izq <= der) {
        int medio = izq + (der - izq) / 2;
        if (a[medio] == x) {
            return medio;
        } else if (a[medio] < x) {
            izq = medio + 1;
        } else {
            der = medio - 1;
        }
    }
    return -1;
}

int main(void) {
    int a[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int n = 10;
    printf("23 está en la posición %d\n", buscar(a, n, 23));
    printf("7 está en la posición %d\n", buscar(a, n, 7));
    return 0;
}
```

```output
23 está en la posición 5
7 está en la posición -1
```

El medio se calcula como `izq + (der - izq) / 2` y no como `(izq + der) / 2` porque, con arreglos enormes, la suma `izq + der` podría pasarse del máximo de un `int`.

```pip
idea: La búsqueda binaria solo sirve si el arreglo está ordenado. Si no lo está, puede descartar justo la mitad donde estaba el dato.
question: Con 1000 datos hace a lo más 10 comparaciones. ¿Cuántas más necesita con 2000?
options:
  - "1"
  - "10"
  - "1000"
answer: 0
explain: La primera descarta la mitad, y deja 1000.
```

¿Cuántas comparaciones hace? Con 10 datos, a lo más 4. Con un millón, unas 20, porque hay que dividir un millón por 2 unas 20 veces para llegar a 1. Ese número es el logaritmo en base 2 de la cantidad de datos, y vas a verlo seguido en el tema de complejidad.

## Dónde iría un dato

Una variante muy útil no busca el dato, sino **la primera posición con un valor mayor o igual**. Si el dato está, es su posición; si no está, es donde habría que insertarlo para mantener el orden.

```c
int posicion(int *a, int n, int x) {
    int izq = 0, der = n;          /* la respuesta está entre izq y der */
    while (izq < der) {
        int medio = izq + (der - izq) / 2;
        if (a[medio] < x) {
            izq = medio + 1;
        } else {
            der = medio;
        }
    }
    return izq;
}
```

En `{2, 5, 8, 12}`, `posicion` da 2 para el 8 y también 2 para el 6, que iría entre el 5 y el 8. Para un dato mayor que todos da `n`, el final.

```pip
idea: "Esa posición responde dos preguntas a la vez: dónde iría el dato y cuántos son menores que él."
```

## Ordenado o desordenado

| Operación         | Arreglo desordenado      | Arreglo ordenado                  |
| ----------------- | ------------------------ | --------------------------------- |
| Buscar un dato    | Mira todos los datos     | Unas pocas comparaciones          |
| Agregar un dato   | Directo, al final        | Busca su lugar y corre los mayores |
| Ver el menor      | Mira todos los datos     | Directo, en la casilla 0          |

Mantener el orden encarece las inserciones y abarata las búsquedas. Conviene cuando se busca mucho más de lo que se agrega.

```quiz
question: ¿Cuántas comparaciones hace como máximo la búsqueda binaria en un arreglo ordenado de un millón de datos?
options:
  - "Unas 20"
  - "Unas 1000"
  - "Unas 500 000"
answer: 0
explain: "Cada comparación descarta la mitad. Después de 20 mitades, de un millón queda un dato."
```

```quiz
question: "posicion busca el 10 en {3, 6, 9, 12, 15}. ¿Qué devuelve?"
options:
  - "-1, porque no está"
  - "3, la posición del 12"
  - "2, la posición del 9"
answer: 1
explain: "Devuelve la primera posición con un valor mayor o igual a 10, que es la del 12. Ahí habría que insertar el 10."
```
