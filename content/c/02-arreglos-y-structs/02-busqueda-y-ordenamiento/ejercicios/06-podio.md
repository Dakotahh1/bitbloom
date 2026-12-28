---
title: El podio
difficulty: facil
minutes: 8
tags:
  - selección
  - ordenamiento
summary: Ordena los puntajes de mayor a menor con selección y muestra los tres primeros lugares.
hints:
  - El método de selección busca el elemento que corresponde a cada posición y lo intercambia con el que está ahí. Para ordenar de mayor a menor, busca el mayor en vez del menor.
  - text: Si hay menos de tres puntajes, muestra solo los que hay. Puedes recorrer hasta el menor entre 3 y n.
    after: 2
tests:
  - in: |-
      6
      540 870 980 120 860 700
    out: |
      1. 980
      2. 870
      3. 860
  - in: |-
      2
      10 20
    out: |
      1. 20
      2. 10
  - in: |-
      5
      7 7 7 1 9
    hidden: true
    out: |
      1. 9
      2. 7
      3. 7
  - in: |-
      3
      -1 -5 -3
    hidden: true
    out: |
      1. -1
      2. -3
      3. -5
---

Lee la cantidad de participantes `n` (entre 1 y 100) y sus puntajes. Ordénalos de mayor a menor con el método de **selección** y muestra los tres primeros lugares. Si hay menos de tres participantes, muestra a todos.

Con la entrada:

```
6
540 870 980 120 860 700
```

La salida es:

```output
1. 980
2. 870
3. 860
```

<!-- plantilla -->
```c
#include <stdio.h>

void seleccion_descendente(int v[], int n) {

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

void seleccion_descendente(int v[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int mayor = i;
        for (int j = i + 1; j < n; j++) {
            if (v[j] > v[mayor]) {
                mayor = j;
            }
        }
        int aux = v[i];
        v[i] = v[mayor];
        v[mayor] = aux;
    }
}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    seleccion_descendente(v, n);
    int lugares = 3;
    if (n < 3) {
        lugares = n;
    }
    for (int i = 0; i < lugares; i++) {
        printf("%d. %d\n", i + 1, v[i]);
    }
    return 0;
}
```

<!-- explicacion -->
Selección de mayor a menor es la misma idea de siempre con la comparación invertida: en cada vuelta se busca la posición del mayor entre los que faltan y se lleva al frente. Después de ordenar, el podio son simplemente las primeras posiciones. Calcular `lugares` antes del ciclo evita leer posiciones vacías cuando hay menos de tres participantes.

<!-- pasos -->
1. Ordena de mayor a menor: en cada posición, busca el mayor de los que faltan y ponlo ahí.
2. Decide cuántos lugares mostrar: tres, o menos si no hay tantos participantes.
3. Muestra cada lugar con su número y su puntaje.

<!-- ojo -->
Puede haber menos de tres participantes.
