---
title: Funciones que modifican variables
minutes: 12
---

En la lección de funciones viste que los parámetros son copias: si la función los cambia, la variable original no se entera. Este intento de intercambiar dos valores no funciona:

```c run
#include <stdio.h>

void intercambiarMal(int a, int b) {
    int aux = a;
    a = b;
    b = aux;
}

int main(void) {
    int x = 1, y = 2;
    intercambiarMal(x, y);
    printf("x = %d, y = %d\n", x, y);
    return 0;
}
```

## Pasar la dirección

La solución es entregarle a la función las **direcciones** de las variables. Con un puntero, la función puede ir a esa dirección y cambiar el valor original. A esto se le llama **paso por referencia**:

```c run
#include <stdio.h>

void intercambiar(int *a, int *b) {
    int aux = *a;
    *a = *b;
    *b = aux;
}

int main(void) {
    int x = 1, y = 2;
    intercambiar(&x, &y);
    printf("x = %d, y = %d\n", x, y);
    return 0;
}
```

Fíjate en los tres cambios: los parámetros son `int *`, dentro de la función se usa `*a` y `*b`, y en la llamada se entrega `&x` y `&y`.

En rigor, C siempre entrega copias, y aquí copia las direcciones. La diferencia es que con la copia de una dirección se llega a la misma variable.

```pip
idea: Para que una función cambie una variable tuya, entrégale su dirección con `&` y, dentro, trabaja con `*`.
question: Dentro de intercambiar escribes a = b; en vez de *a = *b;. ¿Qué cambia afuera?
options:
  - Nada, solo cambian las copias de las direcciones
  - Se intercambian los valores
  - El programa no compila
answer: 0
explain: Los parámetros son copias de las direcciones. Para llegar a las variables hay que ir a lo apuntado, con el asterisco.
```

## Devolver más de un resultado

`return` entrega un solo valor. Cuando una función tiene que producir varios resultados, se le pasan punteros donde dejarlos. Por ejemplo, convertir minutos en horas y minutos:

```c run
#include <stdio.h>

void convertir(int totalMin, int *horas, int *minutos) {
    *horas = totalMin / 60;
    *minutos = totalMin % 60;
}

int main(void) {
    int h, m;
    convertir(135, &h, &m);
    printf("%d h %d min\n", h, m);
    return 0;
}
```

Así funciona `scanf` por dentro: recibe direcciones y escribe en ellas lo que lee.

> [!TIP]
> Si una función necesita cambiar una variable de quien la llama, recibe un puntero. Si solo necesita leerla, recibe una copia normal. Esa regla te va a evitar muchos errores.

```quiz
question: "¿Cómo se llama a la función void doble(int *n) para duplicar la variable int x?"
options:
  - "doble(x);"
  - "doble(&x);"
  - "doble(*x);"
answer: 1
explain: "La función espera un puntero, así que hay que entregarle la dirección de x con &x."
```
