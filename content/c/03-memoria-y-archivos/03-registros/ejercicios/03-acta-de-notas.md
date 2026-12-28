---
title: Acta de notas
difficulty: dificil
minutes: 25
tags:
  - structs
  - malloc
  - qsort
  - cadenas
summary: Calcula el promedio de cada estudiante y arma un acta ordenada por promedio y luego por nombre.
hints:
  - Guarda en el struct el nombre y el promedio ya calculado. Las notas individuales no hace falta guardarlas.
  - text: La comparación va primero por promedio de mayor a menor y, si empatan, por nombre con strcmp.
    after: 2
  - text: Para comparar promedios con decimales, usa < y > en vez de restarlos. Redondea el promedio a un decimal antes de guardarlo para que dos promedios que se muestran iguales empaten de verdad.
    after: 3
tests:
  - in: |-
      4 3
      Rojas 5.0 6.0 7.0
      Abarca 4.0 3.5 3.9
      Munoz 6.5 5.5 6.0
      Bravo 3.0 2.8 4.1
    out: |
      1. Munoz 6.0 Aprobado
      2. Rojas 6.0 Aprobado
      3. Abarca 3.8 Reprobado
      4. Bravo 3.3 Reprobado
      Reprobados: 2
  - in: |-
      2 2
      Perez 6.0 4.0
      Diaz 4.5 5.5
    out: |
      1. Diaz 5.0 Aprobado
      2. Perez 5.0 Aprobado
      Reprobados: 0
  - in: |-
      3 1
      Cid 4.0
      Ara 4.0
      Leon 3.9
    hidden: true
    out: |
      1. Ara 4.0 Aprobado
      2. Cid 4.0 Aprobado
      3. Leon 3.9 Reprobado
      Reprobados: 1
---

Lee la cantidad de estudiantes `n` y la cantidad de notas por estudiante `k`. Luego, en cada línea, un apellido (una palabra) y sus `k` notas. Guarda a los estudiantes en un arreglo dinámico y muestra el acta ordenada por promedio de mayor a menor; si dos estudiantes tienen el mismo promedio (con un decimal), va primero el apellido que viene antes según `strcmp`.

Cada línea del acta lleva la posición, el apellido, el promedio con un decimal y la situación (`Aprobado` si el promedio es 4.0 o más, `Reprobado` si no). Al final, muestra cuántos reprobaron.

Con la entrada:

```
4 3
Rojas 5.0 6.0 7.0
Abarca 4.0 3.5 3.9
Munoz 6.5 5.5 6.0
Bravo 3.0 2.8 4.1
```

La salida es:

```output
1. Munoz 6.0 Aprobado
2. Rojas 6.0 Aprobado
3. Abarca 3.8 Reprobado
4. Bravo 3.3 Reprobado
Reprobados: 2
```

Munoz y Rojas empatan con 6.0, y Munoz va primero porque `strcmp` lo ordena antes. Para que el empate funcione, redondea cada promedio a un decimal antes de comparar.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

typedef struct {
    char apellido[31];
    double promedio;
} Estudiante;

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
#include <string.h>
#include <math.h>

typedef struct {
    char apellido[31];
    double promedio;
} Estudiante;

int porActa(const void *a, const void *b) {
    const Estudiante *x = a;
    const Estudiante *y = b;
    if (x->promedio > y->promedio) return -1;
    if (x->promedio < y->promedio) return 1;
    return strcmp(x->apellido, y->apellido);
}

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);
    Estudiante *curso = malloc(n * sizeof(Estudiante));
    if (curso == NULL) return 1;

    for (int i = 0; i < n; i++) {
        scanf("%30s", curso[i].apellido);
        double suma = 0, nota;
        for (int j = 0; j < k; j++) {
            scanf("%lf", &nota);
            suma += nota;
        }
        curso[i].promedio = round(suma / k * 10) / 10;
    }

    qsort(curso, n, sizeof(Estudiante), porActa);

    int reprobados = 0;
    for (int i = 0; i < n; i++) {
        int aprobado = curso[i].promedio >= 4.0;
        printf("%d. %s %.1f %s\n", i + 1, curso[i].apellido, curso[i].promedio, aprobado ? "Aprobado" : "Reprobado");
        if (!aprobado) {
            reprobados++;
        }
    }
    printf("Reprobados: %d\n", reprobados);
    free(curso);
    return 0;
}
```

<!-- explicacion -->
Redondear el promedio a un decimal con `round(x * 10) / 10` hace que lo que se compara sea lo mismo que se muestra: así, dos estudiantes con 6.0 empatan de verdad y el desempate por apellido funciona. La comparación usa `<` y `>` en vez de restar, porque restar decimales y convertir el resultado a `int` perdería las diferencias menores que 1.

<!-- pasos -->
1. Para cada estudiante, lee su apellido y sus notas, y ve sumándolas.
2. Calcula su promedio, redondéalo a un decimal y guárdalo.
3. En la comparación va antes el promedio mayor. Si son iguales, decide el apellido.
4. Ordena, muestra cada línea con su posición y cuenta los reprobados.
5. Muestra ese total y libera la memoria.

<!-- ojo -->
Dos promedios que se ven iguales con un decimal tienen que empatar de verdad.
