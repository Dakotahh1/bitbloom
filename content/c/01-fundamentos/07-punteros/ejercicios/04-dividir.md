---
title: Cociente y resto de una vez
difficulty: facil
minutes: 8
tags:
  - punteros
  - paso por referencia
summary: Escribe una función que entregue el cociente y el resto de una división a través de punteros.
hints:
  - Dentro de la función, *cociente = a / b; guarda el resultado en la variable de main.
  - text: Al llamarla, pasa las direcciones de las variables donde quieres los resultados, con &.
    after: 2
tests:
  - in: 17 5
    out: |
      17 = 5 * 3 + 2
  - in: 20 4
    out: |
      20 = 4 * 5 + 0
  - in: 3 7
    hidden: true
    out: |
      3 = 7 * 0 + 3
  - in: 1000 33
    hidden: true
    out: |
      1000 = 33 * 30 + 10
  - in: 0 9
    hidden: true
    out: |
      0 = 9 * 0 + 0
---

Una función solo puede devolver un valor con `return`, pero una división entera tiene dos resultados: el cociente y el resto. Escribe la función `void dividir(int a, int b, int *cociente, int *resto)`, que los deja en las variables que le indiquen los punteros.

Lee `a` y `b` (con `b` distinto de 0), llama a la función y muestra la división en la forma `a = b * cociente + resto`.

Con la entrada `17 5`:

```output
17 = 5 * 3 + 2
```

<!-- plantilla -->
```c
#include <stdio.h>

void dividir(int a, int b, int *cociente, int *resto) {

}

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void dividir(int a, int b, int *cociente, int *resto) {
    *cociente = a / b;
    *resto = a % b;
}

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    int cociente, resto;
    dividir(a, b, &cociente, &resto);
    printf("%d = %d * %d + %d\n", a, b, cociente, resto);
    return 0;
}
```

<!-- explicacion -->
`cociente` y `resto` existen en `main`; la función solo recibe sus direcciones. Al escribir `*cociente = a / b`, el valor se guarda en la variable de `main`, no en una copia. Por eso, después de la llamada, `main` ya tiene los dos resultados listos para mostrar.

<!-- pasos -->
1. En la función, guarda el cociente y el resto en las variables apuntadas.
2. En la función principal, declara una variable para cada resultado y entrega sus direcciones.
3. Muestra la división completa, en el orden que pide el enunciado.

<!-- ojo -->
El resto se muestra siempre, también cuando la división es exacta.
