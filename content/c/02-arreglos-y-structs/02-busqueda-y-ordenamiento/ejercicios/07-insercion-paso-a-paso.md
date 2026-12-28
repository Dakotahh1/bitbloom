---
title: Inserción paso a paso
difficulty: media
minutes: 12
tags:
  - inserción
  - ordenamiento
summary: Ordena con el método de inserción y muestra cómo queda el arreglo después de cada paso.
hints:
  - En cada paso i (desde 1), se toma v[i] y se corren hacia la derecha los elementos anteriores que son mayores que él.
  - text: Guarda v[i] en una variable antes de correr los demás, porque el primer corrimiento lo pisa. Al final, déjalo en el hueco que quedó.
    after: 2
  - text: Muestra el arreglo completo al terminar cada paso, aunque ese paso no haya movido nada.
    after: 3
tests:
  - in: |-
      5
      5 2 4 6 1
    out: |
      2 5 4 6 1
      2 4 5 6 1
      2 4 5 6 1
      1 2 4 5 6
  - in: |-
      3
      1 2 3
    out: |
      1 2 3
      1 2 3
  - in: |-
      4
      4 3 2 1
    hidden: true
    out: |
      3 4 2 1
      2 3 4 1
      1 2 3 4
  - in: |-
      2
      2 1
    hidden: true
    out: |
      1 2
  - in: |-
      6
      3 3 1 2 3 0
    hidden: true
    out: |
      3 3 1 2 3 0
      1 3 3 2 3 0
      1 2 3 3 3 0
      1 2 3 3 3 0
      0 1 2 3 3 3
---

El método de inserción ordena como se ordenan las cartas en la mano: toma cada elemento, desde el segundo, y lo inserta en su lugar entre los que ya están ordenados a su izquierda.

Lee `n` (entre 2 y 100) y `n` enteros. Ordénalos de menor a mayor con inserción y, después de cada paso (uno por cada elemento desde el segundo), muestra cómo va quedando el arreglo completo.

Con la entrada:

```
5
5 2 4 6 1
```

La salida es:

```output
2 5 4 6 1
2 4 5 6 1
2 4 5 6 1
1 2 4 5 6
```

En el tercer paso el 6 ya estaba en su lugar, así que el arreglo no cambia, pero igual se muestra.

<!-- plantilla -->
```c
#include <stdio.h>

void mostrar(int v[], int n) {

}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void mostrar(int v[], int n) {
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", v[i]);
    }
    printf("\n");
}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    for (int i = 1; i < n; i++) {
        int actual = v[i];
        int j = i - 1;
        while (j >= 0 && v[j] > actual) {
            v[j + 1] = v[j];
            j--;
        }
        v[j + 1] = actual;
        mostrar(v, n);
    }
    return 0;
}
```

<!-- explicacion -->
El `while` corre una posición a la derecha cada elemento mayor que `actual`, empezando por el que está justo a su izquierda, y se detiene al encontrar uno menor o igual, o al llegar al inicio. El orden de la condición `j >= 0 && v[j] > actual` importa: si `j` ya es -1, el `&&` no alcanza a leer `v[-1]`. Al salir, `j + 1` es el hueco donde va `actual`.

<!-- pasos -->
1. Empieza por el segundo elemento y guárdalo aparte.
2. Corre un lugar a la derecha los de su izquierda que sean mayores que él.
3. Pon el elemento en el espacio que quedó.
4. Muestra el arreglo completo y sigue con el que viene.

<!-- ojo -->
Se muestra una línea por cada paso, aunque el arreglo no haya cambiado.
