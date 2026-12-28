---
title: Crecer y achicar
difficulty: media
minutes: 15
tags:
  - arreglos
  - realloc
summary: Haz que un arreglo dinámico se duplique al llenarse y se reduzca a la mitad cuando queda casi vacío.
hints:
  - agregar llama a redimensionar con el doble de la capacidad cuando tamano == capacidad, antes de escribir el dato.
  - text: sacar devuelve 0 si está vacío. Si no, resta 1 a tamano y lee datos[tamano]. Después, si la capacidad es mayor que 1 y tamano <= capacidad / 4, reduce la capacidad a la mitad.
    after: 2
tests:
  - in: |-
      AGREGAR 1
      AGREGAR 2
      AGREGAR 3
      AGREGAR 4
      AGREGAR 5
      SACAR
      SACAR
      SACAR
      SACAR
      SACAR
      SACAR
    out: |
      Capacidad 1 -> 2
      Capacidad 2 -> 4
      Capacidad 4 -> 8
      Sale 5
      Sale 4
      Sale 3
      Capacidad 8 -> 4
      Sale 2
      Capacidad 4 -> 2
      Sale 1
      Capacidad 2 -> 1
      Vacio
  - in: |-
      AGREGAR 7
      AGREGAR 8
      AGREGAR 9
      SACAR
      AGREGAR 10
      SACAR
      AGREGAR 11
    out: |
      Capacidad 1 -> 2
      Capacidad 2 -> 4
      Sale 9
      Sale 10
  - in: |-
      SACAR
      AGREGAR 1
      SACAR
      AGREGAR 2
      AGREGAR 3
      SACAR
      SACAR
      SACAR
    hidden: true
    out: |
      Vacio
      Sale 1
      Capacidad 1 -> 2
      Sale 3
      Sale 2
      Capacidad 2 -> 1
      Vacio
---

Un arreglo dinámico que solo crece desperdicia memoria si después se vacía. Completa `agregar` y `sacar`, que trabajan al final del arreglo:

- `agregar`: si el arreglo está lleno, duplica la capacidad antes de escribir.
- `sacar`: si está vacío devuelve 0. Si no, saca el último dato. Después, si la capacidad es mayor que 1 y quedan a lo más un cuarto de la capacidad en datos, reduce la capacidad a la mitad.

¿Por qué un cuarto y no la mitad? Si se achicara al quedar a la mitad, un arreglo lleno que alterna `agregar` y `sacar` crecería y se achicaría en cada operación, copiando todo cada vez.

Para cambiar la capacidad usa `redimensionar`, que ya está hecha. `main` empieza con capacidad 1, lee comandos `AGREGAR x` y `SACAR`, y avisa cada vez que la capacidad cambia. Con la entrada:

```
AGREGAR 1
AGREGAR 2
AGREGAR 3
AGREGAR 4
AGREGAR 5
SACAR
SACAR
SACAR
SACAR
SACAR
SACAR
```

La salida es:

```output
Capacidad 1 -> 2
Capacidad 2 -> 4
Capacidad 4 -> 8
Sale 5
Sale 4
Sale 3
Capacidad 8 -> 4
Sale 2
Capacidad 4 -> 2
Sale 1
Capacidad 2 -> 1
Vacio
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int *datos;
    int tamano;
    int capacidad;
} Arreglo;

void redimensionar(Arreglo *A, int nuevaCapacidad) {
    int *nuevo = realloc(A->datos, nuevaCapacidad * sizeof(int));
    if (nuevo == NULL) {
        exit(1);
    }
    A->datos = nuevo;
    A->capacidad = nuevaCapacidad;
}

void agregar(Arreglo *A, int x) {
}

int sacar(Arreglo *A, int *x) {
    return 0;
}

int main(void) {
    Arreglo A;
    A.capacidad = 1;
    A.tamano = 0;
    A.datos = malloc(sizeof(int));

    char comando[20];
    int x;
    while (scanf("%19s", comando) == 1) {
        int antes = A.capacidad;
        if (strcmp(comando, "AGREGAR") == 0) {
            scanf("%d", &x);
            agregar(&A, x);
        } else if (sacar(&A, &x)) {
            printf("Sale %d\n", x);
        } else {
            printf("Vacio\n");
        }
        if (A.capacidad != antes) {
            printf("Capacidad %d -> %d\n", antes, A.capacidad);
        }
    }
    free(A.datos);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int *datos;
    int tamano;
    int capacidad;
} Arreglo;

void redimensionar(Arreglo *A, int nuevaCapacidad) {
    int *nuevo = realloc(A->datos, nuevaCapacidad * sizeof(int));
    if (nuevo == NULL) {
        exit(1);
    }
    A->datos = nuevo;
    A->capacidad = nuevaCapacidad;
}

void agregar(Arreglo *A, int x) {
    if (A->tamano == A->capacidad) {
        redimensionar(A, 2 * A->capacidad);
    }
    A->datos[A->tamano] = x;
    A->tamano++;
}

int sacar(Arreglo *A, int *x) {
    if (A->tamano == 0) {
        return 0;
    }
    A->tamano--;
    *x = A->datos[A->tamano];
    if (A->capacidad > 1 && A->tamano <= A->capacidad / 4) {
        redimensionar(A, A->capacidad / 2);
    }
    return 1;
}

int main(void) {
    Arreglo A;
    A.capacidad = 1;
    A.tamano = 0;
    A.datos = malloc(sizeof(int));

    char comando[20];
    int x;
    while (scanf("%19s", comando) == 1) {
        int antes = A.capacidad;
        if (strcmp(comando, "AGREGAR") == 0) {
            scanf("%d", &x);
            agregar(&A, x);
        } else if (sacar(&A, &x)) {
            printf("Sale %d\n", x);
        } else {
            printf("Vacio\n");
        }
        if (A.capacidad != antes) {
            printf("Capacidad %d -> %d\n", antes, A.capacidad);
        }
    }
    free(A.datos);
    return 0;
}
```

<!-- explicacion -->
Después de achicar a la mitad, el arreglo queda lleno hasta la mitad: si `tamano` era un cuarto de la capacidad vieja, es la mitad de la nueva. Desde ahí hacen falta muchos `agregar` para volver a crecer y muchos `sacar` para volver a achicar, así que las copias caras siguen siendo escasas.

Con la regla de la mitad, el segundo ejemplo cambiaría de capacidad en casi cada comando: cada `SACAR` dejaría 2 datos en capacidad 4 y achicaría a 2, y el `AGREGAR` siguiente volvería a crecer a 4, copiando todo cada vez. Con la regla del cuarto, la capacidad se queda en 4.

<!-- pasos -->
1. Al agregar, si el tamaño llegó a la capacidad, pide el doble. Después escribe y suma uno.
2. Al sacar, si no hay datos, avisa y termina.
3. Si hay, resta uno al tamaño y toma el dato que quedó afuera.
4. Recién ahí decide si hay que reducir la capacidad.

<!-- ojo -->
Para achicar se cuentan los datos que quedan después de sacar, y no los que había.
