---
title: Arreglos y funciones
minutes: 12
---

Para pasar un arreglo a una función se escribe el parámetro con corchetes vacíos. Como la función no puede saber por sí sola cuántos elementos tiene, el tamaño se pasa en otro parámetro:

```c run
#include <stdio.h>

int mayor(int v[], int n) {
    int max = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] > max) {
            max = v[i];
        }
    }
    return max;
}

int main(void) {
    int puntajes[6] = {45, 80, 12, 99, 63, 80};
    printf("Puntaje máximo: %d\n", mayor(puntajes, 6));
    return 0;
}
```

Fíjate en que `max` parte con el primer elemento y no con 0. Si todos los valores fueran negativos, partir en 0 daría un resultado equivocado.

## Los arreglos no se copian

Con variables normales, la función recibe una copia. Con arreglos no: la función recibe la dirección del primer elemento, así que trabaja sobre el arreglo original. Si lo modifica, el cambio se nota afuera.

```c run
#include <stdio.h>

void duplicar(int v[], int n) {
    for (int i = 0; i < n; i++) {
        v[i] = v[i] * 2;
    }
}

void mostrar(int v[], int n) {
    for (int i = 0; i < n; i++) {
        printf("%d ", v[i]);
    }
    printf("\n");
}

int main(void) {
    int datos[4] = {1, 2, 3, 4};
    duplicar(datos, 4);
    mostrar(datos, 4);
    return 0;
}
```

Esto es lo que conecta arreglos y punteros: el nombre de un arreglo, usado en una expresión, es la dirección de su primer elemento.

## Patrones que vas a usar siempre

| Problema | Idea |
| --- | --- |
| Suma o promedio | acumulador que recorre todo el arreglo |
| Máximo o mínimo | partir con `v[0]` y comparar con el resto |
| Contar los que cumplen algo | contador y un `if` dentro del ciclo |
| Buscar un valor | recorrer hasta encontrarlo y guardar la posición |

```quiz
question: Si una función recibe int v[] y hace v[0] = 99, ¿qué pasa con el arreglo original?
options:
  - "No cambia, la función trabaja con una copia"
  - "Su primer elemento pasa a valer 99"
  - "El programa no compila"
answer: 1
explain: "Los arreglos se pasan como la dirección de su primer elemento, así que la función modifica el arreglo original."
```
