---
title: Frases palíndromas
difficulty: facil
minutes: 12
tags:
  - stack.h
  - queue.h
summary: Compara una frase con su reverso usando una pila y una cola a la vez.
hints:
  - Recorre la frase y, por cada letra, guarda su dirección en la pila y en la cola. Usa isalpha para saltarte lo que no es letra.
  - text: Después saca de las dos a la vez. La cola entrega las letras en orden y la pila al revés; compáralas con tolower.
    after: 2
tests:
  - in: |-
      Anita lava la tina
      reconocer
      recursos
    out: |
      SI
      SI
      NO
  - in: |-
      Somos o no somos
      ab
    hidden: true
    out: |
      SI
      NO
  - in: |-
      Dabale arroz a la zorra el abad
      x
      La ruta nos aporto otro paso natural
    hidden: true
    out: |
      SI
      SI
      SI
---

Lee frases, una por línea, hasta que se acabe la entrada. Para cada una muestra `SI` si se lee igual de izquierda a derecha que de derecha a izquierda, sin contar espacios ni diferencias entre mayúsculas y minúsculas. Si no, muestra `NO`.

Resuélvelo con una pila y una cola: la cola devuelve las letras en el orden en que entraron y la pila al revés. Las frases no tienen tildes ni eñes.

Con la entrada:

```
Anita lava la tina
reconocer
recursos
```

La salida es:

```output
SI
SI
NO
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>
#include "stack.h"
#include "queue.h"

int palindroma(char *frase) {
    return 0;
}

int main(void) {
    char linea[201];
    while (fgets(linea, sizeof linea, stdin) != NULL) {
        linea[strcspn(linea, "\r\n")] = '\0';
        printf("%s\n", palindroma(linea) ? "SI" : "NO");
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>
#include "stack.h"
#include "queue.h"

int palindroma(char *frase) {
    Stack *S = stack_create();
    Queue *Q = queue_create();
    for (int i = 0; frase[i] != '\0'; i++) {
        if (isalpha((unsigned char) frase[i])) {
            stack_push(S, &frase[i]);
            queue_insert(Q, &frase[i]);
        }
    }
    int ok = 1;
    while (stack_size(S) > 0) {
        char *alReves = stack_pop(S);
        char *enOrden = queue_remove(Q);
        if (tolower((unsigned char) *alReves) != tolower((unsigned char) *enOrden)) {
            ok = 0;
        }
    }
    stack_destroy(S);
    queue_destroy(Q);
    return ok;
}

int main(void) {
    char linea[201];
    while (fgets(linea, sizeof linea, stdin) != NULL) {
        linea[strcspn(linea, "\r\n")] = '\0';
        printf("%s\n", palindroma(linea) ? "SI" : "NO");
    }
    return 0;
}
```

<!-- explicacion -->
Las dos estructuras reciben las mismas letras en el mismo orden, pero las entregan distinto: la cola desde la primera y la pila desde la última. Comparar lo que sale de las dos es comparar la frase con su reverso, letra por letra.

`isalpha` y `tolower` esperan un valor que quepa en un `unsigned char`, y por eso se convierte cada letra antes de pasarla. Con los caracteres de este ejercicio no cambia nada, pero es la forma segura de usarlas.

<!-- pasos -->
1. Recorre la frase y quédate solo con las letras.
2. Pon cada una en la pila y también en la cola.
3. Saca una de cada lado al mismo tiempo y compáralas, sin importar si son mayúsculas.
4. Si alguna vez son distintas, la frase no es palíndroma.

<!-- ojo -->
Los espacios no se guardan en ninguna de las dos.

<!-- pregunta -->
```quiz
question: La frase es «La ruta natural». ¿Qué responde?
options:
  - SI
  - "NO"
answer: 0
explain: Sin espacios ni mayúsculas, se lee igual en los dos sentidos.
```
