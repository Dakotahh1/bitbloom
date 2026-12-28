---
title: Directorio de anexos
difficulty: media
minutes: 15
tags:
  - structs
  - qsort
  - bsearch
  - strcmp
summary: Ordena un directorio por nombre y responde consultas de anexos con bsearch.
hints:
  - Ordena el directorio con qsort usando strcmp sobre los nombres, y usa la misma función en bsearch.
  - text: Para cada consulta, copia el nombre buscado en un struct clave con strcpy, o léelo directamente en clave.nombre.
    after: 2
tests:
  - in: |-
      4
      Contabilidad 210
      Biblioteca 115
      Rectoria 100
      Informatica 340
      3
      Informatica Casino Biblioteca
    out: |
      Informatica: 340
      Casino: Sin registro
      Biblioteca: 115
  - in: |-
      1
      Porteria 1
      1
      porteria
    out: |
      porteria: Sin registro
  - in: |-
      5
      E 5
      D 4
      C 3
      B 2
      A 1
      5
      A B C D E
    hidden: true
    out: |
      A: 1
      B: 2
      C: 3
      D: 4
      E: 5
---

Una universidad tiene un directorio de anexos telefónicos. Lee la cantidad de oficinas `n` (máximo 1000) y luego el nombre (una palabra) y el anexo de cada una. Después lee la cantidad de consultas `q` y los nombres consultados.

Para cada consulta muestra el anexo o `Sin registro` si la oficina no existe. Las mayúsculas importan: `porteria` no es lo mismo que `Porteria`.

Con la entrada:

```
4
Contabilidad 210
Biblioteca 115
Rectoria 100
Informatica 340
3
Informatica Casino Biblioteca
```

La salida es:

```output
Informatica: 340
Casino: Sin registro
Biblioteca: 115
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char nombre[31];
    int anexo;
} Oficina;

int main(void) {
    int n, q;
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
    int anexo;
} Oficina;

int porNombre(const void *a, const void *b) {
    const Oficina *x = a;
    const Oficina *y = b;
    return strcmp(x->nombre, y->nombre);
}

int main(void) {
    int n, q;
    scanf("%d", &n);
    Oficina *dir = malloc(n * sizeof(Oficina));
    if (dir == NULL) return 1;
    for (int i = 0; i < n; i++) {
        scanf("%30s %d", dir[i].nombre, &dir[i].anexo);
    }
    qsort(dir, n, sizeof(Oficina), porNombre);

    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        Oficina clave;
        scanf("%30s", clave.nombre);
        Oficina *o = bsearch(&clave, dir, n, sizeof(Oficina), porNombre);
        if (o == NULL) {
            printf("%s: Sin registro\n", clave.nombre);
        } else {
            printf("%s: %d\n", clave.nombre, o->anexo);
        }
    }
    free(dir);
    return 0;
}
```

<!-- explicacion -->
Es el mismo esquema de ordenar una vez y buscar muchas veces, ahora con texto. La clave se lee directamente en `clave.nombre`, así no hace falta `strcpy`. Como `strcmp` distingue mayúsculas, `porteria` no encuentra a `Porteria`.

<!-- pasos -->
1. Lee las oficinas en un arreglo dinámico y ordénalas por nombre.
2. Para cada consulta, arma una oficina que solo tenga el nombre buscado.
3. Búscala con la misma función de comparación con que ordenaste.
4. Muestra su anexo o avisa que no hay registro.
5. Al terminar, libera la memoria.

<!-- ojo -->
Las mayúsculas importan, y las respuestas salen en el orden de las consultas.
