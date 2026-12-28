---
title: Suma exacta
difficulty: media
minutes: 25
tags:
  - vuelta atrás
  - recursión
summary: Encuentra con vuelta atrás todas las formas de elegir números que sumen un valor exacto.
hints:
  - probar(i, suma) decide qué hacer con el número i. Guarda en elegido[i] si lo tomaste, para poder mostrar la forma cuando la encuentres.
  - text: Cuando suma llega a k, encontraste una forma, y no sirve seguir tomando números porque todos son positivos. Si suma pasa de k o no quedan números, la rama no sirve.
    after: 2
  - text: Cuenta todas las formas, pero muestra solo mientras la cuenta no pase de 10. Los números de la forma son los j menores que i con elegido[j] en 1.
    after: 3
tests:
  - in: |-
      6 10
      2 3 5 7 1 4
    out: |
      2 + 3 + 5
      2 + 3 + 1 + 4
      2 + 7 + 1
      3 + 7
      5 + 1 + 4
      Formas: 5
  - in: |-
      3 5
      4 6 8
    out: |
      Formas: 0
  - in: |-
      4 6
      3 3 3 3
    out: |
      3 + 3
      3 + 3
      3 + 3
      3 + 3
      3 + 3
      3 + 3
      Formas: 6
  - in: |-
      20 60
      5 13 26 3 10 12 25 29 6 18 26 17 10 5 4 21 8 13 2 18
    hidden: true
    out: |
      5 + 13 + 26 + 3 + 6 + 5 + 2
      5 + 13 + 26 + 3 + 5 + 8
      5 + 13 + 26 + 3 + 13
      5 + 13 + 26 + 10 + 6
      5 + 13 + 26 + 10 + 4 + 2
      5 + 13 + 26 + 12 + 4
      5 + 13 + 26 + 6 + 10
      5 + 13 + 26 + 6 + 8 + 2
      5 + 13 + 26 + 10 + 4 + 2
      5 + 13 + 3 + 10 + 12 + 6 + 5 + 4 + 2
      Formas: 1258
  - in: |-
      18 300
      27 16 16 42 11 41 20 29 30 47 35 10 16 40 28 20 5 17
    hidden: true
    out: |
      27 + 16 + 16 + 42 + 11 + 41 + 20 + 29 + 30 + 47 + 16 + 5
      27 + 16 + 16 + 42 + 11 + 41 + 20 + 29 + 30 + 35 + 16 + 17
      27 + 16 + 16 + 42 + 11 + 41 + 20 + 29 + 30 + 35 + 28 + 5
      27 + 16 + 16 + 42 + 11 + 41 + 20 + 29 + 30 + 10 + 16 + 20 + 5 + 17
      27 + 16 + 16 + 42 + 11 + 41 + 20 + 29 + 30 + 40 + 28
      27 + 16 + 16 + 42 + 11 + 41 + 20 + 29 + 47 + 35 + 16
      27 + 16 + 16 + 42 + 11 + 41 + 20 + 29 + 47 + 10 + 16 + 20 + 5
      27 + 16 + 16 + 42 + 11 + 41 + 20 + 29 + 35 + 10 + 16 + 20 + 17
      27 + 16 + 16 + 42 + 11 + 41 + 20 + 29 + 35 + 10 + 28 + 20 + 5
      27 + 16 + 16 + 42 + 11 + 41 + 20 + 29 + 10 + 40 + 28 + 20
      Formas: 843
---

La entrada trae `n`, con `n` hasta 20, y `k`, y después `n` números positivos. Busca todas las formas de elegir algunos de ellos que sumen exactamente `k`. Dos formas son distintas si usan posiciones distintas, aunque los números valgan lo mismo.

Usa vuelta atrás: para cada número, en orden, prueba primero tomarlo y después no tomarlo. Muestra las 10 primeras formas que encuentres, con sus números en el orden de la entrada, y al final cuántas formas hay.

Con la entrada:

```
6 10
2 3 5 7 1 4
```

La salida es:

```output
2 + 3 + 5
2 + 3 + 1 + 4
2 + 7 + 1
3 + 7
5 + 1 + 4
Formas: 5
```

<!-- plantilla -->
```c
#include <stdio.h>

int n, k;
int numeros[20];
int elegido[20];
int formas;

void probar(int i, int suma) {
}

int main(void) {
    scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) {
        scanf("%d", &numeros[i]);
    }
    probar(0, 0);
    printf("Formas: %d\n", formas);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int n, k;
int numeros[20];
int elegido[20];
int formas;

void probar(int i, int suma) {
    if (suma == k) {
        formas++;
        if (formas <= 10) {
            int primero = 1;
            for (int j = 0; j < i; j++) {
                if (elegido[j]) {
                    printf(primero ? "%d" : " + %d", numeros[j]);
                    primero = 0;
                }
            }
            printf("\n");
        }
        return;
    }
    if (i == n || suma > k) {
        return;
    }
    elegido[i] = 1;
    probar(i + 1, suma + numeros[i]);
    elegido[i] = 0;
    probar(i + 1, suma);
}

int main(void) {
    scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) {
        scanf("%d", &numeros[i]);
    }
    probar(0, 0);
    printf("Formas: %d\n", formas);
    return 0;
}
```

<!-- explicacion -->
Sin podas, la vuelta atrás revisaría las 2^n formas de elegir. Las dos podas cortan las ramas que ya no pueden servir: si la suma pasó de `k`, ningún número positivo la va a bajar, y si llegó a `k`, cualquier número más la haría pasar.

El orden de las formas sale de probar primero tomar cada número. Con 20 números hay más de un millón de formas de elegir, pero las podas descartan la mayoría sin recorrerlas.

<!-- pasos -->
1. La función recibe la posición del número que toca decidir y cuánto suman los elegidos.
2. Si la suma es la buscada, cuenta una forma. Si es de las 10 primeras, muéstrala.
3. Si no quedan números, o la suma se pasó, vuelve sin hacer nada.
4. Marca el número como elegido y sigue con el próximo, con la suma aumentada.
5. Después desmárcalo y sigue con el próximo, con la suma de antes.

<!-- ojo -->
Se muestran a lo más 10 formas, pero se cuentan todas.

<!-- pregunta -->
```quiz
question: Los números son 3, 3 y 1, y k es 4. ¿Cuántas formas hay?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: Cada 3 con el 1. Los dos valen lo mismo, pero están en posiciones distintas.
```
