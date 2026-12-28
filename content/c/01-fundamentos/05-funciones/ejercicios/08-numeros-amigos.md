---
title: Números amigos
difficulty: dificil
minutes: 15
tags:
  - funciones
  - divisores
summary: Encuentra las parejas de números amigos hasta un límite, con una función que suma divisores.
hints:
  - suma_divisores recorre los candidatos desde 1 hasta n / 2, porque ningún divisor propio es mayor que la mitad del número.
  - text: Para cada a hasta el límite, calcula b = suma_divisores(a). Si b es mayor que a, no pasa del límite y suma_divisores(b) vuelve a dar a, encontraste una pareja.
    after: 2
  - text: Pedir que b sea mayor que a evita mostrar la misma pareja dos veces y descarta los números perfectos, cuya suma es el mismo número.
    after: 3
tests:
  - in: '300'
    out: |
      220 y 284
  - in: '100'
    out: |
      Ninguna pareja hasta 100
  - in: '1500'
    hidden: true
    out: |
      220 y 284
      1184 y 1210
  - in: '10000'
    hidden: true
    out: |
      220 y 284
      1184 y 1210
      2620 y 2924
      5020 y 5564
      6232 y 6368
  - in: '284'
    hidden: true
    out: |
      220 y 284
  - in: '283'
    hidden: true
    out: |
      Ninguna pareja hasta 283
---

Dos números son **amigos** si cada uno es igual a la suma de los divisores propios del otro (los divisores menores que el número). La pareja más conocida es 220 y 284: los divisores propios de 220 suman 284, y los de 284 suman 220.

Escribe la función `int suma_divisores(int n)`, que devuelve la suma de los divisores propios de `n`. En `main`, lee un límite y muestra todas las parejas de números amigos en que los dos números son menores o iguales que ese límite, de menor a mayor y con el número chico primero. Si no hay ninguna, muestra `Ninguna pareja hasta` y el límite.

Con la entrada `300`:

```output
220 y 284
```

<!-- plantilla -->
```c
#include <stdio.h>

int suma_divisores(int n) {

}

int main(void) {
    int limite;
    scanf("%d", &limite);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int suma_divisores(int n) {
    int suma = 0;
    for (int d = 1; d <= n / 2; d++) {
        if (n % d == 0) {
            suma += d;
        }
    }
    return suma;
}

int main(void) {
    int limite;
    scanf("%d", &limite);
    int encontradas = 0;
    for (int a = 1; a <= limite; a++) {
        int b = suma_divisores(a);
        if (b > a && b <= limite && suma_divisores(b) == a) {
            printf("%d y %d\n", a, b);
            encontradas++;
        }
    }
    if (encontradas == 0) {
        printf("Ninguna pareja hasta %d\n", limite);
    }
    return 0;
}
```

<!-- explicacion -->
La función se usa dos veces por candidato: una para saber quién podría ser su amigo y otra para comprobar que la amistad es mutua. Escribirla aparte evita repetir el ciclo de los divisores en `main`. La condición `b > a` cumple dos papeles: cada pareja aparece una sola vez, desde su número menor, y los perfectos como 6 o 28, que serían amigos de sí mismos, quedan fuera.

<!-- pasos -->
1. Escribe la función que suma los divisores propios de un número.
2. Recorre los números hasta el límite y calcula la suma de cada uno: ese es su posible amigo.
3. Comprueba que la suma de los divisores del amigo te devuelva al primero.
4. Muestra la pareja solo cuando el primero es el más chico y los dos están dentro del límite.
5. Cuenta las parejas para avisar si no hubo ninguna.

<!-- ojo -->
Cada pareja se muestra una sola vez, y los dos números tienen que estar dentro del límite.
