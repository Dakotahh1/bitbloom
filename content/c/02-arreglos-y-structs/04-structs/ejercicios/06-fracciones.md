---
title: Sumar y multiplicar fracciones
difficulty: media
minutes: 15
tags:
  - struct
  - mcd
summary: Opera con fracciones guardadas en un struct y entrega los resultados simplificados.
hints:
  - 'Para sumar: a/b + c/d = (a·d + c·b) / (b·d). Para multiplicar: (a·c) / (b·d).'
  - text: Para simplificar, divide el numerador y el denominador por su máximo común divisor, que se calcula con el algoritmo de Euclides.
    after: 2
  - text: Una función puede devolver un struct completo. sumar y multiplicar arman la fracción resultado y la devuelven ya simplificada.
    after: 3
tests:
  - in: 1 2 1 3
    out: |
      1/2 + 1/3 = 5/6
      1/2 * 1/3 = 1/6
  - in: 3 4 1 4
    out: |
      3/4 + 1/4 = 1/1
      3/4 * 1/4 = 3/16
  - in: 2 6 3 9
    hidden: true
    out: |
      2/6 + 3/9 = 2/3
      2/6 * 3/9 = 1/9
  - in: 0 5 7 3
    hidden: true
    out: |
      0/5 + 7/3 = 7/3
      0/5 * 7/3 = 0/1
  - in: 5 12 7 18
    hidden: true
    out: |
      5/12 + 7/18 = 29/36
      5/12 * 7/18 = 35/216
---

Define el tipo `Fraccion`, con los campos `num` y `den`, y escribe estas funciones:

- `int mcd(int a, int b)`, el máximo común divisor,
- `Fraccion simplificar(Fraccion f)`,
- `Fraccion sumar(Fraccion a, Fraccion b)` y `Fraccion multiplicar(Fraccion a, Fraccion b)`, que devuelven el resultado ya simplificado.

Lee dos fracciones (numerador y denominador de cada una). Los numeradores son mayores o iguales a 0 y los denominadores, positivos. Muestra su suma y su producto. Las fracciones leídas se muestran tal como vienen.

Con la entrada `1 2 1 3`:

```output
1/2 + 1/3 = 5/6
1/2 * 1/3 = 1/6
```

<!-- plantilla -->
```c
#include <stdio.h>

typedef struct {
    int num;
    int den;
} Fraccion;

int mcd(int a, int b) {

}

Fraccion simplificar(Fraccion f) {

}

Fraccion sumar(Fraccion a, Fraccion b) {

}

Fraccion multiplicar(Fraccion a, Fraccion b) {

}

int main(void) {
    Fraccion x, y;
    scanf("%d %d %d %d", &x.num, &x.den, &y.num, &y.den);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

typedef struct {
    int num;
    int den;
} Fraccion;

int mcd(int a, int b) {
    while (b != 0) {
        int resto = a % b;
        a = b;
        b = resto;
    }
    return a;
}

Fraccion simplificar(Fraccion f) {
    int d = mcd(f.num, f.den);
    f.num /= d;
    f.den /= d;
    return f;
}

Fraccion sumar(Fraccion a, Fraccion b) {
    Fraccion r;
    r.num = a.num * b.den + b.num * a.den;
    r.den = a.den * b.den;
    return simplificar(r);
}

Fraccion multiplicar(Fraccion a, Fraccion b) {
    Fraccion r;
    r.num = a.num * b.num;
    r.den = a.den * b.den;
    return simplificar(r);
}

int main(void) {
    Fraccion x, y;
    scanf("%d %d %d %d", &x.num, &x.den, &y.num, &y.den);
    Fraccion s = sumar(x, y);
    Fraccion p = multiplicar(x, y);
    printf("%d/%d + %d/%d = %d/%d\n", x.num, x.den, y.num, y.den, s.num, s.den);
    printf("%d/%d * %d/%d = %d/%d\n", x.num, x.den, y.num, y.den, p.num, p.den);
    return 0;
}
```

<!-- explicacion -->
Un struct se pasa y se devuelve por valor, igual que un `int`: `simplificar` recibe una copia, la modifica y devuelve esa copia, sin tocar la fracción original. Por eso `x` e `y` se pueden mostrar intactas al final. Con un numerador 0, el máximo común divisor es el denominador y el resultado queda como `0/1`.

<!-- pasos -->
1. Para simplificar, divide los dos campos por su máximo común divisor y devuelve la fracción.
2. Para sumar, lleva las dos a un denominador común: el producto de los denominadores.
3. Para multiplicar, multiplica numeradores y denominadores por separado.
4. Simplifica cada resultado antes de devolverlo.
5. Muestra las dos operaciones con las fracciones tal como llegaron.

<!-- ojo -->
Se simplifican los resultados, no las fracciones leídas. Y un entero también se muestra con su denominador.
