---
title: Ventas por vendedor
difficulty: media
minutes: 15
tags:
  - archivos
  - fscanf
summary: Lee líneas con una cantidad variable de ventas, escribe un resumen y encuentra al mejor vendedor.
hints:
  - Cada línea empieza con el nombre y la cantidad de ventas. Lee esos dos datos con fscanf y después, con un for, esa cantidad de números.
  - text: El ciclo principal sigue mientras fscanf logre leer el nombre y la cantidad, es decir, mientras devuelva 2.
    after: 2
  - text: Para el mejor vendedor, guarda su nombre con strcpy cada vez que encuentres un total más alto.
    after: 3
tests:
  - files:
      ventas.txt: |
        Ana 3 1000 2500 1500
        Bruno 2 4000 3000
        Carla 1 5500
    expectedFiles:
      resumen.txt: |
        Ana: $5000 en 3 ventas
        Bruno: $7000 en 2 ventas
        Carla: $5500 en 1 ventas
    out: |
      Mejor vendedor: Bruno ($7000)
  - files:
      ventas.txt: |
        Diego 0
        Elisa 2 100 200
    expectedFiles:
      resumen.txt: |
        Diego: $0 en 0 ventas
        Elisa: $300 en 2 ventas
    out: |
      Mejor vendedor: Elisa ($300)
  - files:
      ventas.txt: |
        Fer 2 500 500
        Gabo 1 1000
        Hilda 4 100 200 300 400
    expectedFiles:
      resumen.txt: |
        Fer: $1000 en 2 ventas
        Gabo: $1000 en 1 ventas
        Hilda: $1000 en 4 ventas
    hidden: true
    out: |
      Mejor vendedor: Fer ($1000)
---

El archivo `ventas.txt` tiene una línea por vendedor: su nombre (una palabra), la cantidad de ventas que hizo y después el monto de cada una. Siempre hay al menos un vendedor.

Escribe en `resumen.txt` el total vendido por cada uno, con el formato del ejemplo, y muestra en la consola al que más vendió. Si varios empatan, el primero del archivo.

Si `ventas.txt` contiene:

```
Ana 3 1000 2500 1500
Bruno 2 4000 3000
Carla 1 5500
```

`resumen.txt` queda así:

```
Ana: $5000 en 3 ventas
Bruno: $7000 en 2 ventas
Carla: $5500 en 1 ventas
```

Y en la consola se muestra:

```output
Mejor vendedor: Bruno ($7000)
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    FILE *entrada = fopen("ventas.txt", "r");
    FILE *salida = fopen("resumen.txt", "w");
    if (entrada == NULL || salida == NULL) {
        printf("Error al abrir los archivos\n");
        return 1;
    }

    fclose(entrada);
    fclose(salida);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    FILE *entrada = fopen("ventas.txt", "r");
    FILE *salida = fopen("resumen.txt", "w");
    if (entrada == NULL || salida == NULL) {
        printf("Error al abrir los archivos\n");
        return 1;
    }
    char nombre[31], mejor[31];
    int cantidad;
    int mejor_total = -1;
    while (fscanf(entrada, "%30s %d", nombre, &cantidad) == 2) {
        int total = 0;
        for (int i = 0; i < cantidad; i++) {
            int venta;
            fscanf(entrada, "%d", &venta);
            total += venta;
        }
        fprintf(salida, "%s: $%d en %d ventas\n", nombre, total, cantidad);
        if (total > mejor_total) {
            mejor_total = total;
            strcpy(mejor, nombre);
        }
    }
    fclose(entrada);
    fclose(salida);
    printf("Mejor vendedor: %s ($%d)\n", mejor, mejor_total);
    return 0;
}
```

<!-- explicacion -->
La cantidad que viene después del nombre dice cuántos números leer antes de que empiece el próximo vendedor; sin ella, `fscanf` no tendría forma de saber dónde termina cada línea. `mejor_total` parte en -1 para que el primer vendedor siempre gane la comparación, aunque haya vendido 0. Las cadenas no se copian con `=`: por eso el nombre del mejor se guarda con `strcpy`.

<!-- pasos -->
1. Lee el nombre y la cantidad de ventas, mientras consigas los dos.
2. Repite esa cantidad de veces: lee un monto y súmalo.
3. Escribe el total de esa persona en el resumen.
4. Si supera al mejor que llevabas, guarda su total y su nombre.
5. Cierra los archivos y muestra al mejor.

<!-- ojo -->
Cada línea trae una cantidad distinta de montos, y si varios empatan gana el primero del archivo.

<!-- pregunta -->
```quiz
question: ¿Qué total escribes por la línea Dario 2 700 300?
options:
  - "$1002"
  - "$1000"
  - "$700"
answer: 1
explain: "El 2 dice cuántas ventas vienen después: no es un monto."
```
