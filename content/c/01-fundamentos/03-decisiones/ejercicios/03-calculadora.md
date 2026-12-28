---
title: Calculadora de bolsillo
difficulty: media
minutes: 10
tags:
  - switch
  - char
summary: Lee una operación como 8 * 3 y muestra su resultado usando switch.
hints:
  - Lee los datos con scanf("%d %c %d", &a, &op, &b). El espacio antes de %c salta los espacios de la entrada.
  - text: Dentro del case '/', revisa con un if si b es cero antes de dividir.
    after: 2
tests:
  - in: 8 * 3
    out: |
      24
  - in: 7 / 2
    out: |
      3.50
  - in: 5 / 0
    out: |
      Error: división por cero
  - in: 10 - 25
    hidden: true
    out: |
      -15
  - in: 4 % 3
    hidden: true
    out: |
      Operador no válido
  - in: 12 + 30
    hidden: true
    out: |
      42
---

Lee una operación escrita como `número operador número`, por ejemplo `8 * 3`. Los números son enteros y el operador puede ser `+`, `-`, `*` o `/`. Muestra el resultado usando `switch`.

- La división muestra el resultado con dos decimales.
- Si se intenta dividir por cero, muestra `Error: división por cero`.
- Si el operador no es ninguno de los cuatro, muestra `Operador no válido`.

Con la entrada `8 * 3`:

```output
24
```

Con la entrada `7 / 2`:

```output
3.50
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int a, b;
    char op;
    scanf("%d %c %d", &a, &op, &b);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int a, b;
    char op;
    scanf("%d %c %d", &a, &op, &b);

    switch (op) {
        case '+':
            printf("%d\n", a + b);
            break;
        case '-':
            printf("%d\n", a - b);
            break;
        case '*':
            printf("%d\n", a * b);
            break;
        case '/':
            if (b == 0) {
                printf("Error: división por cero\n");
            } else {
                printf("%.2f\n", (float)a / b);
            }
            break;
        default:
            printf("Operador no válido\n");
    }
    return 0;
}
```

<!-- explicacion -->
El operador es un `char`, así que cada `case` compara con un carácter entre comillas simples. En la división hay dos detalles: revisar el cero antes de dividir, y convertir `a` a `float` para que no se pierdan los decimales.

<!-- pasos -->
1. Lee el primer número, el operador y el segundo número, en ese orden.
2. Según el operador, haz la cuenta que corresponde y muestra el resultado.
3. En la división, revisa antes si el segundo número es cero.
4. Para que la división conserve los decimales, convierte uno de los dos números.
5. Deja un caso final para cualquier otro operador.

<!-- ojo -->
Solo la división se muestra con decimales, y hay dos situaciones en que no se muestra ningún número.
