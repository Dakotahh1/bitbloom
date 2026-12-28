---
title: Direcciones y punteros
minutes: 14
---

Cada variable vive en algún lugar de la memoria, y ese lugar tiene una **dirección**, como el número de una casa en una calle. El operador `&` entrega esa dirección. Ya lo usaste en `scanf("%d", &edad)`: le estabas diciendo a `scanf` en qué casa dejar el dato.

Un **puntero** es una variable que guarda una dirección. Se declara con un asterisco:

```c run
#include <stdio.h>

int main(void) {
    int edad = 20;
    int *p = &edad;

    printf("edad vale %d\n", edad);
    printf("p apunta a una variable que vale %d\n", *p);

    *p = 21;
    printf("Ahora edad vale %d\n", edad);
    return 0;
}
```

## Los dos operadores

| Operador | Se lee | Qué hace |
| --- | --- | --- |
| `&x` | "dirección de x" | entrega dónde está guardada `x` |
| `*p` | "lo apuntado por p" | accede a la variable cuya dirección guarda `p` |

En el ejemplo, `p` guarda la dirección de `edad`. Por eso `*p` y `edad` son la misma variable vista de dos formas, y cambiar `*p` cambia `edad`.

```pip
idea: "`*p` y la variable a la que apunta son la misma casilla de memoria: si cambias una, cambia la otra."
question: int a = 3; int *p = &a; a = 8; ¿Cuánto vale *p?
options:
  - "3"
  - "8"
  - La dirección de a
answer: 1
explain: "p no guarda el 3: guarda dónde está a. Al mirar en ese lugar se encuentra el valor que tiene ahora."
```

> [!NOTE]
> El asterisco tiene dos usos que conviene no confundir. En una declaración (`int *p`) indica que `p` es un puntero. En una expresión (`*p = 21`) significa "ir a la variable apuntada".

## El tipo importa

Un `int *` apunta a un `int`, un `float *` apunta a un `float`, y así. El tipo le dice al compilador cuántos bytes leer y cómo interpretarlos cuando usas `*p`.

## Punteros sin inicializar y NULL

Un puntero declarado sin valor apunta a cualquier parte. Usarlo así es uno de los errores más peligrosos en C. Si todavía no tienes a dónde apuntar, inicialízalo en `NULL`, que significa "no apunta a nada":

```pip
idea: Al declarar un puntero dale una dirección o `NULL`, y revisa que no sea `NULL` antes de usar `*p`.
```

```c
int *p = NULL;
if (p != NULL) {
    printf("%d\n", *p);
}
```

En Bitbloom, si intentas usar un puntero `NULL` con `*`, el programa se detiene y te avisa con un error en tiempo de ejecución en vez de seguir con datos basura.

```quiz
question: Si int x = 5; int *p = &x; *p = *p + 1; ¿cuánto vale x?
options:
  - "5"
  - "6"
  - "La dirección de x más 1"
answer: 1
explain: "*p es la misma variable x. Sumarle 1 a *p deja x en 6."
```
