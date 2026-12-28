---
title: Heapsort y los k mayores
minutes: 14
---

Con subir y bajar se pueden resolver más problemas que el de la cola con prioridad. Esta lección muestra dos: ordenar un arreglo sin memoria extra y quedarse con los k mayores de muchísimos datos.

## Armar un montículo desde abajo

Para convertir un arreglo completo en montículo, se podría insertar dato por dato, lo que cuesta O(n log n). Hay una forma más rápida: las hojas, que son la segunda mitad del arreglo, ya son montículos de un nodo. Basta bajar cada nodo interno, desde el último hasta la raíz:

```c
for (int i = n / 2 - 1; i >= 0; i--) {
    bajar(a, n, i);
}
```

Cuando le toca a un nodo, sus dos subárboles ya son montículos, así que bajarlo deja un montículo en todo su subárbol. La mitad de los nodos son hojas y no bajan, un cuarto baja a lo más un nivel, un octavo a lo más dos, y así. La suma total es menor que n, así que armar el montículo cuesta **O(n)**.

```pip
idea: "Si ya tienes todos los datos, no los insertes de a uno: arma el montículo completo de una vez."
question: Un arreglo tiene 10 datos. ¿Desde qué posición se empieza a bajar?
options:
  - La 9
  - La 5
  - La 4
answer: 2
explain: "Es la última que tiene hijos: 10 / 2 - 1."
```

## Heapsort

Con el arreglo ya convertido en montículo, el mayor está en la posición 0. Se intercambia con el último, el montículo se achica en uno y se baja la nueva raíz. Repitiendo, los mayores van quedando al final, en orden:

```c run
#include <stdio.h>

void intercambiar(int *a, int i, int j) {
    int t = a[i];
    a[i] = a[j];
    a[j] = t;
}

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

void mostrar(const char *texto, int *a, int n) {
    printf("%s", texto);
    for (int i = 0; i < n; i++) {
        printf(" %d", a[i]);
    }
    printf("\n");
}

void heapsort(int *a, int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {
        bajar(a, n, i);
    }
    mostrar("Monticulo:", a, n);
    for (int fin = n - 1; fin > 0; fin--) {
        intercambiar(a, 0, fin);
        bajar(a, fin, 0);
    }
}

int main(void) {
    int a[] = {12, 45, 7, 33, 90, 18, 61, 25};
    int n = 8;
    mostrar("Inicio:", a, n);
    heapsort(a, n);
    mostrar("Ordenado:", a, n);
    return 0;
}
```

```output
Inicio: 12 45 7 33 90 18 61 25
Monticulo: 90 45 61 33 12 18 7 25
Ordenado: 7 12 18 25 33 45 61 90
```

Heapsort cuesta O(n log n) siempre, incluso en el peor caso, y ordena dentro del mismo arreglo. A cambio, no es **estable**: dos datos iguales pueden quedar en distinto orden que al principio, porque los intercambios los mueven lejos.

```quiz
question: ¿Por qué al armar el montículo desde abajo el ciclo empieza en n / 2 - 1?
options:
  - Porque la primera mitad del arreglo ya está ordenada.
  - Porque desde n / 2 en adelante están las hojas, que no tienen hijos y no necesitan bajar.
  - Porque el montículo solo usa la mitad del arreglo.
  - Porque así se evita intercambiar la raíz.
answer: 1
explain: El nodo n / 2 - 1 es el último que tiene hijos. Los que vienen después son hojas, y un nodo solo ya cumple la regla del montículo.
```

## Los k mayores

Para quedarse con los k mayores de un millón de datos no hace falta ordenarlos todos. Se mantiene un montículo de **mínimos** con a lo más k datos: cada dato nuevo entra, y si quedan más de k, sale el menor. Al final quedan los k mayores, y el menor de ellos está arriba, listo para competir con el siguiente que llegue.

Con `heap.h`, el montículo de mínimos se logra con la prioridad cambiada de signo:

```c run
#include <stdio.h>
#include <stdlib.h>
#include "heap.h"

unsigned int semilla = 7;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int main(void) {
    int n = 100000, k = 5;
    int *datos = malloc(n * sizeof(int));
    Heap *mejores = heap_create();   /* con prioridad -x: arriba queda el menor */
    for (int i = 0; i < n; i++) {
        datos[i] = siguiente() % 1000000;
        heap_push(mejores, &datos[i], -datos[i]);
        if (heap_size(mejores) > k) {
            heap_pop(mejores);
        }
    }
    printf("Los %d mayores, de menor a mayor:", k);
    while (heap_size(mejores) > 0) {
        int *x = heap_pop(mejores);
        printf(" %d", *x);
    }
    printf("\n");
    heap_destroy(mejores);
    free(datos);
    return 0;
}
```

```output
Los 5 mayores, de menor a mayor: 999945 999965 999971 999992 999995
```

El montículo nunca pasa de k + 1 datos, así que cada dato cuesta O(log k) y el total es O(n log k). Con k = 5 es casi lo mismo que recorrer los datos una vez, y mucho menos que ordenarlos.

```pip
idea: No guardes lo que ya sabes que no va a servir. Por eso alcanza con k datos, aunque pasen millones.
```

```quiz
question: Para quedarte con los k mayores, ¿por qué el montículo debe ser de mínimos y no de máximos?
options:
  - Porque así ocupa menos memoria.
  - Porque cuando sobra un dato hay que sacar el menor de los que se guardaron, y un montículo de mínimos lo tiene arriba.
  - Porque heap.h no permite montículos de máximos.
  - Da lo mismo, con uno de máximos funciona igual.
answer: 1
explain: El dato que sobra es el menor de los guardados, el que ya no está entre los k mayores. Un montículo de máximos tendría arriba al mayor, que justamente hay que conservar.
```
