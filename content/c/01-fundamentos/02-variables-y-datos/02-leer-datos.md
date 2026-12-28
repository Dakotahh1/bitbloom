---
title: Leer datos con scanf
minutes: 10
---

`printf` muestra datos; `scanf` hace lo contrario: lee lo que escribe el usuario y lo guarda en una variable.

```c run
#include <stdio.h>

int main(void) {
    int edad;
    printf("¿Cuántos años tienes? ");
    scanf("%d", &edad);
    printf("En cinco años vas a tener %d\n", edad + 5);
    return 0;
}
```

Al ejecutarlo, el programa se detiene en `scanf` y espera un dato. Escríbelo y presiona Enter.

## El & antes de la variable

`scanf` necesita saber **dónde** guardar el dato, no cuánto vale la variable ahora. Por eso se escribe `&edad`: el `&` entrega la dirección de memoria de `edad`. Más adelante, en punteros, vas a ver esto en detalle. Por ahora, la regla es simple: en `scanf`, cada variable numérica o `char` lleva `&`.

```pip
idea: "En `scanf`, cada número va con `&` delante: así le dices dónde guardar el dato, no cuánto vale la variable."
question: ¿Qué le falta a scanf("%d", edad);?
options:
  - Nada, está bien
  - El & antes de edad
  - El nombre del dato entre comillas
answer: 1
explain: Sin el &, scanf recibe el valor de edad en vez de su lugar en la memoria, y el programa falla o se cae.
```

> [!IMPORTANT]
> Olvidar el `&` no siempre da un error de compilación, pero el programa falla o guarda el dato en cualquier parte. Clang te avisa con una advertencia: léela.

## Los formatos de scanf

| Tipo | Formato en scanf |
| --- | --- |
| `int` | `%d` |
| `float` | `%f` |
| `double` | `%lf` |
| `char` | `" %c"` (con un espacio antes) |

Ojo con `double`: en `printf` se usa `%f`, pero en `scanf` es `%lf`. El espacio antes de `%c` hace que `scanf` se salte los saltos de línea que quedaron de lecturas anteriores.

## Leer varios datos de una vez

Un solo `scanf` puede leer varios valores. El usuario puede separarlos con espacios o con Enter:

```c run
#include <stdio.h>

int main(void) {
    float base, altura;
    printf("Base y altura: ");
    scanf("%f %f", &base, &altura);
    printf("Superficie: %.2f\n", base * altura);
    return 0;
}
```

> [!TIP]
> Los mensajes como "Base y altura:" ayudan a quien usa el programa, pero el corrector de Bitbloom los ignora. Puedes ponerlos o no en los ejercicios.

```quiz
question: Tienes double precio; ¿cómo lo lees con scanf?
options:
  - "scanf(\"%f\", &precio);"
  - "scanf(\"%lf\", &precio);"
  - "scanf(\"%lf\", precio);"
answer: 1
explain: "Para double se usa %lf en scanf, y la variable va con & para entregar su dirección."
```
