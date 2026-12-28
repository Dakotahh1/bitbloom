---
title: Suma de dígitos y raíz digital
difficulty: facil
minutes: 8
tags:
  - recursividad
  - dígitos
summary: Suma los dígitos de un número con recursividad y repite la suma hasta que quede una sola cifra.
hints:
  - 'El caso base de suma_digitos es un número de una cifra: su suma es él mismo. Si no, la suma es el último dígito (n % 10) más la suma del resto (n / 10).'
  - text: raiz_digital también tiene como caso base un número de una cifra. Si no, es la raíz digital de la suma de sus dígitos.
    after: 2
tests:
  - in: '9875'
    out: |
      Suma de dígitos: 29
      Raíz digital: 2
  - in: '7'
    out: |
      Suma de dígitos: 7
      Raíz digital: 7
  - in: '0'
    hidden: true
    out: |
      Suma de dígitos: 0
      Raíz digital: 0
  - in: '1000000'
    hidden: true
    out: |
      Suma de dígitos: 1
      Raíz digital: 1
  - in: '999999999'
    hidden: true
    out: |
      Suma de dígitos: 81
      Raíz digital: 9
---

La raíz digital de un número se obtiene sumando sus dígitos una y otra vez, hasta que quede una sola cifra. Por ejemplo, 9875 suma 29, y 29 suma 11, y 11 suma 2: su raíz digital es 2.

Escribe dos funciones recursivas, sin ciclos:

- `int suma_digitos(int n)`, que devuelve la suma de los dígitos de `n`.
- `int raiz_digital(int n)`, que devuelve la raíz digital de `n` usando `suma_digitos`.

Lee un entero no negativo y muestra la suma de sus dígitos y su raíz digital.

Con la entrada `9875`:

```output
Suma de dígitos: 29
Raíz digital: 2
```

<!-- plantilla -->
```c
#include <stdio.h>

int suma_digitos(int n) {

}

int raiz_digital(int n) {

}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("Suma de dígitos: %d\n", suma_digitos(n));
    printf("Raíz digital: %d\n", raiz_digital(n));
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int suma_digitos(int n) {
    if (n < 10) {
        return n;
    }
    return n % 10 + suma_digitos(n / 10);
}

int raiz_digital(int n) {
    if (n < 10) {
        return n;
    }
    return raiz_digital(suma_digitos(n));
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("Suma de dígitos: %d\n", suma_digitos(n));
    printf("Raíz digital: %d\n", raiz_digital(n));
    return 0;
}
```

<!-- explicacion -->
Las dos funciones paran en el mismo caso base: un número de una sola cifra. `suma_digitos` separa el último dígito con `% 10` y le pide el resto del trabajo a una llamada con `n / 10`, que tiene un dígito menos. `raiz_digital` no suma nada por su cuenta: delega en `suma_digitos` y se llama de nuevo con un número más chico, hasta llegar a una cifra.

<!-- pasos -->
1. Para sumar los dígitos, si queda uno solo, esa es la respuesta.
2. Si hay más, suma el último dígito con la suma de los que quedan.
3. Para la raíz digital, si el número tiene una sola cifra, ya está lista.
4. Si no, vuelve a pedir la raíz digital, pero de la suma de sus dígitos.

<!-- ojo -->
La suma se hace una sola vez; la raíz digital sigue hasta que quede una sola cifra.
