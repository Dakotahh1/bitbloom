---
title: Operaciones y conversiones
minutes: 12
---

## Operadores aritméticos

| Operador | Operación | Ejemplo | Resultado |
| --- | --- | --- | --- |
| `+` | suma | `7 + 2` | `9` |
| `-` | resta | `7 - 2` | `5` |
| `*` | multiplicación | `7 * 2` | `14` |
| `/` | división | `7 / 2` | `3` |
| `%` | resto de la división | `7 % 2` | `1` |

Sí, `7 / 2` da `3`. Cuando los dos números son enteros, C hace **división entera**: descarta los decimales. Si al menos uno es decimal, el resultado conserva los decimales: `7.0 / 2` da `3.5`.

```pip
idea: Entre dos enteros, `/` descarta los decimales. Basta con que uno de los dos sea decimal para conservarlos.
question: ¿Cuánto vale 1 / 2 * 10?
options:
  - "5"
  - "0"
  - "5.0"
answer: 1
explain: Primero se calcula 1 / 2, que entre enteros da 0. Después, 0 * 10 sigue siendo 0.
```

El operador `%` (módulo) entrega el resto. Es más útil de lo que parece: `n % 2` te dice si un número es par, y `n % 10` te da su último dígito.

```c run
#include <stdio.h>

int main(void) {
    int minutos = 135;
    int horas = minutos / 60;
    int resto = minutos % 60;
    printf("%d minutos son %d h y %d min\n", minutos, horas, resto);
    return 0;
}
```

## Precedencia

Igual que en matemáticas, `*`, `/` y `%` se calculan antes que `+` y `-`. Si quieres otro orden, usa paréntesis:

```c
float n1 = 5.0, n2 = 6.5;
float promedio = (n1 + n2) / 2;   // correcto
float mal = n1 + n2 / 2;          // divide solo n2
```

## Convertir tipos (cast)

Si tienes dos enteros y necesitas un resultado con decimales, convierte uno de ellos a `float` escribiendo el tipo entre paréntesis:

```c run
#include <stdio.h>

int main(void) {
    int suma = 17, cantidad = 4;
    printf("Sin cast: %.2f\n", (float)(suma / cantidad));
    printf("Con cast: %.2f\n", (float)suma / cantidad);
    return 0;
}
```

En la primera línea la división entera ocurre antes del cast y el `.25` ya se perdió. En la segunda, `suma` se convierte primero y la división ya es entre decimales.

```pip
idea: El cast va antes de dividir. Si conviertes el resultado, los decimales ya se perdieron.
```

## Atajos de asignación

| Escribes | Equivale a |
| --- | --- |
| `x += 5;` | `x = x + 5;` |
| `x -= 2;` | `x = x - 2;` |
| `x *= 3;` | `x = x * 3;` |
| `x++;` | `x = x + 1;` |
| `x--;` | `x = x - 1;` |

## La biblioteca math.h

Para raíces y potencias existe `math.h`: `sqrt(x)` calcula la raíz cuadrada, `pow(b, e)` la potencia, `fabs(x)` el valor absoluto de un decimal y `round(x)` lo redondea al entero más cercano.

```c run
#include <stdio.h>
#include <math.h>

int main(void) {
    double cateto1 = 3, cateto2 = 4;
    double hipotenusa = sqrt(cateto1 * cateto1 + cateto2 * cateto2);
    printf("Hipotenusa: %.1f\n", hipotenusa);
    return 0;
}
```

> [!NOTE]
> Si compilas en Linux con GCC, un programa que usa `math.h` necesita `-lm` al final del comando: `gcc programa.c -o programa -lm`. En Bitbloom no hace falta.

```quiz
question: ¿Cuánto vale 17 % 5?
options:
  - "3"
  - "2"
  - "3.4"
answer: 1
explain: "17 dividido en 5 da 3 y sobran 2. El operador % entrega ese resto."
```
