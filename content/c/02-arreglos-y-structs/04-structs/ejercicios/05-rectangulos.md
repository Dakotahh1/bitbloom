---
title: Dos rectángulos
difficulty: facil
minutes: 8
tags:
  - struct
  - arreglos de structs
summary: Guarda dos rectángulos en un arreglo de structs y compara sus áreas.
hints:
  - Las funciones reciben un Rectangulo completo y usan sus campos con el punto, como r.base.
  - text: Guarda los dos rectángulos en un arreglo Rectangulo r[2] y recórrelo con un for para leerlos y mostrarlos.
    after: 2
tests:
  - in: |-
      3 4
      3.5 3
    out: |
      Rectángulo 1: área 12.00, perímetro 14.00
      Rectángulo 2: área 10.50, perímetro 13.00
      El de mayor área es el 1
  - in: |-
      2 8
      4 4
    out: |
      Rectángulo 1: área 16.00, perímetro 20.00
      Rectángulo 2: área 16.00, perímetro 16.00
      Tienen la misma área
  - in: |-
      1 1
      1 2
    hidden: true
    out: |
      Rectángulo 1: área 1.00, perímetro 4.00
      Rectángulo 2: área 2.00, perímetro 6.00
      El de mayor área es el 2
  - in: |-
      0.5 0.5
      0.25 1
    hidden: true
    out: |
      Rectángulo 1: área 0.25, perímetro 2.00
      Rectángulo 2: área 0.25, perímetro 2.50
      Tienen la misma área
---

Define el tipo `Rectangulo`, con los campos `base` y `altura` (decimales), y escribe las funciones `double area(Rectangulo r)` y `double perimetro(Rectangulo r)`.

Lee dos rectángulos, cada uno con su base y su altura, y guárdalos en un arreglo. Muestra el área y el perímetro de cada uno con dos decimales, y cuál tiene mayor área.

Con la entrada:

```
3 4
3.5 3
```

La salida es:

```output
Rectángulo 1: área 12.00, perímetro 14.00
Rectángulo 2: área 10.50, perímetro 13.00
El de mayor área es el 1
```

Si las áreas son iguales, la última línea es `Tienen la misma área`.

<!-- plantilla -->
```c
#include <stdio.h>

typedef struct {
    double base;
    double altura;
} Rectangulo;

double area(Rectangulo r) {

}

double perimetro(Rectangulo r) {

}

int main(void) {
    Rectangulo r[2];

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

typedef struct {
    double base;
    double altura;
} Rectangulo;

double area(Rectangulo r) {
    return r.base * r.altura;
}

double perimetro(Rectangulo r) {
    return 2 * (r.base + r.altura);
}

int main(void) {
    Rectangulo r[2];
    for (int i = 0; i < 2; i++) {
        scanf("%lf %lf", &r[i].base, &r[i].altura);
    }
    for (int i = 0; i < 2; i++) {
        printf("Rectángulo %d: área %.2f, perímetro %.2f\n", i + 1, area(r[i]), perimetro(r[i]));
    }
    if (area(r[0]) > area(r[1])) {
        printf("El de mayor área es el 1\n");
    } else if (area(r[1]) > area(r[0])) {
        printf("El de mayor área es el 2\n");
    } else {
        printf("Tienen la misma área\n");
    }
    return 0;
}
```

<!-- explicacion -->
`r[i].base` se lee de izquierda a derecha: el elemento `i` del arreglo, y de ese rectángulo, su campo `base`. Para `scanf` se antepone `&` a todo eso, porque lo que se necesita es la dirección del campo. Las funciones reciben el rectángulo completo, y así su firma dice qué calculan sin depender de cómo se guardaron los datos en `main`.

<!-- pasos -->
1. Escribe las funciones del área y del perímetro a partir de los campos.
2. Lee los dos rectángulos en el arreglo.
3. Recórrelo y muestra los dos valores de cada uno.
4. Compara las áreas: hay tres resultados posibles.

<!-- ojo -->
Se comparan las áreas, no los perímetros, y pueden ser iguales.
