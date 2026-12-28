---
title: Registro de mascotas
difficulty: facil
minutes: 10
tags:
  - registros
  - malloc
summary: Guarda mascotas en un arreglo dinámico de structs y muestra la mayor y la edad promedio.
hints:
  - Pide memoria para n mascotas con malloc(n * sizeof(Mascota)).
  - text: 'El nombre puede tener espacios: léelo con scanf(" %29[^\n]", ...). La especie es una sola palabra y va con %19s.'
    after: 2
tests:
  - in: |-
      3
      Don Gato
      gato 12
      Firulais
      perro 5
      Mota de Algodon
      conejo 3
    out: |
      Mayor: Don Gato (gato, 12 años)
      Edad promedio: 6.7
  - in: |-
      1
      Pepe
      loro 40
    out: |
      Mayor: Pepe (loro, 40 años)
      Edad promedio: 40.0
  - in: |-
      2
      Luna
      gata 7
      Sol
      perro 7
    hidden: true
    out: |
      Mayor: Luna (gata, 7 años)
      Edad promedio: 7.0
  - in: |-
      5
      Copito de Nieve
      conejo 2
      Rex
      perro 9
      Nemo
      pez 1
      Lola la Grande
      tortuga 30
      Michi
      gato 4
    hidden: true
    out: |
      Mayor: Lola la Grande (tortuga, 30 años)
      Edad promedio: 9.2
---

Una veterinaria registra sus pacientes. Lee la cantidad de mascotas y, para cada una, su nombre (en una línea, puede tener espacios) y en la línea siguiente su especie (una palabra) y su edad. Guárdalas en un arreglo dinámico de `Mascota`.

Muestra la mascota de más edad, con su especie y su edad, y la edad promedio con un decimal. Si varias tienen la mayor edad, muestra la primera.

Con la entrada:

```
3
Don Gato
gato 12
Firulais
perro 5
Mota de Algodon
conejo 3
```

La salida es:

```output
Mayor: Don Gato (gato, 12 años)
Edad promedio: 6.7
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    char nombre[30];
    char especie[20];
    int edad;
} Mascota;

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

typedef struct {
    char nombre[30];
    char especie[20];
    int edad;
} Mascota;

int main(void) {
    int n;
    scanf("%d", &n);
    Mascota *m = malloc(n * sizeof(Mascota));
    if (m == NULL) {
        printf("Sin memoria\n");
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf(" %29[^\n]", m[i].nombre);
        scanf("%19s %d", m[i].especie, &m[i].edad);
    }
    int mayor = 0;
    int suma = 0;
    for (int i = 0; i < n; i++) {
        suma += m[i].edad;
        if (m[i].edad > m[mayor].edad) {
            mayor = i;
        }
    }
    printf("Mayor: %s (%s, %d años)\n", m[mayor].nombre, m[mayor].especie, m[mayor].edad);
    printf("Edad promedio: %.1f\n", (double)suma / n);
    free(m);
    return 0;
}
```

<!-- explicacion -->
Como la cantidad de mascotas se conoce recién al ejecutar, el arreglo se pide con `malloc` del tamaño justo y se usa igual que uno normal, con `m[i].campo`. El espacio al comienzo de `" %29[^\n]"` salta el salto de línea que quedó pendiente de la lectura anterior. Guardar la posición de la mayor, y no solo su edad, permite mostrar después todos sus datos.

<!-- pasos -->
1. Pide memoria para la cantidad de mascotas.
2. Lee el nombre completo, con sus espacios, y después la especie y la edad.
3. Recorre el arreglo sumando las edades y recordando la posición de la mayor.
4. Muestra los datos de esa mascota y el promedio con un decimal.

<!-- ojo -->
El nombre puede tener espacios, y el promedio lleva un decimal.

<!-- pregunta -->
```quiz
question: Luna y Max tienen 12 años, la mayor edad, y Luna se leyó primero. ¿Quién se muestra?
options:
  - Luna
  - Max
  - Los dos
answer: 0
explain: Si varias tienen la mayor edad, se muestra la primera.
```
