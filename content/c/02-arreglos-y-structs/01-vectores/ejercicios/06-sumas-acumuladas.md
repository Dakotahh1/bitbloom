---
title: Sumas acumuladas
difficulty: media
minutes: 10
tags:
  - arreglos
  - funciones
summary: Transforma un arreglo en sus sumas acumuladas y encuentra dónde se alcanza la mitad del total.
hints:
  - Cada suma acumulada es el elemento actual más la acumulada anterior, así que basta con hacer v[i] += v[i - 1] desde la posición 1.
  - text: Como los arreglos no se copian al pasarlos a una función, los cambios que haga acumular se ven después en main.
    after: 2
  - text: El total es la última suma acumulada. Para evitar decimales, compara v[i] * 2 >= total en vez de dividir el total por 2.
    after: 3
tests:
  - in: |-
      5
      3 2 7 0 8
    out: |
      Acumuladas: 3 5 12 12 20
      Se llega a la mitad en la posición 3
  - in: |-
      1
      4
    out: |
      Acumuladas: 4
      Se llega a la mitad en la posición 1
  - in: |-
      6
      1 1 1 1 1 1
    hidden: true
    out: |
      Acumuladas: 1 2 3 4 5 6
      Se llega a la mitad en la posición 3
  - in: |-
      4
      10 3 7 5
    hidden: true
    out: |
      Acumuladas: 10 13 20 25
      Se llega a la mitad en la posición 2
  - in: |-
      3
      1 1 100
    hidden: true
    out: |
      Acumuladas: 1 2 102
      Se llega a la mitad en la posición 3
---

Las sumas acumuladas de una lista son la suma del primer elemento, de los dos primeros, de los tres primeros, y así hasta el final. Para `3 2 7 0 8` son `3 5 12 12 20`.

Escribe la función `void acumular(int v[], int n)`, que reemplaza cada elemento del arreglo por su suma acumulada. Lee `n` (entre 1 y 100) y los `n` números, todos mayores o iguales a 0 y con al menos uno positivo. Muestra las sumas acumuladas y la primera posición (contando desde 1) en que la suma llega al menos a la mitad del total.

Con la entrada:

```
5
3 2 7 0 8
```

La salida es:

```output
Acumuladas: 3 5 12 12 20
Se llega a la mitad en la posición 3
```

<!-- plantilla -->
```c
#include <stdio.h>

void acumular(int v[], int n) {

}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

void acumular(int v[], int n) {
    for (int i = 1; i < n; i++) {
        v[i] += v[i - 1];
    }
}

int main(void) {
    int v[100];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }
    acumular(v, n);
    printf("Acumuladas:");
    for (int i = 0; i < n; i++) {
        printf(" %d", v[i]);
    }
    printf("\n");
    int total = v[n - 1];
    int posicion = 0;
    while (v[posicion] * 2 < total) {
        posicion++;
    }
    printf("Se llega a la mitad en la posición %d\n", posicion + 1);
    return 0;
}
```

<!-- explicacion -->
`acumular` aprovecha que el elemento anterior ya fue transformado: `v[i - 1]` contiene la suma de todo lo que hay antes, así que sumarle `v[i]` basta. El ciclo parte en 1 porque el primer elemento ya es su propia suma acumulada. Como la función recibe el arreglo original y no una copia, `main` ve el resultado sin que haga falta devolver nada. Al final, el total es la última suma y el `while` avanza hasta la primera que llega a la mitad.

<!-- pasos -->
1. En la función, recorre desde el segundo elemento y súmale a cada uno el que quedó justo antes.
2. Lee los datos, llama a la función y muestra el arreglo ya cambiado.
3. El último elemento es ahora el total.
4. Avanza desde el principio hasta la primera posición en que la suma llega a la mitad del total.
5. Muestra esa posición contando desde 1.

<!-- ojo -->
Llegar justo a la mitad también cuenta, y la posición se cuenta desde 1.

<!-- pregunta -->
```quiz
question: Para la lista 1 1 2 4, ¿en qué posición se llega a la mitad del total?
options:
  - En la 2
  - En la 3
  - En la 4
answer: 1
explain: Las sumas son 1, 2, 4 y 8. La mitad de 8 es 4, y a esa suma se llega en la tercera posición.
```
