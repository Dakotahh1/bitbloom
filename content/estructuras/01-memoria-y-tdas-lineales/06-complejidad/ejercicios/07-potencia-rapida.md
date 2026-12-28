---
title: Potencia rápida
difficulty: media
minutes: 18
tags:
  - complejidad
  - long long
  - logaritmos
summary: Calcula potencias con exponentes de hasta 10^18 en unas 60 multiplicaciones.
hints:
  - Si e es par, a^e = (a^(e/2))², y basta con calcular a^(e/2) una vez y elevarlo al cuadrado. Si e es impar, a^e = a · a^(e - 1).
  - text: 'Una versión sin recursión: parte con resultado = 1. Mientras e > 0: si e es impar, multiplica resultado por a; después eleva a al cuadrado y divide e por 2.'
    after: 2
  - text: Aplica % m después de cada multiplicación. Así los números nunca pasan de m², que cabe en un long long.
    after: 3
tests:
  - in: |-
      3
      2 10 1000
      3 0 7
      5 3 13
    out: |
      24
      1
      8
  - in: |-
      2
      7 5 1
      0 0 10
    out: |
      0
      1
  - in: |-
      2
      2 1000000000000000000 1000000007
      123456789 987654321987654321 999999937
    hidden: true
    out: |
      719476260
      393010071
  - in: |-
      1
      999999999 999999999999999999 1000000000
    hidden: true
    out: |
      999999999
---

Lee `k` y después `k` líneas con `a`, `e` y `m`, donde `0 <= a < m <= 1 000 000 000` y `0 <= e <= 10^18`. Para cada línea, muestra el resto de `a^e` dividido por `m`. Por convención, `a^0` es 1, incluso para `a = 0`.

Multiplicar `a` por sí mismo `e` veces no termina con `e = 10^18`. Usa que una potencia se puede partir por la mitad: `a^20 = (a^10)²`. Así cada paso divide el exponente por 2, y el cálculo es O(log e). Con la entrada:

```
3
2 10 1000
3 0 7
5 3 13
```

La salida es:

```output
24
1
8
```

<!-- plantilla -->
```c
#include <stdio.h>

long long potencia(long long a, long long e, long long m) {
    return 0;
}

int main(void) {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        long long a, e, m;
        scanf("%lld %lld %lld", &a, &e, &m);
        printf("%lld\n", potencia(a, e, m));
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

long long potencia(long long a, long long e, long long m) {
    long long resultado = 1 % m;
    a %= m;
    while (e > 0) {
        if (e % 2 == 1) {
            resultado = resultado * a % m;
        }
        a = a * a % m;
        e /= 2;
    }
    return resultado;
}

int main(void) {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        long long a, e, m;
        scanf("%lld %lld %lld", &a, &e, &m);
        printf("%lld\n", potencia(a, e, m));
    }
    return 0;
}
```

<!-- explicacion -->
El ciclo recorre los bits de `e`. En cada vuelta, `a` pasa a ser el cuadrado de lo que era: `a`, `a^2`, `a^4`, `a^8`... y el resultado multiplica las potencias que corresponden a los bits en 1. Por ejemplo, `13 = 8 + 4 + 1`, así que `a^13 = a^8 · a^4 · a`.

Un exponente de `10^18` tiene 60 bits, así que son unas 60 vueltas en vez de un trillón de multiplicaciones. El resultado parte en `1 % m` y no en 1 para que, con `m = 1`, la respuesta sea 0.

<!-- pasos -->
1. Parte con el resultado en uno.
2. Si el exponente es impar, multiplica el resultado por la base.
3. Eleva la base al cuadrado y divide el exponente por dos.
4. Repite hasta que el exponente llegue a cero.
5. Después de cada multiplicación, quédate solo con el resto.

<!-- ojo -->
Si sacas el resto recién al final, el número ya se salió de lo que cabe en la variable.
