---
title: Tus propias funciones
minutes: 12
---

Ya usaste funciones sin escribirlas: `printf`, `scanf` y `sqrt` son funciones que alguien más programó. Tú le entregas datos, ella hace su trabajo y, a veces, te devuelve un resultado. Ahora vas a crear las tuyas.

```c run
#include <stdio.h>

int cuadrado(int x) {
    int resultado = x * x;
    return resultado;
}

int main(void) {
    int a = cuadrado(4);
    printf("%d\n", a);
    printf("%d\n", cuadrado(9));
    return 0;
}
```

## Las partes de una función

```c
int cuadrado(int x) {
    ...
    return resultado;
}
```

- `int` antes del nombre es el **tipo de retorno**: qué clase de valor devuelve.
- `cuadrado` es el nombre. Elige uno que diga lo que hace.
- `(int x)` son los **parámetros**: los datos que la función necesita. Dentro de la función, `x` funciona como una variable normal.
- `return` termina la función y entrega el valor a quien la llamó.

Cuando escribes `cuadrado(4)`, el 4 se copia en `x`, se ejecuta el cuerpo y la llamada completa se reemplaza por el valor devuelto, 16.

## Varios parámetros y funciones void

Una función puede recibir varios datos, separados por coma. Y si no necesita devolver nada, porque solo muestra algo en pantalla, su tipo de retorno es `void`:

```c run
#include <stdio.h>

float promedio(float a, float b, float c) {
    return (a + b + c) / 3;
}

void mostrarLinea(int largo) {
    for (int i = 0; i < largo; i++) {
        printf("-");
    }
    printf("\n");
}

int main(void) {
    mostrarLinea(20);
    printf("Promedio: %.1f\n", promedio(5.5, 6.2, 4.8));
    mostrarLinea(20);
    return 0;
}
```

## Prototipos

C lee el archivo de arriba hacia abajo. Si `main` llama a una función que está escrita más abajo, el compilador todavía no la conoce. La solución es declarar antes un **prototipo**: la primera línea de la función, terminada en punto y coma.

```c run
#include <stdio.h>

int mayor(int a, int b);

int main(void) {
    printf("%d\n", mayor(12, 30));
    return 0;
}

int mayor(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}
```

Así puedes dejar `main` arriba, que es lo primero que alguien quiere leer, y las funciones abajo.

```quiz
question: ¿Qué devuelve una función declarada como void?
options:
  - "El número 0"
  - "Nada"
  - "Lo que diga el último printf"
answer: 1
explain: "void significa que la función no devuelve ningún valor. Se usa para funciones que solo realizan una acción, como mostrar algo."
```
