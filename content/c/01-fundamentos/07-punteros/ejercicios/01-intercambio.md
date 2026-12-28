---
title: Ordenar dos números
difficulty: facil
minutes: 6
tags:
  - punteros
  - paso por referencia
summary: Escribe una función que deje dos variables en orden ascendente usando punteros.
hints:
  - Compara *a con *b. Solo si *a es mayor hay que intercambiarlos.
  - text: Para intercambiar necesitas una variable auxiliar que guarde uno de los valores mientras copias el otro.
    after: 2
tests:
  - in: 9 4
    out: |
      4 9
  - in: 3 8
    out: |
      3 8
  - in: 5 5
    hidden: true
    out: |
      5 5
  - in: -2 -7
    hidden: true
    out: |
      -7 -2
---

Escribe la función `void ordenar(int *a, int *b)`, que deja en `*a` el menor de los dos valores y en `*b` el mayor. Si ya están en orden, no cambia nada.

En `main`, lee dos enteros, llama a `ordenar` y muéstralos.

Con la entrada `9 4`:

```output
4 9
```

<!-- plantilla -->
```c
#include <stdio.h>

void ordenar(int *a, int *b) {

}

int main(void) {
    int x, y;
    scanf("%d %d", &x, &y);
    ordenar(&x, &y);
    printf("%d %d\n", x, y);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void ordenar(int *a, int *b) {
    if (*a > *b) {
        int aux = *a;
        *a = *b;
        *b = aux;
    }
}

int main(void) {
    int x, y;
    scanf("%d %d", &x, &y);
    ordenar(&x, &y);
    printf("%d %d\n", x, y);
    return 0;
}
```

<!-- explicacion -->
`main` entrega las direcciones de `x` e `y`, así que todo lo que la función hace con `*a` y `*b` ocurre directamente sobre esas variables. Por eso, después de la llamada, `x` e `y` ya quedaron ordenadas.

<!-- pasos -->
1. Dentro de la función, compara los dos valores apuntados, no las direcciones.
2. Si el primero es mayor, guarda uno de los dos en una variable auxiliar.
3. Cambia los valores de lugar usando esa copia.
4. En la función principal, entrega las direcciones de tus dos variables.

<!-- ojo -->
Si ya vienen en orden, tienen que salir igual que entraron.
