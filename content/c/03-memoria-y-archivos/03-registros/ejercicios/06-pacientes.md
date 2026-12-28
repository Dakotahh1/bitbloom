---
title: Orden de atención en urgencias
difficulty: media
minutes: 12
tags:
  - registros
  - qsort
summary: Ordena a los pacientes por prioridad y, si empatan, por orden de llegada.
hints:
  - Guarda en cada paciente su número de llegada, 1, 2, 3, al leerlo.
  - text: La comparación usa primero la prioridad, de menor a mayor. Si empatan, decide el número de llegada.
    after: 2
  - text: qsort no promete conservar el orden original de los empatados. Por eso el desempate tiene que estar en la comparación.
    after: 3
tests:
  - in: |-
      5
      Ana Perez
      3
      Luis Soto
      1
      Marta Rios
      3
      Jose Vera
      2
      Elena Diaz
      1
    out: |
      1. Luis Soto (prioridad 1)
      2. Elena Diaz (prioridad 1)
      3. Jose Vera (prioridad 2)
      4. Ana Perez (prioridad 3)
      5. Marta Rios (prioridad 3)
  - in: |-
      1
      Tomas Mena
      5
    out: |
      1. Tomas Mena (prioridad 5)
  - in: |-
      6
      Ines Rojas
      2
      Pablo Lagos
      2
      Rosa Vidal
      2
      Hugo Pinto
      1
      Gloria Rey
      2
      Iris Pardo
      1
    hidden: true
    out: |
      1. Hugo Pinto (prioridad 1)
      2. Iris Pardo (prioridad 1)
      3. Ines Rojas (prioridad 2)
      4. Pablo Lagos (prioridad 2)
      5. Rosa Vidal (prioridad 2)
      6. Gloria Rey (prioridad 2)
---

En urgencias, cada paciente recibe una prioridad del 1 (más urgente) al 5. Se atiende primero a los más urgentes y, entre los de igual prioridad, al que llegó antes.

Lee la cantidad de pacientes y, para cada uno en orden de llegada, su nombre (en una línea) y su prioridad en la línea siguiente. Guárdalos en un arreglo dinámico, ordénalos con `qsort` y muestra el orden de atención.

Con la entrada:

```
5
Ana Perez
3
Luis Soto
1
Marta Rios
3
Jose Vera
2
Elena Diaz
1
```

La salida es:

```output
1. Luis Soto (prioridad 1)
2. Elena Diaz (prioridad 1)
3. Jose Vera (prioridad 2)
4. Ana Perez (prioridad 3)
5. Marta Rios (prioridad 3)
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    char nombre[40];
    int prioridad;
    int llegada;
} Paciente;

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

typedef struct {
    char nombre[40];
    int prioridad;
    int llegada;
} Paciente;

int comparar(const void *a, const void *b) {
    const Paciente *p = a;
    const Paciente *q = b;
    if (p->prioridad != q->prioridad) {
        return (p->prioridad < q->prioridad) ? -1 : 1;
    }
    return (p->llegada < q->llegada) ? -1 : 1;
}

int main(void) {
    int n;
    scanf("%d", &n);
    Paciente *fila = malloc(n * sizeof(Paciente));
    if (fila == NULL) {
        printf("Sin memoria\n");
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf(" %39[^\n]", fila[i].nombre);
        scanf("%d", &fila[i].prioridad);
        fila[i].llegada = i + 1;
    }
    qsort(fila, n, sizeof(Paciente), comparar);
    for (int i = 0; i < n; i++) {
        printf("%d. %s (prioridad %d)\n", i + 1, fila[i].nombre, fila[i].prioridad);
    }
    free(fila);
    return 0;
}
```

<!-- explicacion -->
`qsort` no es estable: si dos elementos son iguales para la comparación, puede dejarlos en cualquier orden. Guardar el número de llegada en el struct convierte el "llegó antes" en un dato que la comparación puede usar. Como no hay dos pacientes con el mismo número de llegada, la comparación nunca necesita devolver 0.

<!-- pasos -->
1. Al leer cada paciente, guarda también en qué lugar llegó.
2. En la comparación va antes el más urgente.
3. Si tienen la misma prioridad, va antes el que llegó primero.
4. Ordena y muestra la lista numerada.

<!-- ojo -->
El 1 es lo más urgente. Y si no guardas cuándo llegó cada uno, al ordenar los que empatan pueden cambiar de lugar.

<!-- pregunta -->
```quiz
question: Llegan Ana con prioridad 2, Beto con 1 y Carla con 2. ¿En qué orden se atienden?
options:
  - Ana, Beto, Carla
  - Beto, Carla, Ana
  - Beto, Ana, Carla
answer: 2
explain: Beto es el más urgente. Ana y Carla empatan, y Ana llegó antes.
```
