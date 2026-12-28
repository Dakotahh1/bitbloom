---
title: Algoritmos de ordenamiento
minutes: 16
---

Ordenar datos sirve para mostrarlos mejor y, como viste, para buscar más rápido. Hay muchos algoritmos de ordenamiento. Estos tres son los que se estudian primero, porque son fáciles de seguir a mano.

## Burbuja

Recorre el arreglo comparando cada par de vecinos. Si están en el orden incorrecto, los intercambia. Después de la primera pasada, el mayor quedó al final, como una burbuja que sube. Se repite hasta que todo está en orden.

```c run
#include <stdio.h>

void burbuja(int v[], int n) {
    for (int pasada = 0; pasada < n - 1; pasada++) {
        for (int i = 0; i < n - 1 - pasada; i++) {
            if (v[i] > v[i + 1]) {
                int aux = v[i];
                v[i] = v[i + 1];
                v[i + 1] = aux;
            }
        }
    }
}

int main(void) {
    int v[6] = {29, 10, 14, 37, 13, 5};
    burbuja(v, 6);
    for (int i = 0; i < 6; i++) {
        printf("%d ", v[i]);
    }
    printf("\n");
    return 0;
}
```

El ciclo interno llega hasta `n - 1 - pasada` porque los últimos elementos ya están en su lugar después de cada pasada.

```pip
idea: "Para intercambiar dos valores hace falta una variable auxiliar: si copias uno sobre el otro, el primero se pierde."
question: a vale 3 y b vale 7. Haces a = b; y después b = a;. ¿Cuánto valen?
options:
  - a vale 7 y b vale 3
  - Las dos valen 7
  - Las dos valen 3
answer: 1
explain: La primera línea borra el 3 antes de que alguien lo guarde.
```

## Selección

Busca el menor de todo el arreglo y lo pone en la posición 0. Después busca el menor del resto y lo pone en la posición 1, y así sucesivamente.

```c
void seleccion(int v[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int posMenor = i;
        for (int j = i + 1; j < n; j++) {
            if (v[j] < v[posMenor]) {
                posMenor = j;
            }
        }
        int aux = v[i];
        v[i] = v[posMenor];
        v[posMenor] = aux;
    }
}
```

Hace pocos intercambios, uno por posición, aunque siempre recorre todo lo que falta.

## Inserción

Es como ordenar las cartas de una mano: tomas una carta y la desplazas hacia la izquierda hasta que quede en su lugar entre las que ya ordenaste.

```c
void insercion(int v[], int n) {
    for (int i = 1; i < n; i++) {
        int actual = v[i];
        int j = i - 1;
        while (j >= 0 && v[j] > actual) {
            v[j + 1] = v[j];
            j--;
        }
        v[j + 1] = actual;
    }
}
```

Es muy rápido cuando los datos ya vienen casi ordenados.

```pip
idea: Selección busca el menor de lo que falta y lo pone en su lugar. Inserción toma el que sigue y lo corre entre los que ya ordenó.
question: A medio camino, el arreglo quedó {2, 5, 9, 4, 1}. ¿Qué método lo está ordenando de menor a mayor?
options:
  - Selección
  - Inserción
answer: 1
explain: Selección ya habría puesto el 1 al principio. Inserción ordena entre sí los que ha tomado, sin mirar los que faltan.
```

> [!TIP]
> Para ordenar de mayor a menor basta con dar vuelta la comparación entre elementos: el `>` de burbuja y de inserción pasa a ser `<`, y el `<` de selección pasa a ser `>`. Las comparaciones entre índices quedan igual.

Estos algoritmos hacen del orden de n² comparaciones: con 10 mil datos, unos 50 millones. Para volúmenes grandes existen algoritmos más rápidos, y C trae uno listo, `qsort`, que vas a ver en este mismo módulo.

```quiz
question: Después de la primera pasada de burbuja sobre {4, 1, 3, 2}, ¿qué queda en la última posición?
options:
  - "1"
  - "2"
  - "4"
answer: 2
explain: "En cada pasada, el mayor de la zona sin ordenar avanza intercambio a intercambio hasta el final. El 4 queda último."
```
