---
title: Agenda ordenada
difficulty: media
minutes: 12
tags:
  - structs
  - malloc
  - qsort
  - strcmp
summary: Guarda contactos en un arreglo dinámico y muéstralos en orden alfabético.
hints:
  - Pide memoria para n contactos con malloc(n * sizeof(Contacto)).
  - text: La función de comparación devuelve strcmp de los dos nombres.
    after: 2
tests:
  - in: |-
      4
      Valentina 912345678
      Andres 987654321
      Camila 955501234
      Bastian 933210987
    out: |
      Andres 987654321
      Bastian 933210987
      Camila 955501234
      Valentina 912345678
  - in: |-
      1
      Unico 900000000
    out: |
      Unico 900000000
  - in: |-
      5
      zeta 1
      Alfa 2
      beta 3
      Gamma 4
      alfa 5
    hidden: true
    out: |
      Alfa 2
      Gamma 4
      alfa 5
      beta 3
      zeta 1
---

Lee la cantidad de contactos `n` y después, en cada línea, un nombre (una palabra, máximo 30 letras) y un teléfono (9 dígitos, guárdalo como texto). Guárdalos en un arreglo pedido con `malloc`, ordénalos alfabéticamente por nombre con `qsort` y muéstralos.

Con la entrada:

```
4
Valentina 912345678
Andres 987654321
Camila 955501234
Bastian 933210987
```

La salida es:

```output
Andres 987654321
Bastian 933210987
Camila 955501234
Valentina 912345678
```

El orden es el de `strcmp`, así que las mayúsculas van antes que las minúsculas.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char nombre[31];
    char telefono[10];
} Contacto;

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
    char nombre[31];
    char telefono[10];
} Contacto;

int porNombre(const void *a, const void *b) {
    const Contacto *x = a;
    const Contacto *y = b;
    return strcmp(x->nombre, y->nombre);
}

int main(void) {
    int n;
    scanf("%d", &n);
    Contacto *agenda = malloc(n * sizeof(Contacto));
    if (agenda == NULL) return 1;

    for (int i = 0; i < n; i++) {
        scanf("%30s %9s", agenda[i].nombre, agenda[i].telefono);
    }
    qsort(agenda, n, sizeof(Contacto), porNombre);
    for (int i = 0; i < n; i++) {
        printf("%s %s\n", agenda[i].nombre, agenda[i].telefono);
    }
    free(agenda);
    return 0;
}
```

<!-- explicacion -->
Guardar el teléfono como texto es una buena decisión: no se hacen cuentas con él y puede empezar con 0, que un número perdería. Además, con el código del país ya no cabría en un `int`. Los límites `%30s` y `%9s` protegen los arreglos de entradas demasiado largas.

<!-- pasos -->
1. Pide memoria para la cantidad de contactos que se lee.
2. Lee cada nombre y su teléfono en un elemento del arreglo.
3. Escribe una función de comparación con el orden alfabético de los nombres.
4. Ordena, muestra un contacto por línea y libera la memoria.

<!-- ojo -->
Con un teléfono no se hacen cuentas. Relee cómo propone guardarlo el enunciado.

<!-- pregunta -->
```quiz
question: Los nombres son Zoe, ana y Bruno. ¿En qué orden salen?
options:
  - ana, Bruno, Zoe
  - Bruno, Zoe, ana
  - Zoe, ana, Bruno
answer: 1
explain: Para strcmp las mayúsculas van antes que las minúsculas, así que ana queda al final.
```
