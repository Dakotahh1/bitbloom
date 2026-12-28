---
title: Simplificar una fracción
difficulty: dificil
minutes: 15
tags:
  - punteros
  - funciones
  - mcd
summary: Simplifica una fracción modificando su numerador y denominador a través de punteros.
hints:
  - Divide el numerador y el denominador por su máximo común divisor. Calcúlalo con valores positivos.
  - text: 'Ordena el signo al final: si el denominador quedó negativo, cambia el signo de los dos.'
    after: 2
  - text: Si el numerador es 0, la fracción simplificada es 0/1.
    after: 3
tests:
  - in: 6/8
    out: |
      3/4
  - in: -4/-6
    out: |
      2/3
  - in: 3/-9
    out: |
      -1/3
  - in: 0/5
    hidden: true
    out: |
      0/1
  - in: 35/7
    hidden: true
    out: |
      5/1
  - in: -12/18
    hidden: true
    out: |
      -2/3
---

Escribe la función `void simplificar(int *num, int *den)`, que deja la fracción `num/den` en su forma más simple:

- Numerador y denominador divididos por su máximo común divisor.
- El denominador siempre positivo; si la fracción es negativa, el signo va en el numerador.
- Si el numerador es 0, el resultado es `0/1`.

Puedes escribir una función auxiliar para el MCD. El denominador de la entrada nunca es 0.

Lee la fracción en el formato `a/b` y muéstrala simplificada en el mismo formato.

Con la entrada `6/8`:

```output
3/4
```

Con la entrada `3/-9`:

```output
-1/3
```

<!-- plantilla -->
```c
#include <stdio.h>

void simplificar(int *num, int *den) {

}

int main(void) {
    int num, den;
    scanf("%d/%d", &num, &den);
    simplificar(&num, &den);
    printf("%d/%d\n", num, den);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int mcd(int a, int b) {
    if (a < 0) a = -a;
    if (b < 0) b = -b;
    while (b != 0) {
        int resto = a % b;
        a = b;
        b = resto;
    }
    return a;
}

void simplificar(int *num, int *den) {
    if (*num == 0) {
        *den = 1;
        return;
    }
    int divisor = mcd(*num, *den);
    *num /= divisor;
    *den /= divisor;
    if (*den < 0) {
        *num = -*num;
        *den = -*den;
    }
}

int main(void) {
    int num, den;
    scanf("%d/%d", &num, &den);
    simplificar(&num, &den);
    printf("%d/%d\n", num, den);
    return 0;
}
```

<!-- explicacion -->
`scanf("%d/%d", ...)` lee el número, espera una barra y lee el segundo número: el texto fijo dentro del formato tiene que aparecer tal cual en la entrada. La función trabaja directamente sobre las variables de `main` a través de los punteros. El MCD se calcula con valores absolutos para que el signo no complique el algoritmo, y el signo se arregla al final.

<!-- pasos -->
1. Si el numerador es cero, deja el resultado como dice el enunciado y termina.
2. Calcula el máximo común divisor de los dos números sin sus signos.
3. Divide los dos por ese valor.
4. Si el denominador quedó negativo, cambia el signo de los dos.

<!-- ojo -->
El denominador nunca queda negativo. Piensa qué pasa cuando los dos lo son.
