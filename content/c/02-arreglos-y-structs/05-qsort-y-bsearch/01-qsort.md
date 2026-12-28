---
title: Ordenar con qsort
minutes: 14
---

Escribir burbuja o selección es un buen ejercicio, pero en un programa real se usa lo que ya trae el lenguaje. C incluye en `stdlib.h` la función `qsort`, que ordena cualquier arreglo y, con muchos datos, es mucho más rápida que los métodos que viste.

```c run
#include <stdio.h>
#include <stdlib.h>

int compararEnteros(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    if (x < y) return -1;
    if (x > y) return 1;
    return 0;
}

int main(void) {
    int v[8] = {42, 7, 19, 3, 88, 25, 7, 61};
    qsort(v, 8, sizeof(int), compararEnteros);
    for (int i = 0; i < 8; i++) {
        printf("%d ", v[i]);
    }
    printf("\n");
    return 0;
}
```

## Los cuatro argumentos

```c
qsort(arreglo, cantidad, tamañoDeCadaElemento, funcionComparar);
```

1. El arreglo que se quiere ordenar.
2. Cuántos elementos tiene.
3. Cuántos bytes ocupa cada elemento. `sizeof(int)` lo calcula por ti.
4. Una función que sabe comparar dos elementos.

## La función de comparación

`qsort` sirve para cualquier tipo de dato, así que no sabe cómo comparar los tuyos. Tú le entregas una función que recibe dos elementos y responde con un número:

| Devuelve | Significa |
| --- | --- |
| negativo | el primero va antes |
| cero | da lo mismo el orden |
| positivo | el segundo va antes |

Los parámetros son de tipo `const void *`, un puntero "genérico" que puede apuntar a cualquier cosa. El `const` es una promesa: la función solo lee esos datos, no los cambia. Lo primero que haces dentro es convertirlo al tipo real: `*(const int *)a` significa "trata `a` como un puntero a `int` y lee el valor".

```pip
idea: "La función de comparación dice quién va antes: negativo si es el primero, positivo si es el segundo, cero si da lo mismo."
question: Quieres ordenar de mayor a menor. ¿Qué devuelve tu función si el primero es 9 y el segundo es 4?
options:
  - Un número negativo
  - Un número positivo
  - Cero
answer: 0
explain: Quieres el 9 antes que el 4, y negativo significa que el primero va antes.
```

> [!WARNING]
> Es tentador escribir `return x - y;`. Funciona con números chicos, pero si la resta se sale del rango de un `int` el signo queda mal y el orden falla. Las comparaciones explícitas son más seguras.

## Orden descendente

Basta con invertir las respuestas, o intercambiar `a` y `b` al comparar:

```c
int descendente(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    if (x > y) return -1;
    if (x < y) return 1;
    return 0;
}
```

## Ordenar structs

La función de comparación recibe punteros a los structs. Puedes ordenar por el campo que quieras y usar un segundo criterio en caso de empate:

```c run
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    char nombre[20];
    int edad;
} Persona;

int porEdad(const void *a, const void *b) {
    const Persona *p = a;
    const Persona *q = b;
    if (p->edad != q->edad) {
        return (p->edad < q->edad) ? -1 : 1;
    }
    return 0;
}

int main(void) {
    Persona grupo[4] = {{"Josefa", 23}, {"Benjamín", 19}, {"Antonia", 31}, {"Vicente", 22}};
    qsort(grupo, 4, sizeof(Persona), porEdad);
    for (int i = 0; i < 4; i++) {
        printf("%s %d\n", grupo[i].nombre, grupo[i].edad);
    }
    return 0;
}
```

```pip
idea: Para ordenar con dos criterios, compara por el primero y pasa al segundo solo si empatan.
```

La expresión `condición ? valor1 : valor2` es el **operador ternario**: vale `valor1` si la condición es verdadera y `valor2` si no. Es un `if` compacto que devuelve un valor.

```quiz
question: Si la función de comparación devuelve un número positivo, ¿qué entiende qsort?
options:
  - "Que el primer elemento debe ir antes"
  - "Que el segundo elemento debe ir antes"
  - "Que los elementos son iguales"
answer: 1
explain: "Un valor positivo indica que el primero es mayor según tu criterio, así que el segundo va antes."
```
