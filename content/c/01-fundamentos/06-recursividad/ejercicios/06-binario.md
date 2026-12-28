---
title: Un número en binario
difficulty: media
minutes: 10
tags:
  - recursividad
  - bases
summary: Muestra un número en binario con una función recursiva que escribe los dígitos en el orden correcto.
hints:
  - Los dígitos binarios salen de n % 2, pero empezando por el último. Para mostrarlos al derecho, primero hay que mostrar los de n / 2.
  - text: La función llama a binario(n / 2) solo si n es 2 o más, y después muestra n % 2. Así el 0 y el 1 son el caso base.
    after: 2
tests:
  - in: '10'
    out: |
      10 en binario es 1010
  - in: '0'
    out: |
      0 en binario es 0
  - in: '1'
    hidden: true
    out: |
      1 en binario es 1
  - in: '255'
    hidden: true
    out: |
      255 en binario es 11111111
  - in: '1024'
    hidden: true
    out: |
      1024 en binario es 10000000000
  - in: '37'
    hidden: true
    out: |
      37 en binario es 100101
---

Para pasar un número a binario se divide por 2 una y otra vez: los restos son los dígitos binarios, pero salen de atrás hacia adelante. Por ejemplo, 10 da restos 0, 1, 0, 1, y en binario se escribe 1010.

Escribe la función recursiva `void binario(int n)`, que muestra los dígitos binarios de `n` en el orden correcto, sin salto de línea. No uses ciclos ni arreglos. Lee un entero no negativo y muestra el resultado.

Con la entrada `10`:

```output
10 en binario es 1010
```

<!-- plantilla -->
```c
#include <stdio.h>

void binario(int n) {

}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d en binario es ", n);
    binario(n);
    printf("\n");
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void binario(int n) {
    if (n >= 2) {
        binario(n / 2);
    }
    printf("%d", n % 2);
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d en binario es ", n);
    binario(n);
    printf("\n");
    return 0;
}
```

<!-- explicacion -->
El truco está en el orden: la llamada `binario(n / 2)` va antes del `printf`. Así, cada llamada espera a que se muestren todos los dígitos de la izquierda y recién después muestra el suyo, que es el de más a la derecha. Si el `printf` fuera primero, los dígitos saldrían al revés. Cuando `n` es 0 o 1 no hay nada más que dividir, y la función solo muestra ese dígito.

<!-- pasos -->
1. El último dígito binario es el resto de dividir por dos.
2. Los dígitos que van antes son el binario de la mitad del número.
3. Si el número es 2 o más, pide primero el binario de la mitad.
4. Cuando esa llamada vuelva, muestra el resto.

<!-- ojo -->
Los restos aparecen del último al primero. Y piensa qué se muestra para el cero.
