---
title: Préstamos atrasados
difficulty: media
minutes: 12
tags:
  - registros
  - qsort
summary: Revisa los préstamos de una biblioteca, ordena los atrasados y calcula sus multas.
hints:
  - Un préstamo está atrasado si lleva más de 14 días. La multa es $500 por cada día sobre 14.
  - text: Si ordenas por días de mayor a menor, los atrasados quedan todos al comienzo del arreglo.
    after: 2
  - text: Para los empates en días, desempata por título con strcmp.
    after: 3
tests:
  - in: |-
      4
      Cuentos de la selva
      20
      El principito
      7
      Rayuela
      15
      La tregua
      30
    out: |
      La tregua - atraso: 16, multa: $8000
      Cuentos de la selva - atraso: 6, multa: $3000
      Rayuela - atraso: 1, multa: $500
      Total en multas: $11500
  - in: |-
      2
      Ficciones
      14
      Martin Rivas
      3
    out: |
      No hay préstamos atrasados
  - in: |-
      3
      Subterra
      21
      Alsino
      21
      Hijo de ladron
      40
    hidden: true
    out: |
      Hijo de ladron - atraso: 26, multa: $13000
      Alsino - atraso: 7, multa: $3500
      Subterra - atraso: 7, multa: $3500
      Total en multas: $20000
---

Una biblioteca presta libros por 14 días. Lee la cantidad de préstamos y, para cada uno, el título del libro (en una línea, sin tildes, puede tener espacios) y los días que lleva prestado en la línea siguiente.

Muestra los préstamos atrasados, de más a menos días y, si empatan, por título en orden alfabético, con sus días de atraso y su multa de $500 por día. Al final muestra el total en multas. Si no hay ninguno atrasado, muestra `No hay préstamos atrasados`.

Con la entrada:

```
4
Cuentos de la selva
20
El principito
7
Rayuela
15
La tregua
30
```

La salida es:

```output
La tregua - atraso: 16, multa: $8000
Cuentos de la selva - atraso: 6, multa: $3000
Rayuela - atraso: 1, multa: $500
Total en multas: $11500
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char titulo[60];
    int dias;
} Prestamo;

int comparar(const void *a, const void *b) {

}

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
#include <string.h>

typedef struct {
    char titulo[60];
    int dias;
} Prestamo;

int comparar(const void *a, const void *b) {
    const Prestamo *p = a;
    const Prestamo *q = b;
    if (p->dias != q->dias) {
        return (p->dias > q->dias) ? -1 : 1;
    }
    return strcmp(p->titulo, q->titulo);
}

int main(void) {
    int n;
    scanf("%d", &n);
    Prestamo *prestamos = malloc(n * sizeof(Prestamo));
    if (prestamos == NULL) {
        printf("Sin memoria\n");
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf(" %59[^\n]", prestamos[i].titulo);
        scanf("%d", &prestamos[i].dias);
    }
    qsort(prestamos, n, sizeof(Prestamo), comparar);
    int total = 0;
    for (int i = 0; i < n && prestamos[i].dias > 14; i++) {
        int atraso = prestamos[i].dias - 14;
        printf("%s - atraso: %d, multa: $%d\n", prestamos[i].titulo, atraso, atraso * 500);
        total += atraso * 500;
    }
    if (total == 0) {
        printf("No hay préstamos atrasados\n");
    } else {
        printf("Total en multas: $%d\n", total);
    }
    free(prestamos);
    return 0;
}
```

<!-- explicacion -->
Después de ordenar de más a menos días, los atrasados forman el comienzo del arreglo, así que el ciclo puede detenerse en el primer préstamo que no está atrasado: esa es la segunda parte de su condición. Un atraso siempre genera multa, por eso un total en 0 significa que no hubo ninguno y sirve para decidir el mensaje final.

<!-- pasos -->
1. Lee los préstamos en un arreglo dinámico, con el título completo.
2. Ordénalos de más a menos días y, si empatan, por título.
3. Muestra solo los atrasados, con sus días de atraso y su multa.
4. Acumula las multas. Si no hubo ninguna, muestra el otro mensaje.

<!-- ojo -->
Los días de atraso no son los días que lleva prestado.
