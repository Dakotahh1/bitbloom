---
title: Sin saber cuántos
difficulty: media
minutes: 15
tags:
  - realloc
summary: Lee números hasta un 0 con un arreglo que se duplica con realloc y muéstralos de atrás hacia adelante.
hints:
  - Parte con capacidad 4 y lleva aparte la cantidad usada. Cuando se llenen, duplica la capacidad con realloc.
  - text: Guarda el resultado de realloc en un puntero auxiliar y revisa que no sea NULL antes de reemplazar el original.
    after: 2
tests:
  - in: 5 9 2 0
    out: |
      Cantidad: 3
      Capacidad: 4
      2 9 5
  - in: '0'
    out: |
      Cantidad: 0
      Capacidad: 4
  - in: 1 2 3 4 5 6 7 8 9 10 11 0
    hidden: true
    out: |
      Cantidad: 11
      Capacidad: 16
      11 10 9 8 7 6 5 4 3 2 1
---

Lee enteros hasta que llegue un `0` (que no cuenta como dato). No sabes cuántos vendrán, así que guárdalos en un arreglo dinámico que parte con capacidad 4 y se duplica con `realloc` cada vez que se llena.

Muestra cuántos números se leyeron, la capacidad final del arreglo y los números en orden inverso.

Con la entrada `5 9 2 0`:

```output
Cantidad: 3
Capacidad: 4
2 9 5
```

Si no hay números, muestra `Cantidad: 0`, `Capacidad: 4` y una línea vacía.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int capacidad = 4, cantidad = 0, x;
    int *v = malloc(capacidad * sizeof(int));
    if (v == NULL) return 1;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int capacidad = 4, cantidad = 0, x;
    int *v = malloc(capacidad * sizeof(int));
    if (v == NULL) return 1;

    scanf("%d", &x);
    while (x != 0) {
        if (cantidad == capacidad) {
            capacidad *= 2;
            int *nuevo = realloc(v, capacidad * sizeof(int));
            if (nuevo == NULL) {
                free(v);
                return 1;
            }
            v = nuevo;
        }
        v[cantidad] = x;
        cantidad++;
        scanf("%d", &x);
    }

    printf("Cantidad: %d\n", cantidad);
    printf("Capacidad: %d\n", capacidad);
    for (int i = cantidad - 1; i >= 0; i--) {
        printf("%d", v[i]);
        if (i > 0) {
            printf(" ");
        }
    }
    printf("\n");
    free(v);
    return 0;
}
```

<!-- explicacion -->
El arreglo crece solo cuando hace falta: con 11 números pasa de 4 a 8 y de 8 a 16. Antes de guardar cada dato se revisa si queda espacio. El puntero auxiliar `nuevo` protege el bloque original si `realloc` llegara a fallar.

<!-- pasos -->
1. Pide un arreglo con la capacidad inicial y parte con cero datos.
2. Lee un número y repite mientras no sea el cero.
3. Antes de guardarlo, revisa si el arreglo está lleno. Si lo está, duplica su capacidad.
4. Guarda el número en la primera casilla libre, cuéntalo y lee el siguiente.
5. Muestra la cantidad, la capacidad y los números desde el último hasta el primero.

<!-- ojo -->
La capacidad se duplica solo cuando llega un número y ya no queda lugar.

<!-- pregunta -->
```quiz
question: Llegan cinco números y después el 0. ¿Cuál es la capacidad final?
options:
  - "4"
  - "5"
  - "8"
answer: 2
explain: Al llegar el quinto, las 4 casillas están ocupadas y la capacidad se duplica.
```
