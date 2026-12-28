---
title: Promedios móviles
difficulty: media
minutes: 15
tags:
  - malloc
  - ventana
summary: Calcula los promedios de cada grupo de k días seguidos en un arreglo de decimales nuevo.
hints:
  - Hay n - k + 1 grupos de k elementos seguidos. El arreglo de resultados es de double y tiene ese largo.
  - text: Calcula la suma del primer grupo con un ciclo. Para pasar al grupo siguiente, súmale el elemento que entra y réstale el que sale.
    after: 2
  - text: Para que la división tenga decimales, convierte la suma con (double) antes de dividir por k.
    after: 3
tests:
  - in: |-
      6 3
      1 2 3 4 5 6
    out: |
      Promedios: 2.00 3.00 4.00 5.00
  - in: |-
      4 4
      10 0 5 1
    out: |
      Promedios: 4.00
  - in: |-
      5 1
      3 1 4 1 5
    hidden: true
    out: |
      Promedios: 3.00 1.00 4.00 1.00 5.00
  - in: |-
      7 2
      10 11 15 12 9 9 20
    hidden: true
    out: |
      Promedios: 10.50 13.00 13.50 10.50 9.00 14.50
  - in: |-
      5 5
      1 2 3 4 4
    hidden: true
    out: |
      Promedios: 2.80
---

El promedio móvil suaviza una serie de datos: para cada grupo de `k` días seguidos se calcula el promedio, y después la ventana avanza un día. Con `1 2 3 4 5 6` y `k = 3`, los grupos son `1 2 3`, `2 3 4`, `3 4 5` y `4 5 6`.

Escribe la función `double *promedios_moviles(int v[], int n, int k, int *cantidad)`, que crea un arreglo dinámico con los promedios, deja en `*cantidad` cuántos son y devuelve el arreglo. Lee `n`, `k` (con `1 <= k <= n`) y los `n` datos, y muestra los promedios con dos decimales.

Con la entrada:

```
6 3
1 2 3 4 5 6
```

La salida es:

```output
Promedios: 2.00 3.00 4.00 5.00
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

double *promedios_moviles(int v[], int n, int k, int *cantidad) {

}

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

double *promedios_moviles(int v[], int n, int k, int *cantidad) {
    *cantidad = n - k + 1;
    double *p = malloc(*cantidad * sizeof(double));
    if (p == NULL) {
        *cantidad = 0;
        return NULL;
    }
    int suma = 0;
    for (int i = 0; i < k; i++) {
        suma += v[i];
    }
    p[0] = (double)suma / k;
    for (int i = k; i < n; i++) {
        suma += v[i] - v[i - k];
        p[i - k + 1] = (double)suma / k;
    }
    return p;
}

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);
    int *v = malloc(n * sizeof(int));
    if (v == NULL) {
        printf("Sin memoria\n");
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    int cantidad;
    double *p = promedios_moviles(v, n, k, &cantidad);
    printf("Promedios:");
    for (int i = 0; i < cantidad; i++) {
        printf(" %.2f", p[i]);
    }
    printf("\n");
    free(v);
    free(p);
    return 0;
}
```

<!-- explicacion -->
Sumar cada grupo desde cero repetiría casi todo el trabajo, porque dos grupos seguidos comparten `k - 1` elementos. La ventana deslizante corrige la suma con dos operaciones: entra `v[i]` y sale `v[i - k]`. El arreglo de resultados es de `double` y tiene un largo que solo se conoce al ejecutar, justo el caso para pedirlo con `malloc`.

<!-- pasos -->
1. Calcula cuántas ventanas de ese tamaño caben en los datos y pide memoria para esa cantidad de promedios.
2. Suma los primeros datos y guarda el primer promedio.
3. Para avanzar un día, agrega el dato que entra y quita el que sale.
4. Guarda cada promedio con decimales y devuelve el arreglo.
5. Muestra los resultados y libera la memoria.

<!-- ojo -->
La ventana puede ocupar todos los datos. Piensa cuántos promedios salen en ese caso.
