---
title: if, else y else if
minutes: 12
---

Hasta ahora tus programas ejecutan todas sus líneas, de arriba hacia abajo. Pero casi siempre hay que elegir: si la nota es suficiente, apruebas; si no, repruebas. Eso se escribe con `if`.

```c run
#include <stdio.h>

int main(void) {
    float nota;
    printf("Nota: ");
    scanf("%f", &nota);

    if (nota >= 4.0) {
        printf("Aprobado\n");
    } else {
        printf("Reprobado\n");
    }
    return 0;
}
```

La condición va entre paréntesis. Si es verdadera, se ejecuta el primer bloque; si es falsa, el bloque del `else`. El `else` es opcional: si no lo pones y la condición es falsa, el programa simplemente sigue.

## Operadores de comparación

| Operador | Significa |
| --- | --- |
| `==` | igual a |
| `!=` | distinto de |
| `<` y `>` | menor que, mayor que |
| `<=` y `>=` | menor o igual, mayor o igual |

> [!WARNING]
> `=` asigna y `==` compara. Si escribes `if (x = 5)`, no estás preguntando si `x` vale 5: le estás asignando 5, y la condición siempre resulta verdadera. Clang te avisa con una advertencia cuando ve esto.

## Combinar condiciones

| Operador | Nombre | Es verdadero cuando |
| --- | --- | --- |
| `&&` | y | las dos condiciones son verdaderas |
| `\|\|` | o | al menos una es verdadera |
| `!` | no | la condición es falsa |

Para saber si una nota está en el rango válido de 1.0 a 7.0, necesitas las dos comparaciones a la vez:

```c
if (nota >= 1.0 && nota <= 7.0) {
    printf("Nota válida\n");
}
```

No se puede escribir `1.0 <= nota <= 7.0` como en matemáticas. C lo acepta, pero hace otra cosa: compara `1.0 <= nota`, obtiene 0 o 1, y luego compara ese número con 7.0.

```pip
idea: Para preguntar si un valor está entre dos números se escriben dos comparaciones completas, unidas con `&&`.
question: ¿Qué condición revisa que edad esté entre 18 y 30, incluidos los dos?
options:
  - "18 <= edad <= 30"
  - edad >= 18 && edad <= 30
  - edad >= 18 || edad <= 30
answer: 1
explain: Las dos comparaciones tienen que cumplirse a la vez. Con || pasaría cualquier edad, porque todas cumplen al menos una.
```

## Varios caminos con else if

Cuando hay más de dos posibilidades, encadena condiciones con `else if`. C las revisa en orden y ejecuta solo el primer bloque cuya condición sea verdadera:

```c run
#include <stdio.h>

int main(void) {
    int temperatura = 18;

    if (temperatura < 10) {
        printf("Lleva parka\n");
    } else if (temperatura < 20) {
        printf("Lleva un chaleco\n");
    } else {
        printf("Polera nomás\n");
    }
    return 0;
}
```

Cambia el valor de `temperatura` y vuelve a ejecutar. Fíjate que en el segundo `if` no hace falta escribir `temperatura >= 10`: si el programa llegó ahí, es porque la primera condición fue falsa.

```pip
idea: "Con `else if` se ejecuta un solo camino: el primero que se cumple. Por eso importa el orden en que los escribes."
question: Primero preguntas si la nota es al menos 4.0 y después, con else if, si es al menos 6.0. ¿Qué pasa con un 6.5?
options:
  - Entra solo en el primero
  - Entra solo en el segundo
  - Entra en los dos
answer: 0
explain: Un 6.5 ya cumple la primera condición, así que la segunda ni se revisa. Hay que preguntar primero por la más exigente.
```

## Verdadero y falso en C

C no tiene un tipo booleano básico como otros lenguajes. Usa números: `0` es falso y cualquier otro valor es verdadero. Por eso una comparación como `5 > 3` vale `1`. Si quieres nombres más claros, puedes incluir `<stdbool.h>` y usar `bool`, `true` y `false`.

```quiz
question: Si x vale 7, ¿qué condición es verdadera?
options:
  - "x > 2 && x < 5"
  - "x < 2 || x > 5"
  - "!(x == 7)"
answer: 1
explain: "x < 2 es falso, pero x > 5 es verdadero, y con || basta que una se cumpla."
```
