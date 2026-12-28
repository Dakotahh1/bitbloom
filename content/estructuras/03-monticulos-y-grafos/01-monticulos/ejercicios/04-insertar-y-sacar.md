---
title: Insertar y sacar
difficulty: media
minutes: 25
tags:
  - montículo
  - arreglos
summary: Implementa un montículo de máximos en un arreglo, con subir, bajar, insertar y sacar el máximo.
hints:
  - insertar deja x en la posición n, aumenta n y sube ese dato. sacarMaximo guarda a[0], pone el último dato en la posición 0, achica n y baja ese dato.
  - text: n se pasa por referencia porque insertar y sacarMaximo lo cambian. Dentro de ellas, usa *n.
    after: 2
  - text: En bajar, elige primero el hijo mayor, y el derecho solo si es estrictamente mayor que el izquierdo. Si el dato es mayor o igual que ese hijo, ya no baja.
    after: 3
tests:
  - in: |-
      INSERTAR 15
      INSERTAR 40
      INSERTAR 25
      INSERTAR 40
      INSERTAR 10
      INSERTAR 35
      MOSTRAR
      SACAR
      MOSTRAR
      SACAR
      MOSTRAR
      SACAR
      SACAR
      SACAR
      SACAR
      SACAR
      MOSTRAR
    out: |
      Monticulo: 40 40 35 15 10 25
      Saco 40
      Monticulo: 40 25 35 15 10
      Saco 40
      Monticulo: 35 25 10 15
      Saco 35
      Saco 25
      Saco 15
      Saco 10
      Vacio
      Monticulo: vacio
  - in: |-
      INSERTAR 50
      INSERTAR 30
      INSERTAR 30
      INSERTAR 10
      SACAR
      MOSTRAR
    out: |
      Saco 50
      Monticulo: 30 10 30
  - in: |-
      SACAR
      INSERTAR 5
      INSERTAR 5
      INSERTAR 9
      INSERTAR 1
      INSERTAR 9
      INSERTAR 7
      INSERTAR 3
      MOSTRAR
      SACAR
      SACAR
      MOSTRAR
      INSERTAR 8
      INSERTAR 2
      MOSTRAR
      SACAR
      SACAR
      SACAR
      MOSTRAR
    hidden: true
    out: |
      Vacio
      Monticulo: 9 9 7 1 5 5 3
      Saco 9
      Saco 9
      Monticulo: 7 5 5 1 3
      Monticulo: 8 5 7 1 3 5 2
      Saco 8
      Saco 7
      Saco 5
      Monticulo: 5 3 2 1
---

Escribe un montículo de máximos sobre un arreglo, con las funciones de la lección:

- `subir(a, i)`: sube el dato de la posición `i` mientras sea **mayor** que su padre.
- `bajar(a, n, i)`: baja el dato de la posición `i` mientras algún hijo sea mayor que él, intercambiándolo con el mayor de sus hijos. Si los dos hijos son iguales, baja por el izquierdo.
- `insertar(a, &n, x)` y `sacarMaximo(a, &n)`, que usan las dos anteriores.

`main` lee los comandos `INSERTAR x`, `SACAR`, que muestra `Saco x` o `Vacio`, y `MOSTRAR`, que muestra el arreglo.

Con la entrada:

```
INSERTAR 15
INSERTAR 40
INSERTAR 25
INSERTAR 40
INSERTAR 10
INSERTAR 35
MOSTRAR
SACAR
MOSTRAR
SACAR
MOSTRAR
SACAR
SACAR
SACAR
SACAR
SACAR
MOSTRAR
```

La salida es:

