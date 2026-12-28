---
title: Buscar en un arreglo
minutes: 12
---

Buscar un dato es una de las tareas más comunes de un programa: un RUT en una lista de clientes, un código de producto, una patente. Hay dos formas clásicas de hacerlo.

## Búsqueda lineal

Recorres el arreglo desde el principio y comparas cada elemento con lo que buscas. Si lo encuentras, devuelves su posición. Si llegas al final sin encontrarlo, devuelves un valor que no puede ser una posición, como -1.

```pip
idea: Solo sabes que un valor no está después de revisar todo el arreglo. Por eso el `return -1` va después del ciclo, no adentro.
question: Pones el return -1 en un else dentro del ciclo. ¿Qué pasa si el valor está en la tercera posición?
options:
  - Lo encuentra igual
  - Responde que no está
  - El programa no termina
answer: 1
explain: La primera posición no coincide, entra al else y devuelve -1 sin mirar las demás.
```

```c run
#include <stdio.h>

int buscar(int v[], int n, int valor) {
    for (int i = 0; i < n; i++) {
        if (v[i] == valor) {
            return i;
        }
    }
    return -1;
}

int main(void) {
    int codigos[6] = {305, 112, 870, 455, 120, 999};
    int pos = buscar(codigos, 6, 455);
    if (pos != -1) {
        printf("Está en el índice %d\n", pos);
    } else {
        printf("No está\n");
    }
    return 0;
}
```

Funciona con cualquier arreglo, ordenado o no. Su problema es que, en el peor caso, revisa todos los elementos: con un millón de datos, un millón de comparaciones.

## Búsqueda binaria

Si el arreglo está **ordenado**, se puede hacer algo mucho mejor. Es lo mismo que haces al buscar una palabra en un diccionario: abres al medio, ves si la palabra está antes o después, y descartas la mitad que no sirve.

```c run
#include <stdio.h>

int busquedaBinaria(int v[], int n, int valor) {
    int izq = 0, der = n - 1;
    while (izq <= der) {
        int medio = (izq + der) / 2;
        if (v[medio] == valor) {
            return medio;
        } else if (v[medio] < valor) {
            izq = medio + 1;
        } else {
            der = medio - 1;
        }
    }
    return -1;
}

int main(void) {
    int v[10] = {3, 8, 15, 21, 34, 40, 52, 67, 80, 95};
    printf("%d\n", busquedaBinaria(v, 10, 52));
    printf("%d\n", busquedaBinaria(v, 10, 50));
    return 0;
}
```

`izq` y `der` marcan la zona donde todavía puede estar el valor. Cada vuelta compara con el elemento del medio y achica la zona a la mitad. Cuando `izq` pasa a `der`, la zona quedó vacía y el valor no está.

| Datos | Lineal (peor caso) | Binaria (peor caso) |
| --- | --- | --- |
| 1.000 | 1.000 comparaciones | 10 comparaciones |
| 1.000.000 | 1.000.000 comparaciones | 20 comparaciones |

> [!IMPORTANT]
> La búsqueda binaria solo funciona si el arreglo está ordenado. Sobre datos desordenados da resultados equivocados sin avisar.

```pip
idea: "La búsqueda binaria confía en el orden: con datos desordenados descarta la mitad equivocada y no avisa."
question: El arreglo es {8, 3, 10, 1}, sin ordenar. ¿Qué responde la búsqueda binaria si buscas el 8?
options:
  - La posición 0
  - Que no está
  - Un error al compilar
answer: 1
explain: Primero mira el 3. Como 8 es mayor, descarta todo lo que está a la izquierda, justo donde estaba.
```

```quiz
question: En la búsqueda binaria, si v[medio] es menor que el valor buscado, ¿qué se hace?
options:
  - "der = medio - 1"
  - "izq = medio + 1"
  - "Se devuelve -1"
answer: 1
explain: "Si el elemento del medio es menor, el valor solo puede estar a la derecha, así que la zona empieza en medio + 1."
```
