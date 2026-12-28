---
title: El montículo por dentro
minutes: 16
---

Un **montículo de máximos** es un árbol binario que cumple dos reglas:

1. Es **completo**: todos sus niveles están llenos, salvo quizás el último, que se llena de izquierda a derecha.
2. Cada nodo es **mayor o igual que sus hijos**. Por eso el mayor de todos está en la raíz.

No es un árbol binario de búsqueda: entre hermanos no hay ningún orden, y no sirve para buscar un dato cualquiera. Sirve para una sola cosa, que es encontrar rápido el mayor.

## Un árbol dentro de un arreglo

Como el árbol es completo, no necesita punteros: se guarda nivel por nivel en un arreglo, y las posiciones dicen quién es padre de quién.

```text
posición:   0   1   2   3   4   5
dato:      80  50  60  30  40  20

             80
           /    \
         50      60
        /  \    /
      30    40 20
```

Para el nodo de la posición `i`:

- Sus hijos están en `2 * i + 1` y `2 * i + 2`, si esas posiciones existen.
- Su padre está en `(i - 1) / 2`, con división entera.

El 40, en la posición 4, tiene a su padre en (4 - 1) / 2 = 1, que es el 50. Un árbol completo de `n` nodos tiene altura ⌊log₂ n⌋, así que cualquier camino de la raíz a una hoja es corto.

```pip
idea: "El arreglo es el árbol leído nivel por nivel. Si te pierdes, dibújalo: las cuentas de las posiciones se ven solas."
```

```quiz
question: En un montículo guardado en un arreglo, ¿dónde están los hijos del nodo de la posición 3?
options:
  - En las posiciones 4 y 5.
  - En las posiciones 6 y 7.
  - En las posiciones 7 y 8.
  - En la posición 1.
answer: 2
explain: Los hijos de i están en 2i + 1 y 2i + 2, que para i = 3 son 7 y 8. La posición 1 es su padre, porque (3 - 1) / 2 = 1.
```

## Insertar: subir

El dato nuevo se pone al final del arreglo, que es el primer lugar libre del último nivel, y así el árbol sigue completo. Después **sube**: mientras sea mayor que su padre, se intercambian.

```c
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
```

## Sacar el máximo: bajar

El máximo está en la posición 0. Para sacarlo, el último dato del arreglo pasa a la raíz y el arreglo se achica en uno. Ese dato seguramente es chico, así que **baja**: mientras algún hijo sea mayor, se intercambia con el mayor de sus hijos.

```c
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
```

Se intercambia con el **mayor** de los hijos para que ese hijo, al subir, quede mayor o igual que el otro. Este programa inserta seis datos y saca dos, mostrando el arreglo después de cada paso:

```c run
#include <stdio.h>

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

void mostrar(const char *texto, int *a, int n) {
    printf("%s", texto);
    for (int i = 0; i < n; i++) {
        printf(" %d", a[i]);
    }
    printf("\n");
}

int main(void) {
    int a[20];
    int n = 0;
    int nuevos[] = {30, 50, 20, 80, 40, 60};
    for (int k = 0; k < 6; k++) {
        a[n] = nuevos[k];
        n++;
        subir(a, n - 1);
        printf("Inserto %d ->", nuevos[k]);
        mostrar("", a, n);
    }
    for (int k = 0; k < 2; k++) {
        int maximo = a[0];
        n--;
        a[0] = a[n];
        bajar(a, n, 0);
        printf("Saco %d ->", maximo);
        mostrar("", a, n);
    }
    return 0;
}
```

```output
Inserto 30 -> 30
Inserto 50 -> 50 30
Inserto 20 -> 50 30 20
Inserto 80 -> 80 50 20 30
Inserto 40 -> 80 50 20 30 40
Inserto 60 -> 80 50 60 30 40 20
Saco 80 -> 60 50 20 30 40
Saco 60 -> 50 40 20 30
```

Al insertar 80, sube dos veces: primero pasa sobre el 30 y después sobre el 50. Al sacar el 80, el 20 llega a la raíz y baja por el lado del 60, que es el mayor de sus hijos.

```pip
idea: Insertar sube y sacar baja. En los dos casos el árbol sigue completo, y solo se arregla un camino.
question: El montículo es 90 70 80 y se inserta un 75. ¿En qué posición queda?
options:
  - En la 3
  - En la 1
  - En la 0
answer: 1
explain: Entra en la 3 y sube sobre el 70, que es su padre. Ahí se detiene, porque el 90 es mayor.
```

Subir y bajar recorren a lo más un camino del árbol, así que insertar y sacar cuestan O(log n), y ver el máximo, O(1).

```quiz
question: Al sacar el máximo, el dato que llega a la raíz tiene hijos 70 y 90. ¿Con cuál se intercambia?
options:
  - Con 70, el menor, para no subir demasiado.
  - Con 90, el mayor, para que quede mayor o igual que el 70.
  - Con cualquiera de los dos.
  - Con ninguno, el dato se queda en la raíz.
answer: 1
explain: Si subiera el 70, quedaría como padre del 90 y se rompería la regla del montículo. Al subir el mayor de los hijos, la regla se cumple con los dos.
```

## Un montículo de mínimos

Si se invierten las comparaciones, cada nodo queda menor o igual que sus hijos, y en la raíz queda el mínimo. Es un **montículo de mínimos**. También se puede usar uno de máximos guardando los datos con el signo cambiado, que es lo que hiciste con `heap.h` para sacar primero lo más chico.
