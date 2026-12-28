---
title: Paréntesis balanceados
difficulty: media
minutes: 15
tags:
  - stack.h
  - cadenas
summary: Revisa con una pila que cada paréntesis, corchete y llave se cierre en el orden correcto.
hints:
  - Recorre la expresión. Cada símbolo que abre se apila; los demás caracteres que no son símbolos se ignoran.
  - text: Cada símbolo que cierra tiene que coincidir con el tope. Si la pila está vacía o el tope es otro símbolo, la expresión está mal.
    after: 2
  - text: Al terminar el recorrido, la pila tiene que quedar vacía. Si no, quedó algo sin cerrar.
    after: 3
tests:
  - in: |-
      (a[i] + b) * c
      {[()]}
      (]
      ((x)
      )(
    out: |
      SI
      SI
      NO
      NO
      NO
  - in: f(x[0], {y})
    out: |
      SI
  - in: |-
      [(])
      }}
      a + b
      ((((((((((
      {[(<>)]}[]
    hidden: true
    out: |
      NO
      NO
      SI
      NO
      SI
---

Lee expresiones, una por línea, hasta que se acabe la entrada. Para cada una muestra `SI` si sus paréntesis `()`, corchetes `[]` y llaves `{}` están balanceados, y `NO` si no. Los demás caracteres no importan.

Una expresión está balanceada si cada símbolo que abre se cierra con el del mismo tipo y en el orden correcto: `([])` sí, `([)]` no.

Con la entrada:

```
(a[i] + b) * c
{[()]}
(]
((x)
)(
```

La salida es:

```output
SI
SI
NO
NO
NO
```

Para apilar un símbolo, apila su dirección dentro de la expresión: la línea existe mientras la revisas.

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>
#include "stack.h"

int balanceada(char *expr) {
    return 0;
}

int main(void) {
    char linea[201];
    while (fgets(linea, sizeof linea, stdin) != NULL) {
        linea[strcspn(linea, "\r\n")] = '\0';
        printf("%s\n", balanceada(linea) ? "SI" : "NO");
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>
#include "stack.h"

int abre(char c) {
    return c == '(' || c == '[' || c == '{';
}

int cierra(char c) {
    return c == ')' || c == ']' || c == '}';
}

int pareja(char a, char c) {
    return (a == '(' && c == ')') || (a == '[' && c == ']') || (a == '{' && c == '}');
}

int balanceada(char *expr) {
    Stack *S = stack_create();
    int ok = 1;
    for (int i = 0; expr[i] != '\0' && ok; i++) {
        if (abre(expr[i])) {
            stack_push(S, &expr[i]);
        } else if (cierra(expr[i])) {
            char *tope = stack_pop(S);
            if (tope == NULL || !pareja(*tope, expr[i])) {
                ok = 0;
            }
        }
    }
    if (stack_size(S) > 0) {
        ok = 0;
    }
    stack_destroy(S);
    return ok;
}

int main(void) {
    char linea[201];
    while (fgets(linea, sizeof linea, stdin) != NULL) {
        linea[strcspn(linea, "\r\n")] = '\0';
        printf("%s\n", balanceada(linea) ? "SI" : "NO");
    }
    return 0;
}
```

<!-- explicacion -->
La pila guarda los símbolos que siguen abiertos, con el más reciente arriba. Un símbolo que cierra siempre corresponde al último que se abrió, y eso es justo el tope.

Hay tres formas de fallar: cerrar con la pila vacía, como en `)(`; cerrar con el tipo equivocado, como en `(]`; y terminar con símbolos abiertos, como en `((x)`. `stack_pop` devuelve `NULL` con la pila vacía, así que el primer caso se detecta sin preguntar antes por el tamaño.

<!-- pasos -->
1. Recorre la expresión letra por letra, y salta lo que no sea uno de los seis símbolos.
2. Si abre, apílalo.
3. Si cierra, saca el tope: tiene que haber uno, y ser del mismo tipo.
4. Al terminar, la pila tiene que haber quedado vacía.

<!-- ojo -->
Hay tres formas de fallar: cierra sin nada abierto, cierra con otro tipo o queda algo abierto.

<!-- pregunta -->
```quiz
question: Ya leíste «{[(» y llega un «]». ¿Qué pasa?
options:
  - Se cierra el corchete y se sigue
  - La respuesta es NO
  - Hay que esperar al final para saber
answer: 1
explain: Lo último que se abrió fue el paréntesis, y es lo primero que tenía que cerrarse.
```
