---
title: Ideas para ir más rápido
minutes: 16
---

Muchas soluciones cuadráticas repiten trabajo: vuelven a sumar lo que ya sumaron o comparan pares que se podían descartar. Tres ideas sencillas bajan muchos problemas de O(n²) a O(n).

## Precalcular

Tienes la lluvia de cada día del mes y te preguntan muchas veces cuánto llovió entre el día `a` y el `b`. Sumar el tramo en cada pregunta cuesta O(n) por pregunta.

Mejor es calcular una vez los **acumulados**: `acum[i]` es la lluvia de los primeros `i` días. La lluvia entre `a` y `b` es lo acumulado hasta `b` menos lo acumulado antes de `a`, una resta:

```c run
#include <stdio.h>

int main(void) {
    int lluvia[] = {0, 12, 5, 0, 0, 30, 8, 2};
    int n = 8;
    int acum[9];
    acum[0] = 0;
    for (int i = 0; i < n; i++) {
        acum[i + 1] = acum[i] + lluvia[i];
    }

    int preguntas[][2] = {{1, 2}, {0, 7}, {3, 4}};
    for (int k = 0; k < 3; k++) {
        int a = preguntas[k][0], b = preguntas[k][1];
        printf("Días %d a %d: %d mm\n", a, b, acum[b + 1] - acum[a]);
    }
    return 0;
}
```

```output
Días 1 a 2: 17 mm
Días 0 a 7: 57 mm
Días 3 a 4: 0 mm
```

Preparar `acum` cuesta O(n), y después cada pregunta cuesta O(1). Con `q` preguntas, el total baja de O(n·q) a O(n + q).

```pip
idea: Si vas a hacer la misma cuenta muchas veces, busca qué parte puedes dejar lista desde antes.
question: lluvia tiene 8 casillas y acum, 9. ¿Qué guarda acum[0]?
options:
  - La lluvia del primer día
  - Un cero
  - El total
answer: 1
explain: Es lo que llovió en los primeros cero días. Así, un tramo que parte en el día 0 no es un caso aparte.
```

## Dos punteros

¿Hay dos números en un arreglo **ordenado** que sumen `k`? Probar todos los pares es O(n²). Con un índice en cada extremo basta una pasada: si la suma es muy chica, el de la izquierda avanza; si es muy grande, el de la derecha retrocede.

```c run
#include <stdio.h>

int main(void) {
    int a[] = {1, 4, 6, 9, 11, 15};
    int n = 6, k = 20;
    int i = 0, j = n - 1;
    while (i < j && a[i] + a[j] != k) {
        if (a[i] + a[j] < k) {
            i++;
        } else {
            j--;
        }
    }
    if (i < j) {
        printf("%d + %d = %d\n", a[i], a[j], k);
    } else {
        printf("No hay\n");
    }
    return 0;
}
```

```output
9 + 11 = 20
```

¿Por qué no se pierde ningún par? Si `a[i] + a[j]` es menor que `k`, `a[i]` sumado con cualquier otro dato que quede también se queda corto, porque `a[j]` es el mayor que queda. Ese `a[i]` ya no sirve y se puede descartar. Con la suma muy grande, lo mismo vale para `a[j]`. Cada paso descarta un dato, así que son a lo más `n` pasos.

```pip
idea: Una solución rápida es la que puede descartar sin mirar. Pregúntate qué opciones ya sabes que no sirven.
```

## Contar en un arreglo

Si los datos son enteros en un rango chico, por ejemplo edades entre 0 y 120, un arreglo de contadores indexado por el valor responde "¿cuántas veces apareció?" sin buscar nada:

```c run
#include <stdio.h>

int main(void) {
    int edades[] = {19, 21, 19, 34, 21, 19, 50};
    int n = 7;
    int veces[121] = {0};
    for (int i = 0; i < n; i++) {
        veces[edades[i]]++;
    }
    int masComun = 0;
    for (int e = 1; e <= 120; e++) {
        if (veces[e] > veces[masComun]) {
            masComun = e;
        }
    }
    printf("La edad más común es %d (%d veces)\n", masComun, veces[masComun]);
    return 0;
}
```

```output
La edad más común es 19 (3 veces)
```

Cuesta O(n + R), con R el tamaño del rango. Si el rango es enorme, como todos los `int`, el arreglo no cabe en memoria. Para eso existen las tablas hash, que vas a ver en el segundo módulo.

```quiz
question: "Con acumulados, ¿qué expresión da la suma de lluvia[a] hasta lluvia[b]?"
options:
  - "acum[b] - acum[a]"
  - "acum[b + 1] - acum[a]"
  - "acum[b + 1] - acum[a + 1]"
answer: 1
explain: "acum[b + 1] suma los días 0 a b, y acum[a] los días 0 a a - 1. La resta deja los días a hasta b."
```

```quiz
question: ¿Qué necesita la técnica de dos punteros para buscar un par que sume k?
options:
  - "Que el arreglo esté ordenado"
  - "Que no haya números negativos"
  - "Que el arreglo tenga tamaño par"
answer: 0
explain: "Descartar un dato en cada paso funciona porque, en un arreglo ordenado, a[j] es el mayor de los que quedan y a[i] el menor."
```