```output
Monticulo: 40 40 35 15 10 25
Saco 40
Monticulo: 40 25 35 15 10
Saco 40
Monticulo: 35 25 10 15
Saco 35
Saco 25
Saco 15
Saco 10
Vacio
Monticulo: vacio
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>

#define MAX 1000

void intercambiar(int *a, int i, int j) {
    int t = a[i];
    a[i] = a[j];
    a[j] = t;
}

/* Sube el dato de la posición i mientras sea mayor que su padre. */
void subir(int *a, int i) {
}

/* Baja el dato de la posición i mientras algún hijo sea mayor. */
void bajar(int *a, int n, int i) {
}

void insertar(int *a, int *n, int x) {
}

int sacarMaximo(int *a, int *n) {
    return 0;
}

int main(void) {
    int a[MAX];
    int n = 0;
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "INSERTAR") == 0) {
            int x;
            scanf("%d", &x);
            insertar(a, &n, x);
        } else if (strcmp(comando, "SACAR") == 0) {
            if (n == 0) {
                printf("Vacio\n");
            } else {
                printf("Saco %d\n", sacarMaximo(a, &n));
            }
        } else {
            printf("Monticulo:");
            if (n == 0) {
                printf(" vacio");
            }
            for (int i = 0; i < n; i++) {
                printf(" %d", a[i]);
            }
            printf("\n");
        }
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>

#define MAX 1000

void intercambiar(int *a, int i, int j) {
    int t = a[i];
    a[i] = a[j];
    a[j] = t;
}

/* Sube el dato de la posición i mientras sea mayor que su padre. */
void subir(int *a, int i) {
    while (i > 0 && a[(i - 1) / 2] < a[i]) {
        intercambiar(a, i, (i - 1) / 2);
        i = (i - 1) / 2;
    }
}

/* Baja el dato de la posición i mientras algún hijo sea mayor. */
void bajar(int *a, int n, int i) {
    while (2 * i + 1 < n) {
        int mayor = 2 * i + 1;
        if (mayor + 1 < n && a[mayor + 1] > a[mayor]) {
            mayor++;
        }
        if (a[i] >= a[mayor]) {
            return;
        }
        intercambiar(a, i, mayor);
        i = mayor;
    }
}

void insertar(int *a, int *n, int x) {
    a[*n] = x;
    (*n)++;
    subir(a, *n - 1);
}

int sacarMaximo(int *a, int *n) {
    int maximo = a[0];
    (*n)--;
    a[0] = a[*n];
    bajar(a, *n, 0);
    return maximo;
}

int main(void) {
    int a[MAX];
    int n = 0;
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "INSERTAR") == 0) {
            int x;
            scanf("%d", &x);
            insertar(a, &n, x);
        } else if (strcmp(comando, "SACAR") == 0) {
            if (n == 0) {
                printf("Vacio\n");
            } else {
                printf("Saco %d\n", sacarMaximo(a, &n));
            }
        } else {
            printf("Monticulo:");
            if (n == 0) {
                printf(" vacio");
            }
            for (int i = 0; i < n; i++) {
                printf(" %d", a[i]);
            }
            printf("\n");
        }
    }
    return 0;
}
```

<!-- explicacion -->
Insertar pone el dato al final, que es la única posición que mantiene el árbol completo, y lo sube hasta su lugar. Sacar deja un hueco en la raíz, que se llena con el último dato para que el árbol siga completo, y ese dato baja hasta su lugar. Las dos operaciones recorren a lo más la altura del árbol, así que cuestan O(log n).

En la prueba con dos 30, el 10 llega a la raíz y sus dos hijos valen 30. Baja por el izquierdo porque el derecho no es estrictamente mayor, y por eso queda `30 10 30`.

<!-- pasos -->
1. Subir: mientras no sea la raíz y sea mayor que su padre, cámbialo con él y sigue desde esa posición.
2. Bajar: mientras tenga algún hijo, elige el mayor de los dos.
3. Si ese hijo no es mayor que el dato, detente. Si lo es, cámbialos y sigue desde ahí.
4. Insertar pone el dato al final, aumenta la cantidad y lo sube.
5. Sacar guarda la raíz, pone ahí el último dato, reduce la cantidad y lo baja.

<!-- ojo -->
Un nodo puede tener hijo izquierdo y no derecho. Revisa que exista antes de compararlo.
