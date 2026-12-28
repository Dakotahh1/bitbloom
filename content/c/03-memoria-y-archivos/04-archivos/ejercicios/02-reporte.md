---
title: Reporte de notas
difficulty: media
minutes: 15
tags:
  - archivos
  - fprintf
summary: Lee un archivo con notas, calcula los promedios y escribe un reporte en un archivo nuevo.
hints:
  - 'Abre dos archivos: notas.txt para leer y reporte.txt para escribir.'
  - text: Cada línea tiene un nombre y tres notas, así que lee con fscanf(entrada, "%30s %f %f %f", ...) == 4.
    after: 2
  - text: Escribe cada línea del reporte con fprintf y no olvides cerrar los dos archivos.
    after: 3
tests:
  - files:
      notas.txt: |
        Ana 5.5 6.0 6.5
        Luis 3.0 4.0 3.5
        Marta 4.0 4.0 4.1
    expectedFiles:
      reporte.txt: |
        Ana 6.0 Aprobado
        Luis 3.5 Reprobado
        Marta 4.0 Aprobado
    out: |
      Estudiantes procesados: 3
  - files:
      notas.txt: |
        Pedro 7.0 7.0 7.0
    expectedFiles:
      reporte.txt: |
        Pedro 7.0 Aprobado
    out: |
      Estudiantes procesados: 1
  - files:
      notas.txt: |
        Rosa 1.0 2.0 3.0
        Ivan 6.9 5.1 4.0
        Eli 3.9 4.0 4.3
        Teo 4.0 3.9 3.9
    expectedFiles:
      reporte.txt: |
        Rosa 2.0 Reprobado
        Ivan 5.3 Aprobado
        Eli 4.1 Aprobado
        Teo 3.9 Reprobado
    hidden: true
    out: |
      Estudiantes procesados: 4
---

El archivo `notas.txt` tiene una línea por estudiante con su nombre (una palabra) y tres notas:

```
Ana 5.5 6.0 6.5
Luis 3.0 4.0 3.5
Marta 4.0 4.0 4.1
```

Escribe un programa que cree el archivo `reporte.txt` con una línea por estudiante: el nombre, el promedio con un decimal y la situación (`Aprobado` si el promedio es 4.0 o más). Para el archivo de arriba, `reporte.txt` queda así:

```
Ana 6.0 Aprobado
Luis 3.5 Reprobado
Marta 4.0 Aprobado
```

Además, muestra en la consola cuántos estudiantes se procesaron:

```output
Estudiantes procesados: 3
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    FILE *entrada = fopen("notas.txt", "r");
    FILE *salida = fopen("reporte.txt", "w");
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

int main(void) {
    FILE *entrada = fopen("notas.txt", "r");
    FILE *salida = fopen("reporte.txt", "w");
    if (entrada == NULL || salida == NULL) {
        printf("Error al abrir los archivos\n");
        return 1;
    }

    char nombre[31];
    float n1, n2, n3;
    int procesados = 0;
    while (fscanf(entrada, "%30s %f %f %f", nombre, &n1, &n2, &n3) == 4) {
        float promedio = (n1 + n2 + n3) / 3;
        fprintf(salida, "%s %.1f %s\n", nombre, promedio, promedio >= 4.0 ? "Aprobado" : "Reprobado");
        procesados++;
    }

    fclose(entrada);
    fclose(salida);
    printf("Estudiantes procesados: %d\n", procesados);
    return 0;
}
```

<!-- explicacion -->
El programa trabaja con dos archivos a la vez: uno abierto para leer y otro para escribir. `fprintf` usa los mismos formatos que `printf`. Cerrar `salida` asegura que todo lo escrito quede guardado en el archivo.

<!-- pasos -->
1. Lee el nombre y las tres notas, mientras consigas los cuatro datos.
2. Calcula el promedio y decide la situación.
3. Escribe la línea en el archivo de salida.
4. Cuenta a cada estudiante.
5. Cierra los dos archivos y muestra la cuenta en la consola.

<!-- ojo -->
El reporte va en el archivo. En la consola sale una sola línea.

<!-- pregunta -->
```quiz
question: ¿Qué escribes en el archivo por la línea Pia 3.0 4.0 5.0?
options:
  - Pia 4.0 Reprobado
  - Pia 4.0 Aprobado
  - Pia 4 Aprobado
answer: 1
explain: El promedio es justo 4.0, que alcanza para aprobar, y se escribe con un decimal.
```
