---
title: El mejor promedio del curso
difficulty: media
minutes: 12
tags:
  - arreglos de structs
summary: Lee los datos de un curso y muestra quién tiene el mejor promedio y cuántos aprobaron.
hints:
  - Guarda a cada estudiante en un arreglo de structs y lee sus tres campos en el mismo scanf.
  - text: Para el mejor promedio, guarda el índice del mejor. En un empate, gana el que apareció primero, así que usa >.
    after: 2
tests:
  - in: |-
      4
      2023001 Ana 5.8
      2023002 Bruno 4.2
      2023003 Camila 6.5
      2023004 Diego 3.9
    out: |
      Mejor promedio: Camila (2023003) con 6.5
      Aprobados: 3 de 4
  - in: |-
      1
      2024100 Sofía 4.0
    out: |
      Mejor promedio: Sofía (2024100) con 4.0
      Aprobados: 1 de 1
  - in: |-
      5
      1 Pedro 3.0
      2 Laura 6.9
      3 Tomás 6.9
      4 Ignacia 2.5
      5 Martín 4.4
    hidden: true
    out: |
      Mejor promedio: Laura (2) con 6.9
      Aprobados: 3 de 5
---

Define un struct `Estudiante` con un rol (entero), un nombre (una palabra, máximo 30 letras) y un promedio (`float`).

Lee la cantidad de estudiantes `n` (máximo 50) y luego, en cada línea, el rol, el nombre y el promedio de uno. Muestra los datos del estudiante con el mejor promedio y cuántos aprobaron (promedio de 4.0 o más). Si hay empate en el mejor promedio, muestra al primero que aparece.

Con la entrada:

```
4
2023001 Ana 5.8
2023002 Bruno 4.2
2023003 Camila 6.5
2023004 Diego 3.9
```

La salida es:

```output
Mejor promedio: Camila (2023003) con 6.5
Aprobados: 3 de 4
```

<!-- plantilla -->
```c
#include <stdio.h>

typedef struct {
    int rol;
    char nombre[31];
    float promedio;
} Estudiante;

int main(void) {
    Estudiante curso[50];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

typedef struct {
    int rol;
    char nombre[31];
    float promedio;
} Estudiante;

int main(void) {
    Estudiante curso[50];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d %30s %f", &curso[i].rol, curso[i].nombre, &curso[i].promedio);
    }

    int mejor = 0, aprobados = 0;
    for (int i = 0; i < n; i++) {
        if (curso[i].promedio > curso[mejor].promedio) {
            mejor = i;
        }
        if (curso[i].promedio >= 4.0) {
            aprobados++;
        }
    }

    printf("Mejor promedio: %s (%d) con %.1f\n", curso[mejor].nombre, curso[mejor].rol, curso[mejor].promedio);
    printf("Aprobados: %d de %d\n", aprobados, n);
    return 0;
}
```

<!-- explicacion -->
Al guardar la posición del mejor, y no solo su promedio, se pueden mostrar después todos sus datos. El nombre se lee sin `&` porque es un arreglo de caracteres, y `%30s` evita leer más letras de las que caben en el campo.

<!-- pasos -->
1. Lee los estudiantes y guárdalos en un arreglo de ese tipo.
2. Recorre el arreglo recordando la posición del que lleva el mejor promedio.
3. En el mismo recorrido, cuenta los que aprobaron.
4. Usa la posición guardada para mostrar todos sus datos.

<!-- ojo -->
Un 4.0 justo aprueba, y si hay empate gana el primero que aparece.
