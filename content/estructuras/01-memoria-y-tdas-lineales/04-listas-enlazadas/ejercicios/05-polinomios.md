---
title: Sumar polinomios
difficulty: media
minutes: 20
tags:
  - listas enlazadas
  - mezcla
summary: Suma dos polinomios guardados como listas de términos ordenadas por exponente.
hints:
  - Avanza por las dos listas a la vez, como al mezclar dos listas ordenadas. Toma el término de mayor exponente; si los exponentes son iguales, suma los coeficientes y avanza en las dos.
  - text: Si una lista se acaba, sigue copiando los términos de la otra.
    after: 2
  - text: Agrega cada término nuevo al final del resultado, con un puntero a su último nodo. Si un coeficiente da 0, no lo agregues.
    after: 3
tests:
  - in: |-
      4
      3 4
      2 2
      -5 1
      1 0
      3
      -2 2
      5 1
      4 0
    out: |
      A = 3x^4 + 2x^2 - 5x + 1
      B = -2x^2 + 5x + 4
      A + B = 3x^4 + 5
  - in: |-
      1
      1 2
      1
      -1 2
    out: |
      A = 1x^2
      B = -1x^2
      A + B = 0
  - in: |-
      0
      2
      7 3
      -1 0
    hidden: true
    out: |
      A = 0
      B = 7x^3 - 1
      A + B = 7x^3 - 1
  - in: |-
      3
      2 5
      1 3
      1 1
      3
      4 4
      -1 3
      6 0
    hidden: true
    out: |
      A = 2x^5 + 1x^3 + 1x
      B = 4x^4 - 1x^3 + 6
      A + B = 2x^5 + 4x^4 + 1x + 6
---

Un polinomio como `3x^4 + 2x^2 - 5x + 1` se puede guardar como una lista de términos, cada uno con su coeficiente y su exponente, ordenados de mayor a menor exponente y sin coeficientes 0.

Completa `sumar`, que devuelve una lista **nueva** con la suma de `a` y `b`, en el mismo formato. No modifiques las listas originales.

`main` lee los dos polinomios, cada uno como la cantidad de términos y después los pares `coeficiente exponente`, y muestra los dos y su suma. Con la entrada:

```
4
3 4
2 2
-5 1
1 0
3
-2 2
5 1
4 0
```

La salida es:

