---
title: ¿Es un montículo?
difficulty: facil
minutes: 12
tags:
  - montículo
  - arreglos
summary: Revisa si un arreglo cumple la regla del montículo de máximos.
hints:
  - Cada posición i desde 1 tiene a su padre en (i - 1) / 2. Basta revisar que ningún dato sea mayor que su padre.
  - text: Recorre las posiciones en orden y detente en la primera que falle, porque el enunciado pide esa.
    after: 2
tests:
  - in: |-
      4
      6
      80 50 60 30 40 20
      6
      80 50 60 30 55 20
      1
      7
      5
      10 10 10 10 11
    out: |
      Es un monticulo
      No: 55 en la posicion 4 es mayor que su padre 50
      Es un monticulo
      No: 11 en la posicion 4 es mayor que su padre 10
  - in: |-
      2
      3
      5 9 1
      0
    out: |
      No: 9 en la posicion 1 es mayor que su padre 5
      Es un monticulo
  - in: |-
      3
      7
      90 70 80 70 10 80 5
      7
      90 70 80 71 10 80 5
      4
      4 3 2 1
    hidden: true
    out: |
      Es un monticulo
      No: 71 en la posicion 3 es mayor que su padre 70
      Es un monticulo
---

La entrada trae varios casos: primero la cantidad de casos, y en cada uno `n` y los `n` datos de un arreglo. Para cada arreglo, muestra si es un montículo de máximos guardado por niveles. Si no lo es, muestra la primera posición cuyo dato es mayor que el de su padre.

Recuerda que un dato puede ser igual a su padre. Un arreglo vacío o de un dato es un montículo.

Con la entrada:

```
4
6
80 50 60 30 40 20
6
80 50 60 30 55 20
1
7
5
10 10 10 10 11
```

La salida es:

```output
Es un monticulo
No: 55 en la posicion 4 es mayor que su padre 50
Es un monticulo
No: 11 en la posicion 4 es mayor que su padre 10
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int casos;
    scanf("%d", &casos);
    for (int c = 0; c < casos; c++) {
        int n;
        scanf("%d", &n);
        int a[1000];
        for (int i = 0; i < n; i++) {
            scanf("%d", &a[i]);
        }

    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int casos;
    scanf("%d", &casos);
    for (int c = 0; c < casos; c++) {
        int n;
        scanf("%d", &n);
        int a[1000];
        for (int i = 0; i < n; i++) {
            scanf("%d", &a[i]);
        }
        int falla = -1;
        for (int i = 1; i < n && falla == -1; i++) {
            if (a[i] > a[(i - 1) / 2]) {
                falla = i;
            }
        }
        if (falla == -1) {
            printf("Es un monticulo\n");
        } else {
            printf("No: %d en la posicion %d es mayor que su padre %d\n", a[falla], falla, a[(falla - 1) / 2]);
        }
    }
    return 0;
}
```

<!-- explicacion -->
Como el árbol está guardado por niveles, no hace falta armarlo: el padre de la posición `i` es `(i - 1) / 2`, y comparar cada dato con su padre revisa todas las aristas del árbol una vez. Si todas cumplen, cada nodo es mayor o igual que sus hijos, y eso es exactamente la regla del montículo.

La revisión cuesta O(n). Fíjate en que un arreglo ordenado de mayor a menor siempre es un montículo, pero un montículo casi nunca está ordenado.

<!-- pasos -->
1. Recorre el arreglo desde la posición 1: la raíz no tiene padre.
2. Calcula la posición del padre de cada dato y compáralos.
3. El primero que sea mayor que su padre es la falla. Anota su posición y deja de buscar.
4. Si no hubo ninguno, es un montículo.

<!-- ojo -->
Lee todos los datos de un caso antes de revisarlo. Si cortas la lectura, el siguiente parte mal.
