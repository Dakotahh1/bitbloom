---
title: ¿Está cargado el dado?
difficulty: media
minutes: 12
tags:
  - arreglos
  - frecuencias
summary: Cuenta cuántas veces salió cada cara de un dado y encuentra la más frecuente.
hints:
  - Usa un arreglo de contadores, uno por cara. El resultado del lanzamiento sirve como índice.
  - text: Si declaras int veces[7] = {0}, puedes usar directamente veces[cara]++ con caras del 1 al 6 e ignorar la posición 0.
    after: 2
  - text: Para la más frecuente, recorre las caras de la 1 a la 6 y quédate con la que tenga el contador más alto. Usa > (no >=) para que en un empate gane la cara menor.
    after: 3
tests:
  - in: |-
      10
      3 6 6 2 6 1 3 6 4 5
    out: |
      1: 1
      2: 1
      3: 2
      4: 1
      5: 1
      6: 4
      Más frecuente: 6
  - in: |-
      3
      1 2 3
    out: |
      1: 1
      2: 1
      3: 1
      4: 0
      5: 0
      6: 0
      Más frecuente: 1
  - in: |-
      12
      5 5 4 4 2 2 5 4 1 1 6 3
    hidden: true
    out: |
      1: 2
      2: 2
      3: 1
      4: 3
      5: 3
      6: 1
      Más frecuente: 4
---

Para revisar si un dado está cargado, se lanzó varias veces. Lee la cantidad de lanzamientos `n` (entre 1 y 1000) y después los `n` resultados (cada uno entre 1 y 6).

Muestra cuántas veces salió cada cara y, al final, la cara que más salió. Si hay empate, muestra la menor.

Con la entrada:

```
10
3 6 6 2 6 1 3 6 4 5
```

La salida es:

```output
1: 1
2: 1
3: 2
4: 1
5: 1
6: 4
Más frecuente: 6
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int n, cara;
    int veces[7] = {0};
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &cara);
        veces[cara]++;
    }

    int masFrecuente = 1;
    for (int c = 1; c <= 6; c++) {
        printf("%d: %d\n", c, veces[c]);
        if (veces[c] > veces[masFrecuente]) {
            masFrecuente = c;
        }
    }
    printf("Más frecuente: %d\n", masFrecuente);
    return 0;
}
```

<!-- explicacion -->
No hace falta guardar los lanzamientos, solo cuántas veces apareció cada cara. Usar el valor leído como índice (`veces[cara]++`) evita un `switch` de seis casos. `{0}` inicializa todo el arreglo en cero, y la posición 0 simplemente no se usa.

<!-- pasos -->
1. Prepara un contador para cada cara, todos en cero.
2. Lee los lanzamientos uno por uno y súmale 1 al contador de la cara que salió.
3. Recorre las caras de la 1 a la 6, muestra su cuenta y ve recordando la que lleva la más alta.
4. Al terminar el recorrido, muestra la cara que quedó recordada.

<!-- ojo -->
Relee qué pide el enunciado cuando dos caras empatan.
