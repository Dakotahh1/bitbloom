---
title: Peor caso y límites de tiempo
minutes: 15
---

## El peor caso

Un mismo algoritmo puede hacer distinta cantidad de pasos con entradas del mismo tamaño. Buscar un valor recorriendo un arreglo termina en un paso si está primero, y en `n` pasos si no está.

La complejidad se suele dar para el **peor caso**, porque es una garantía: el programa nunca hará más que eso. Cuando se dice que buscar en una lista es O(n), se habla del peor caso.

## Cuánto es demasiado

Una regla práctica: un programa en C hace del orden de 100 millones (10⁸) de operaciones simples por segundo, y en el navegador algo menos. Con eso se puede estimar si un algoritmo alcanza a terminar:

| Complejidad | n = 1 000  | n = 200 000       |
| ----------- | ---------- | ----------------- |
| O(log n)    | 10         | 18                |
| O(n)        | 1 000      | 200 000           |
| O(n log n)  | 10 000     | 3 500 000         |
| O(n²)       | 1 000 000  | 40 000 000 000    |

Con 200 000 datos, un algoritmo O(n log n) hace unos pocos millones de pasos y termina al instante. Uno O(n²) hace 40 000 millones: varios minutos. Con 1 000 datos los dos parecen rápidos, y por eso un programa cuadrático puede pasar todas tus pruebas pequeñas y fallar con datos reales.

```pip
idea: Antes de programar, mira cuántos datos pueden venir. Ese número ya te dice qué soluciones sirven.
question: Vienen a lo más 1000 datos. ¿Alcanza con una solución O(n²)?
options:
  - Sí, es un millón de pasos
  - No, con dos ciclos anidados nunca alcanza
answer: 0
explain: A 100 millones de pasos por segundo es casi instantáneo.
```

## Lo que cuesta cada estructura

Este es el resumen del módulo, en notación O:

| Operación                   | Lista doble con cola | Arreglo dinámico | Arreglo ordenado |
| --------------------------- | -------------------- | ---------------- | ---------------- |
| Agregar al final            | O(1)                 | O(1) amortizado  | No aplica        |
| Agregar al comienzo         | O(1)                 | O(n)             | No aplica        |
| Insertar manteniendo orden  | O(n)                 | O(n)             | O(n)             |
| Buscar un valor             | O(n)                 | O(n)             | O(log n)         |
| Llegar a la posición i      | O(n)                 | O(1)             | O(1)             |

Una pila o una cola, con nodos o con un arreglo circular, hacen todas sus operaciones en O(1).

## Datos grandes en los ejercicios

Los ejercicios de este tema prueban tu programa con 200 000 datos o más, y escribirlos en la entrada sería poco práctico. Por eso la plantilla los **genera**: la entrada trae unos pocos números, entre ellos una semilla, y la función `siguiente` produce a partir de ella una secuencia que parece al azar.

```c run
#include <stdio.h>

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int main(void) {
    semilla = 7;
    for (int i = 0; i < 5; i++) {
        printf("%d ", siguiente() % 100);
    }
    printf("\n");
    return 0;
}
```

```output
77 15 88 93 80
```

Cada número sale de una cuenta con el anterior, así que con la misma semilla la secuencia es siempre la misma. Por eso las pruebas saben qué resultado esperar, aunque nadie haya escrito los datos. `siguiente` devuelve números entre 0 y 16 777 215; con `% 100` quedan entre 0 y 99.

En estos ejercicios, una solución O(n²) da la respuesta correcta en los ejemplos y se pasa del tiempo en las pruebas grandes. El desafío es encontrar una mejor.

```pip
idea: "Escribir primero la solución lenta no es perder tiempo: te sirve para comparar resultados con datos chicos."
```

```quiz
question: "Buscar un valor en un arreglo desordenado de n datos, ¿qué complejidad tiene en el peor caso?"
options:
  - "O(1)"
  - "O(log n)"
  - "O(n)"
answer: 2
explain: "En el peor caso el valor no está y hay que revisar los n datos."
```

```quiz
question: "Un algoritmo hace n² pasos. ¿Alcanza a terminar en un par de segundos con n = 200 000?"
options:
  - "Sí, son unos 200 000 pasos"
  - "No, son unos 40 000 millones de pasos"
answer: 1
explain: "200 000² = 4 × 10¹⁰. A 10⁸ operaciones por segundo serían unos 400 segundos."
```
