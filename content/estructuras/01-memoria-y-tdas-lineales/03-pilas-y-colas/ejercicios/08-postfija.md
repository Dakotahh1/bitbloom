---
title: Calculadora postfija
difficulty: dificil
minutes: 25
tags:
  - stack.h
  - cadenas
summary: Evalúa expresiones escritas en notación postfija con una pila de números.
hints:
  - Un número se apila. Un operador saca dos números, los opera y apila el resultado. El primero que sale es el operando de la derecha.
  - text: Es un error que falten números para un operador, que se divida por cero o que al final no quede exactamente un número en la pila.
    after: 2
  - text: Cada número apilado es un int pedido con nuevoEntero. Libera los operandos después de usarlos, y vacía la pila si hubo un error.
    after: 3
tests:
  - in: |-
      3 4 + 2 *
      10 2 8 * + 3 -
      2 +
      8 0 /
    out: |
      14
      23
      ERROR
      ERROR
  - in: '7'
    out: |
      7
  - in: |-
      1 2 3
      -3 4 *
      9 2 /
      2 3 4 * 5 - +
      5 1 -
      100 7 - 3 * 2 /
    hidden: true
    out: |
      ERROR
      -12
      4
      9
      4
      139
---

En notación **postfija** el operador va después de sus dos operandos: `3 4 +` es `3 + 4`, y `3 4 + 2 *` es `(3 + 4) * 2`. No necesita paréntesis, y se evalúa con una pila:

- Un número se apila.
- Un operador saca dos números, los opera y apila el resultado.
- Al final, el único número que queda es el resultado.

Lee expresiones, una por línea, hasta que se acabe la entrada. Los números son enteros, pueden ser negativos y están separados por espacios de los operadores `+`, `-`, `*` y `/`. La división es entera. Muestra el resultado de cada expresión, o `ERROR` si faltan números, si sobran o si hay una división por cero.

Con la entrada:

```
3 4 + 2 *
10 2 8 * + 3 -
2 +
8 0 /
```

La salida es:

```output
14
23
ERROR
ERROR
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "stack.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int esOperador(const char *token) {
    return strlen(token) == 1 && strchr("+-*/", token[0]) != NULL;
}

/* Deja el resultado en *resultado y devuelve 1, o devuelve 0 si hay un error. */
int evaluar(char *expr, int *resultado) {
    char *token = strtok(expr, " ");
    while (token != NULL) {
        token = strtok(NULL, " ");
    }
    return 0;
}

int main(void) {
    char linea[201];
    while (fgets(linea, sizeof linea, stdin) != NULL) {
        linea[strcspn(linea, "\r\n")] = '\0';
        int resultado;
        if (evaluar(linea, &resultado)) {
            printf("%d\n", resultado);
        } else {
            printf("ERROR\n");
        }
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "stack.h"

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int esOperador(const char *token) {
    return strlen(token) == 1 && strchr("+-*/", token[0]) != NULL;
}

void vaciar(Stack *S) {
    int *x;
    while ((x = stack_pop(S)) != NULL) {
        free(x);
    }
}

/* Deja el resultado en *resultado y devuelve 1, o devuelve 0 si hay un error. */
int evaluar(char *expr, int *resultado) {
    Stack *S = stack_create();
    int ok = 1;
    char *token = strtok(expr, " ");
    while (token != NULL && ok) {
        if (!esOperador(token)) {
            stack_push(S, nuevoEntero(atoi(token)));
        } else if (stack_size(S) < 2) {
            ok = 0;
        } else {
            int *der = stack_pop(S);
            int *izq = stack_pop(S);
            char op = token[0];
            if (op == '/' && *der == 0) {
                ok = 0;
            } else {
                int r;
                if (op == '+') {
                    r = *izq + *der;
                } else if (op == '-') {
                    r = *izq - *der;
                } else if (op == '*') {
                    r = *izq * *der;
                } else {
                    r = *izq / *der;
                }
                stack_push(S, nuevoEntero(r));
            }
            free(der);
            free(izq);
        }
        token = strtok(NULL, " ");
    }
    if (ok && stack_size(S) == 1) {
        int *x = stack_pop(S);
        *resultado = *x;
        free(x);
    } else {
        ok = 0;
    }
    vaciar(S);
    stack_destroy(S);
    return ok;
}

int main(void) {
    char linea[201];
    while (fgets(linea, sizeof linea, stdin) != NULL) {
        linea[strcspn(linea, "\r\n")] = '\0';
        int resultado;
        if (evaluar(linea, &resultado)) {
            printf("%d\n", resultado);
        } else {
            printf("ERROR\n");
        }
    }
    return 0;
}
```

<!-- explicacion -->
El orden de los operandos importa en la resta y la división. En `5 1 -` se apila el 5 y después el 1, así que el primero que sale es el 1, el de la derecha: el resultado es `5 - 1 = 4` y no `1 - 5`.

La pila nunca guarda operadores, solo números a la espera de su operador. Por eso al final debe quedar exactamente uno: si quedan más, como en `1 2 3`, faltaron operadores; si no queda ninguno, la línea no tenía números.

`esOperador` revisa que el token tenga un solo carácter, y así `-3` se lee como número y `-` como resta.

<!-- pasos -->
1. Recorre la expresión por partes. Si es un número, apílalo.
2. Si es un operador, saca dos números. Si no alcanzan, hay un error.
3. Opera en el orden correcto y apila el resultado.
4. Antes de dividir, revisa que no sea entre cero.
5. Al terminar tiene que quedar un solo número.

<!-- ojo -->
Si al final quedan dos números también es un error: a uno nadie lo usó.

<!-- pregunta -->
```quiz
question: En «10 4 -», ¿cuál de los dos números sale primero de la pila?
options:
  - El 10
  - El 4
answer: 1
explain: Entró último. Por eso, el primero que sale es el que va a la derecha del operador.
```
