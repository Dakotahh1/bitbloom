---
title: Conteo de votos
difficulty: dificil
minutes: 20
tags:
  - registros
  - realloc
summary: Cuenta votos por nombre en un arreglo de candidatos que crece con realloc y ordena los resultados.
hints:
  - Por cada voto, busca el nombre entre los candidatos que ya tienes con strcmp. Si no está, agrégalo con 0 votos.
  - text: Parte con capacidad para 2 candidatos. Cuando el arreglo se llene, duplica su capacidad con realloc, guardando el resultado en otro puntero antes de reemplazar.
    after: 2
  - text: Ordena con qsort por votos de mayor a menor y, si empatan, por nombre. Hay empate en el primer lugar si los dos primeros tienen los mismos votos.
    after: 3
tests:
  - in: |-
      Pedro Lillo
      Ana Rojas
      Sofia Mena
      Ana Rojas
      Pedro Lillo
      Ana Rojas
      Sofia Mena
      FIN
    out: |
      Ana Rojas: 3
      Pedro Lillo: 2
      Sofia Mena: 2
      Ganador: Ana Rojas
  - in: |-
      Luis
      Maria
      FIN
    out: |
      Luis: 1
      Maria: 1
      Hay empate en el primer lugar
  - in: |-
      Solo Uno
      FIN
    hidden: true
    out: |
      Solo Uno: 1
      Ganador: Solo Uno
  - in: FIN
    hidden: true
    out: |
      No hubo votos
  - in: |-
      E
      D
      C
      B
      A
      C
      E
      E
      FIN
    hidden: true
    out: |
      E: 3
      C: 2
      A: 1
      B: 1
      D: 1
      Ganador: E
---

En una elección, cada línea de la entrada es un voto con el nombre de un candidato, y la última línea es `FIN`. No se sabe de antemano cuántos candidatos hay.

Guarda los candidatos en un arreglo dinámico que parta con capacidad para 2 y se duplique con `realloc` cada vez que se llene. Al terminar, muestra los resultados de más a menos votos (si empatan, por nombre en orden alfabético) y el ganador. Si los dos primeros empatan, muestra `Hay empate en el primer lugar`, y si no llegó ningún voto, `No hubo votos`.

Con la entrada:

```
Pedro Lillo
Ana Rojas
Sofia Mena
Ana Rojas
Pedro Lillo
Ana Rojas
Sofia Mena
FIN
```

La salida es:

```output
Ana Rojas: 3
Pedro Lillo: 2
Sofia Mena: 2
Ganador: Ana Rojas
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char nombre[40];
    int votos;
} Candidato;

int comparar(const void *a, const void *b) {

}

int main(void) {
    int capacidad = 2, cantidad = 0;
    char voto[40];

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char nombre[40];
    int votos;
} Candidato;

int comparar(const void *a, const void *b) {
    const Candidato *p = a;
    const Candidato *q = b;
    if (p->votos != q->votos) {
        return (p->votos > q->votos) ? -1 : 1;
    }
    return strcmp(p->nombre, q->nombre);
}

int main(void) {
    int capacidad = 2, cantidad = 0;
    char voto[40];
    Candidato *c = malloc(capacidad * sizeof(Candidato));
    if (c == NULL) {
        printf("Sin memoria\n");
        return 1;
    }
    scanf(" %39[^\n]", voto);
    while (strcmp(voto, "FIN") != 0) {
        int pos = -1;
        for (int i = 0; i < cantidad && pos == -1; i++) {
            if (strcmp(c[i].nombre, voto) == 0) {
                pos = i;
            }
        }
        if (pos == -1) {
            if (cantidad == capacidad) {
                Candidato *mas = realloc(c, 2 * capacidad * sizeof(Candidato));
                if (mas == NULL) {
                    printf("Sin memoria\n");
                    free(c);
                    return 1;
                }
                c = mas;
                capacidad *= 2;
            }
            strcpy(c[cantidad].nombre, voto);
            c[cantidad].votos = 0;
            pos = cantidad;
            cantidad++;
        }
        c[pos].votos++;
        scanf(" %39[^\n]", voto);
    }
    if (cantidad == 0) {
        printf("No hubo votos\n");
    } else {
        qsort(c, cantidad, sizeof(Candidato), comparar);
        for (int i = 0; i < cantidad; i++) {
            printf("%s: %d\n", c[i].nombre, c[i].votos);
        }
        if (cantidad > 1 && c[0].votos == c[1].votos) {
            printf("Hay empate en el primer lugar\n");
        } else {
            printf("Ganador: %s\n", c[0].nombre);
        }
    }
    free(c);
    return 0;
}
```

<!-- explicacion -->
El arreglo crece solo cuando aparece un candidato nuevo y ya no hay espacio. `realloc` puede mover el bloque a otra dirección, por eso su resultado se guarda primero en `mas`: si falla, `c` sigue apuntando a los datos y se pueden liberar. Después de ordenar, el empate en el primer lugar se reconoce mirando solo las dos primeras posiciones, porque nadie puede tener más votos que el primero.

<!-- pasos -->
1. Lee un nombre y repite mientras no sea el que marca el final.
2. Busca ese candidato entre los que ya tienes.
3. Si no está, agrégalo con cero votos. Si el arreglo está lleno, duplícalo antes.
4. Súmale un voto y lee el siguiente nombre.
5. Al terminar, ordena por votos y, si empatan, por nombre.
6. Muestra los resultados y revisa si los dos primeros quedaron iguales.

<!-- ojo -->
Puede no llegar ningún voto, y puede haber un solo candidato, sin nadie con quien empatar.
