---
title: Cambio de base
difficulty: facil
minutes: 10
tags:
  - stack.h
summary: Escribe un número en otra base apilando los restos de dividir por la base.
hints:
  - Mientras n sea mayor que 0, el resto n % b es el siguiente dígito, de derecha a izquierda. Apila la dirección de ese dígito en DIGITOS y divide n por b.
  - text: Los dígitos salen de la pila en el orden correcto. El 0 es un caso aparte, porque el ciclo no apilaría nada.
    after: 2
tests:
  - in: |-
      3
      13 2
      255 16
      100 8
    out: |
      13 en base 2: 1101
      255 en base 16: FF
      100 en base 8: 144
  - in: |-
      2
      0 2
      7 7
    out: |
      0 en base 2: 0
      7 en base 7: 10
  - in: |-
      3
      2147483647 16
      1000000 10
      35 3
    hidden: true
    out: |
      2147483647 en base 16: 7FFFFFFF
      1000000 en base 10: 1000000
      35 en base 3: 1022
---

Lee `k` y después `k` pares `n b`, con `n` no negativo y `b` entre 2 y 16. Muestra cada `n` escrito en base `b`.

Al dividir `n` por `b` una y otra vez, los restos son los dígitos del número, pero de derecha a izquierda. Una pila los devuelve en el orden correcto.

Para apilar un dígito no necesitas memoria nueva: apila la dirección de su letra en el arreglo `DIGITOS`, que existe durante todo el programa. Con la entrada:

```
3
13 2
255 16
100 8
```

La salida es:

```output
13 en base 2: 1101
255 en base 16: FF
100 en base 8: 144
```

<!-- plantilla -->
```c
#include <stdio.h>
#include "stack.h"

char DIGITOS[] = "0123456789ABCDEF";

void mostrarEnBase(int n, int b) {
}

int main(void) {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        int n, b;
        scanf("%d %d", &n, &b);
        printf("%d en base %d: ", n, b);
        mostrarEnBase(n, b);
        printf("\n");
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include "stack.h"

char DIGITOS[] = "0123456789ABCDEF";

void mostrarEnBase(int n, int b) {
    if (n == 0) {
        printf("0");
        return;
    }
    Stack *S = stack_create();
    while (n > 0) {
        stack_push(S, &DIGITOS[n % b]);
        n /= b;
    }
    while (stack_size(S) > 0) {
        char *d = stack_pop(S);
        printf("%c", *d);
    }
    stack_destroy(S);
}

int main(void) {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        int n, b;
        scanf("%d %d", &n, &b);
        printf("%d en base %d: ", n, b);
        mostrarEnBase(n, b);
        printf("\n");
    }
    return 0;
}
```

<!-- explicacion -->
El primer resto es el dígito de las unidades, el que va más a la derecha. Como la pila entrega primero lo último que entró, al vaciarla los dígitos aparecen de izquierda a derecha.

`DIGITOS` es un arreglo global, así que sus letras existen hasta que termina el programa. Apilar `&DIGITOS[r]` es seguro y evita pedir memoria por cada dígito.

<!-- pasos -->
1. Si el número es cero, muéstralo y termina: no hay nada que dividir.
2. Divide el número por la base una y otra vez, hasta que llegue a cero.
3. En cada división, apila la letra que corresponde al resto.
4. Después saca todo de la pila y muéstralo: sale en el orden correcto.

<!-- ojo -->
Lo que se apila es la dirección de una casilla del arreglo de letras, y no el resto.
