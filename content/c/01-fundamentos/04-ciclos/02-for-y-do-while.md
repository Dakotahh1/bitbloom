---
title: for y do-while
minutes: 12
---

## El ciclo for

Cuando sabes cuántas vueltas vas a dar, `for` junta en una sola línea las tres partes del ciclo: el valor inicial, la condición y el cambio de cada vuelta.

```c run
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d al cuadrado es %d\n", i, i * i);
    }
    return 0;
}
```

Se lee así: "parte con `i` en 1; mientras `i <= 5`, ejecuta el bloque y después haz `i++`". Hace lo mismo que el `while` de la lección anterior, en menos líneas.

```pip
idea: En un `for`, el cambio ocurre al final de cada vuelta, y recién ahí se vuelve a revisar la condición.
question: ¿Cuántas vueltas da for (int i = 0; i < 4; i++)?
options:
  - "3"
  - "4"
  - "5"
answer: 1
explain: La variable toma los valores 0, 1, 2 y 3. Al llegar a 4, la condición ya no se cumple.
```

El cambio no tiene que ser de a uno. Para contar hacia atrás de dos en dos:

```c run
#include <stdio.h>

int main(void) {
    for (int i = 10; i >= 0; i -= 2) {
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```

## do-while: al menos una vez

`do-while` revisa la condición al final, así que el bloque se ejecuta como mínimo una vez. Es ideal para **validar datos**: pedir un valor y volver a pedirlo mientras no sea correcto.

```c run
#include <stdio.h>

int main(void) {
    float nota;
    do {
        printf("Ingresa una nota entre 1.0 y 7.0: ");
        scanf("%f", &nota);
    } while (nota < 1.0 || nota > 7.0);
    printf("Nota registrada: %.1f\n", nota);
    return 0;
}
```

Ojo con el punto y coma después del `while (...)` final: en `do-while` es obligatorio.

> [!NOTE]
> Este ciclo supone que la entrada trae números. Si alguien escribe letras, `scanf` no lee nada, `nota` no cambia y el ciclo puede repetirse sin parar. `scanf` devuelve cuántos datos consiguió leer, y con eso se detecta el problema: lo vas a usar en el tema de archivos.

## break y continue

- `break` sale del ciclo de inmediato.
- `continue` se salta lo que queda de la vuelta actual y pasa a la siguiente.

```c run
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 10; i++) {
        if (i % 3 == 0) {
            continue;
        }
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```

> [!WARNING]
> En un `for`, después de `continue` se ejecuta el `i++` y la cuenta sigue. En un `while`, en cambio, `continue` se salta todo lo que queda de la vuelta. Si el `i++` estaba al final, `i` no cambia y el ciclo no termina.

> [!TIP]
> Usa `for` cuando conoces la cantidad de vueltas, `while` cuando dependes de una condición (como un centinela) y `do-while` cuando el bloque debe ocurrir al menos una vez.

## Ciclos anidados

Un ciclo puede ir dentro de otro. Por cada vuelta del ciclo de afuera, el de adentro da todas sus vueltas. Así se dibuja un rectángulo de 3 filas y 5 columnas:

```c run
#include <stdio.h>

int main(void) {
    for (int fila = 1; fila <= 3; fila++) {
        for (int col = 1; col <= 5; col++) {
            printf("*");
        }
        printf("\n");
    }
    return 0;
}
```

```pip
idea: Por cada vuelta del ciclo de afuera, el de adentro parte de nuevo y da todas las suyas.
question: El ciclo de afuera da 4 vueltas y el de adentro 3. ¿Cuántas veces se ejecuta lo de más adentro?
options:
  - "7"
  - "12"
  - "3"
answer: 1
explain: Son 3 vueltas por cada una de las 4 de afuera, y 4 por 3 es 12.
```

```quiz
question: ¿Qué ciclo usarías para pedir una contraseña hasta que sea correcta?
options:
  - "for, porque sabes cuántas veces se repite"
  - "do-while, porque hay que pedirla al menos una vez"
  - "Ninguno, basta con un if"
answer: 1
explain: "La contraseña se pide siempre una primera vez y se repite solo si está mala. Eso es justo lo que hace do-while."
```