```output
A = 3x^4 + 2x^2 - 5x + 1
B = -2x^2 + 5x + 4
A + B = 3x^4 + 5
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Termino {
    int coef;
    int exp;
    struct Termino *sig;
} Termino;

Termino *crearTermino(int coef, int exp) {
    Termino *t = malloc(sizeof(Termino));
    t->coef = coef;
    t->exp = exp;
    t->sig = NULL;
    return t;
}

Termino *leerPolinomio(void) {
    int m;
    scanf("%d", &m);
    Termino *cabeza = NULL, *cola = NULL;
    for (int i = 0; i < m; i++) {
        int coef, exp;
        scanf("%d %d", &coef, &exp);
        Termino *t = crearTermino(coef, exp);
        if (cola == NULL) {
            cabeza = t;
        } else {
            cola->sig = t;
        }
        cola = t;
    }
    return cabeza;
}

Termino *sumar(Termino *a, Termino *b) {
    return NULL;
}

void mostrar(const char *nombre, Termino *p) {
    printf("%s = ", nombre);
    if (p == NULL) {
        printf("0\n");
        return;
    }
    for (Termino *t = p; t != NULL; t = t->sig) {
        int c = t->coef;
        if (t != p) {
            printf(c < 0 ? " - " : " + ");
        } else if (c < 0) {
            printf("-");
        }
        if (c < 0) {
            c = -c;
        }
        if (t->exp == 0) {
            printf("%d", c);
        } else if (t->exp == 1) {
            printf("%dx", c);
        } else {
            printf("%dx^%d", c, t->exp);
        }
    }
    printf("\n");
}

void liberar(Termino *p) {
    while (p != NULL) {
        Termino *sig = p->sig;
        free(p);
        p = sig;
    }
}

int main(void) {
    Termino *a = leerPolinomio();
    Termino *b = leerPolinomio();
    Termino *s = sumar(a, b);
    mostrar("A", a);
    mostrar("B", b);
    mostrar("A + B", s);
    liberar(a);
    liberar(b);
    liberar(s);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Termino {
    int coef;
    int exp;
    struct Termino *sig;
} Termino;

Termino *crearTermino(int coef, int exp) {
    Termino *t = malloc(sizeof(Termino));
    t->coef = coef;
    t->exp = exp;
    t->sig = NULL;
    return t;
}

Termino *leerPolinomio(void) {
    int m;
    scanf("%d", &m);
    Termino *cabeza = NULL, *cola = NULL;
    for (int i = 0; i < m; i++) {
        int coef, exp;
        scanf("%d %d", &coef, &exp);
        Termino *t = crearTermino(coef, exp);
        if (cola == NULL) {
            cabeza = t;
        } else {
            cola->sig = t;
        }
        cola = t;
    }
    return cabeza;
}

Termino *sumar(Termino *a, Termino *b) {
    Termino *cabeza = NULL, *cola = NULL;
    while (a != NULL || b != NULL) {
        int coef, exp;
        if (b == NULL || (a != NULL && a->exp > b->exp)) {
            coef = a->coef;
            exp = a->exp;
            a = a->sig;
        } else if (a == NULL || b->exp > a->exp) {
            coef = b->coef;
            exp = b->exp;
            b = b->sig;
        } else {
            coef = a->coef + b->coef;
            exp = a->exp;
            a = a->sig;
            b = b->sig;
        }
        if (coef != 0) {
            Termino *t = crearTermino(coef, exp);
            if (cola == NULL) {
                cabeza = t;
            } else {
                cola->sig = t;
            }
            cola = t;
        }
    }
    return cabeza;
}

void mostrar(const char *nombre, Termino *p) {
    printf("%s = ", nombre);
    if (p == NULL) {
        printf("0\n");
        return;
    }
    for (Termino *t = p; t != NULL; t = t->sig) {
        int c = t->coef;
        if (t != p) {
            printf(c < 0 ? " - " : " + ");
        } else if (c < 0) {
            printf("-");
        }
        if (c < 0) {
            c = -c;
        }
        if (t->exp == 0) {
            printf("%d", c);
        } else if (t->exp == 1) {
            printf("%dx", c);
        } else {
            printf("%dx^%d", c, t->exp);
        }
    }
    printf("\n");
}

void liberar(Termino *p) {
    while (p != NULL) {
        Termino *sig = p->sig;
        free(p);
        p = sig;
    }
}

int main(void) {
    Termino *a = leerPolinomio();
    Termino *b = leerPolinomio();
    Termino *s = sumar(a, b);
    mostrar("A", a);
    mostrar("B", b);
    mostrar("A + B", s);
    liberar(a);
    liberar(b);
    liberar(s);
    return 0;
}
```

<!-- explicacion -->
Es la misma mezcla que hiciste con dos listas ordenadas en el tema del TDA Lista, ahora con nodos propios. Como los dos polinomios están ordenados por exponente, el término de mayor exponente que falta siempre está al comienzo de `a` o de `b`, y los términos con el mismo exponente se encuentran al mismo tiempo.

El resultado se arma con `cabeza` y `cola` locales para agregar al final sin recorrer. Al saltarse los coeficientes 0, `x^2 - x^2` da una lista vacía, que `mostrar` escribe como `0`.

<!-- pasos -->
1. Recorre las dos listas al mismo tiempo, mirando el primer término que queda en cada una.
2. Si un exponente es mayor, copia ese término y avanza solo en su lista.
3. Si son iguales, suma los coeficientes y avanza en las dos.
4. Si una se acabó, sigue copiando de la otra.
5. Agrega cada término al final de la lista nueva.

<!-- ojo -->
Los términos vienen de mayor a menor exponente, y la suma tiene que quedar igual.

<!-- pregunta -->
```quiz
question: Uno tiene el término 2x^2 y el otro, -2x^2. ¿Qué pasa con ese exponente en la suma?
options:
  - Queda con coeficiente 0
  - No aparece
  - Aparecen los dos términos
answer: 1
explain: Un polinomio en este formato no tiene términos con coeficiente 0.
```
