---
title: Números capicúa
difficulty: media
minutes: 12
tags:
  - recursividad
  - descomposición numérica
summary: Invierte un número con recursividad y úsalo para saber si es capicúa.
hints:
  - Usa un segundo parámetro que vaya acumulando el número invertido. Cada llamada agrega el último dígito de n al final de ese acumulado.
  - text: 'Agregar un dígito d al final de un número x es x * 10 + d. El caso base es cuando n llega a 0: ahí se devuelve el acumulado.'
    after: 2
tests:
  - in: '12321'
    out: |
      Invertido: 12321
      Es capicúa
  - in: '1230'
    out: |
      Invertido: 321
      No es capicúa
  - in: '7'
    hidden: true
    out: |
      Invertido: 7
      Es capicúa
  - in: '45654'
    hidden: true
    out: |
      Invertido: 45654
      Es capicúa
  - in: '1001'
    hidden: true
    out: |
      Invertido: 1001
      Es capicúa
---

Un número es capicúa si se lee igual de izquierda a derecha que de derecha a izquierda, como 12321 o 7.

Escribe la función recursiva `int invertir(int n, int acumulado)`, que devuelve el número `n` con sus dígitos al revés. La primera llamada se hace con `acumulado` en 0. Por ejemplo, `invertir(1230, 0)` devuelve 321.

Lee un entero positivo y muestra su inverso y si es capicúa.

Con la entrada `12321`:

```output
Invertido: 12321
Es capicúa
```

Con la entrada `1230`:

```output
Invertido: 321
No es capicúa
```

<!-- plantilla -->
```c
#include <stdio.h>

int invertir(int n, int acumulado) {

}

int main(void) {
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int invertir(int n, int acumulado) {
    if (n == 0) {
        return acumulado;
    }
    return invertir(n / 10, acumulado * 10 + n % 10);
}

int main(void) {
    int n;
    scanf("%d", &n);
    int inv = invertir(n, 0);
    printf("Invertido: %d\n", inv);
    if (inv == n) {
        printf("Es capicúa\n");
    } else {
        printf("No es capicúa\n");
    }
    return 0;
}
```

<!-- explicacion -->
En cada llamada, el último dígito de `n` pasa al final de `acumulado` y `n` pierde ese dígito. Para 123: (123, 0), luego (12, 3), luego (1, 32), luego (0, 321), y ahí se devuelve 321. Un parámetro extra como `acumulado`, que lleva el resultado parcial, es una técnica muy útil en recursividad.

<!-- pasos -->
1. Si ya no quedan dígitos, la respuesta es lo acumulado.
2. Si quedan, saca el último dígito del número.
3. Agrégalo al final de lo acumulado, corriendo los que ya estaban un lugar a la izquierda.
4. Llama a la función con el número sin ese dígito y con lo nuevo acumulado.
5. En la función principal, compara el inverso con el número original.

<!-- ojo -->
Piensa qué pasa con los ceros del final cuando quedan al principio.

<!-- pregunta -->
```quiz
question: ¿Cuál es el inverso de 2500?
options:
  - "0052"
  - "52"
  - "5200"
answer: 1
explain: Al darlo vuelta, los ceros quedan al principio, y un número no lleva ceros a la izquierda.
```
