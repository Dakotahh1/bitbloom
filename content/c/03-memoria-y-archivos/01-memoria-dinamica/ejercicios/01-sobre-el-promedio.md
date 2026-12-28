---
title: Sobre el promedio
difficulty: facil
minutes: 10
tags:
  - malloc
  - free
summary: Guarda una cantidad variable de datos en un arreglo dinámico y muestra los que superan el promedio.
hints:
  - Lee n primero y pide memoria para exactamente n enteros con malloc(n * sizeof(int)).
  - text: Usa el puntero como un arreglo normal y, antes de terminar, llama a free.
    after: 2
tests:
  - in: |-
      5
      10 20 30 40 50
    out: |
      Promedio: 30.00
      40 50
  - in: |-
      3
      7 7 7
    out: |
      Promedio: 7.00
      Ninguno
  - in: |-
      6
      -4 15 2 9 -1 3
    hidden: true
    out: |
      Promedio: 4.00
      15 9
---

Lee `n` (entre 1 y 100000) y después `n` enteros. Guárdalos en un arreglo pedido con `malloc` del tamaño exacto. Muestra el promedio con dos decimales y, en la línea siguiente, los números mayores que el promedio en el orden en que llegaron, separados por un espacio. Si ninguno lo supera, muestra `Ninguno` en esa línea.

Con la entrada:

```
5
10 20 30 40 50
```

La salida es:

```output
Promedio: 30.00
40 50
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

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

int main(void) {
    int n;
    scanf("%d", &n);
    int *v = malloc(n * sizeof(int));
    if (v == NULL) {
        return 1;
    }

    long long suma = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
        suma += v[i];
    }
    double promedio = (double)suma / n;
    printf("Promedio: %.2f\n", promedio);

    int mostrados = 0;
    for (int i = 0; i < n; i++) {
        if (v[i] > promedio) {
            if (mostrados > 0) {
                printf(" ");
            }
            printf("%d", v[i]);
            mostrados++;
        }
    }
    if (mostrados == 0) {
        printf("Ninguno");
    }
    printf("\n");

    free(v);
    return 0;
}
```

<!-- explicacion -->
Con un arreglo estático habría que adivinar un máximo. Con `malloc` se pide justo lo necesario, sea 3 o 100000 datos. La suma se guarda en `long long` porque cien mil números grandes pueden superar el límite de un `int`.

<!-- pasos -->
1. Lee la cantidad y pide memoria para esa cantidad de enteros.
2. Lee los números y súmalos en una variable donde quepan sumas grandes.
3. Calcula el promedio con decimales y muéstralo.
4. Recorre otra vez el arreglo y muestra los que lo superan, separados por un espacio.
5. Si ninguno lo superó, avisa. Libera la memoria al final.

<!-- ojo -->
Un número igual al promedio no lo supera.
