---
title: Una copia al revés
difficulty: facil
minutes: 10
tags:
  - malloc
  - free
summary: Escribe una función que cree un arreglo nuevo con los elementos de otro en orden inverso.
hints:
  - Dentro de la función, pide memoria para n enteros con malloc y revisa que no sea NULL.
  - text: El elemento i de la copia es el elemento n - 1 - i del original.
    after: 2
  - text: En main hay dos bloques de memoria pedidos con malloc, el original y la copia. Libera los dos con free al terminar.
    after: 3
tests:
  - in: |-
      4
      1 2 3 4
    out: |
      Original: 1 2 3 4
      Invertida: 4 3 2 1
  - in: |-
      1
      9
    out: |
      Original: 9
      Invertida: 9
  - in: |-
      5
      -1 0 7 7 3
    hidden: true
    out: |
      Original: -1 0 7 7 3
      Invertida: 3 7 7 0 -1
  - in: |-
      3
      100 200 300
    hidden: true
    out: |
      Original: 100 200 300
      Invertida: 300 200 100
---

Escribe la función `int *invertida(int v[], int n)`, que crea un arreglo nuevo con memoria dinámica, copia en él los elementos de `v` en orden inverso y devuelve su dirección. El arreglo original no cambia.

En `main`, lee `n` y guarda los `n` números en un arreglo pedido con `malloc` del tamaño justo. Muestra el original y la copia invertida, y libera toda la memoria antes de terminar.

Con la entrada:

```
4
1 2 3 4
```

La salida es:

```output
Original: 1 2 3 4
Invertida: 4 3 2 1
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int *invertida(int v[], int n) {

}

int main(void) {
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int *invertida(int v[], int n) {
    int *copia = malloc(n * sizeof(int));
    if (copia == NULL) {
        return NULL;
    }
    for (int i = 0; i < n; i++) {
        copia[i] = v[n - 1 - i];
    }
    return copia;
}

void mostrar(int v[], int n) {
    for (int i = 0; i < n; i++) {
        printf(" %d", v[i]);
    }
    printf("\n");
}

int main(void) {
    int n;
    scanf("%d", &n);
    int *v = malloc(n * sizeof(int));
    if (v == NULL) {
        printf("Sin memoria\n");
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    int *copia = invertida(v, n);
    if (copia == NULL) {
        printf("Sin memoria\n");
        free(v);
        return 1;
    }
    printf("Original:");
    mostrar(v, n);
    printf("Invertida:");
    mostrar(copia, n);
    free(v);
    free(copia);
    return 0;
}
```

<!-- explicacion -->
La memoria que pide `invertida` sigue existiendo cuando la función termina, porque no es una variable local: por eso puede devolver su dirección. A cambio, desde ese momento `main` queda a cargo de liberarla. Cada `malloc` exitoso del programa tiene su `free`, también en el camino de error, donde se libera el original antes de salir.

<!-- pasos -->
1. Lee la cantidad, pide el arreglo justo y guarda los números.
2. En la función, pide otro arreglo del mismo tamaño.
3. Copia cada elemento en la posición contraria: el último va primero.
4. Devuelve el arreglo nuevo.
5. Muestra los dos y libera la memoria de ambos.

<!-- ojo -->
Relee qué dice el enunciado sobre el arreglo que recibe la función.

<!-- pregunta -->
```quiz
question: Después de llamar a la función, ¿cómo queda el arreglo original?
options:
  - Al revés
  - Igual que antes
  - Vacío, porque sus datos se movieron
answer: 1
explain: La función crea un arreglo nuevo y del original solo lee.
```
