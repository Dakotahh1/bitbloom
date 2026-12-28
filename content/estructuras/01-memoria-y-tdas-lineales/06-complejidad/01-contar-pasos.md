---
title: Contar pasos
minutes: 15
---

Dos programas pueden resolver el mismo problema y tardar uno un segundo y el otro un día. La diferencia casi nunca está en el computador, sino en cuántas operaciones hace cada uno según el tamaño de la entrada. A ese crecimiento se le llama **complejidad**.

## Contar en vez de cronometrar

Un cronómetro depende del computador, del lenguaje y de qué más esté corriendo. Contar operaciones no. Por eso, en vez de preguntar cuánto tarda un programa, se pregunta **cuántos pasos hace con n datos**.

Este programa cuenta los pasos de tres fragmentos típicos: un ciclo, dos ciclos anidados y un ciclo que divide por 2.

```c run
#include <stdio.h>

int main(void) {
    for (int n = 10; n <= 1000; n *= 10) {
        long long uno = 0, dos = 0, mitades = 0;
        for (int i = 0; i < n; i++) {
            uno++;
        }
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                dos++;
            }
        }
        for (int i = n; i > 1; i /= 2) {
            mitades++;
        }
        printf("n = %4d: un ciclo %4lld, dos ciclos %7lld, mitades %lld\n", n, uno, dos, mitades);
    }
    return 0;
}
```

```output
n =   10: un ciclo   10, dos ciclos     100, mitades 3
n =  100: un ciclo  100, dos ciclos   10000, mitades 6
n = 1000: un ciclo 1000, dos ciclos 1000000, mitades 9
```

Cada vez que `n` se multiplica por 10, el ciclo simple hace 10 veces más pasos, los ciclos anidados 100 veces más y el ciclo que divide por 2 solo 3 pasos más.

```pip
idea: "Hazte siempre la misma pregunta: si los datos se duplican, ¿qué pasa con el trabajo?"
question: Dos ciclos anidados hacen n × n pasos. Con el doble de datos, ¿cuánto trabajan?
options:
  - El doble
  - Cuatro veces más
  - Lo mismo
answer: 1
explain: Es el doble por el doble.
```

## La notación O

Para describir ese crecimiento se usa la notación O, "o grande". Se queda solo con el término que manda cuando `n` es grande, sin constantes:

- `3n + 5` pasos es O(n).
- `n²/2 + n` pasos es O(n²).
- Un ciclo que divide por 2 hace unos log₂ n pasos: O(log n).

Tres reglas bastan para casi todo:

1. **Lo que va seguido se suma, y gana el mayor.** Un ciclo O(n) seguido de uno O(n²) es O(n²).
2. **Lo anidado se multiplica.** Un ciclo de `n` vueltas con otro de `n` adentro es O(n²); con uno que divide por 2 adentro, es O(n log n).
3. **Las constantes no cuentan.** `2n` y `100n` son O(n). En la práctica sí importan, pero mucho menos que la forma del crecimiento.

```pip
idea: La notación O compara cómo crecen dos soluciones. No dice cuál es más rápida con pocos datos.
```

| Complejidad | Nombre       | Ejemplo                               |
| ----------- | ------------ | ------------------------------------- |
| O(1)        | Constante    | `stack_push`, leer `datos[i]`         |
| O(log n)    | Logarítmica  | Búsqueda binaria                      |
| O(n)        | Lineal       | Recorrer una lista                    |
| O(n log n)  | Lineal-log   | Ordenar con `qsort`                   |
| O(n²)       | Cuadrática   | Comparar todos los pares de datos     |
| O(2ⁿ)       | Exponencial  | Probar todos los subconjuntos         |

> [!NOTE]
> Un ciclo no siempre es O(n): depende de cuántas vueltas da. Un ciclo que avanza de a 1 hasta `n` da `n` vueltas; uno que se multiplica por 2 hasta `n` da unas log₂ n. Mira cómo cambia la variable, no cuántos `for` hay.

```quiz
question: "¿Qué complejidad tiene un programa con dos ciclos anidados de n vueltas cada uno, seguidos de un ciclo de n vueltas?"
options:
  - "O(n)"
  - "O(n²)"
  - "O(n³)"
answer: 1
explain: "Los anidados suman n² pasos y el siguiente n más. Lo seguido se suma y gana el mayor: O(n² + n) = O(n²)."
```

```quiz
question: "Un programa O(n²) tarda 1 segundo con n = 1000. ¿Cuánto tarda, más o menos, con n = 10 000?"
options:
  - "10 segundos"
  - "100 segundos"
  - "1000 segundos"
answer: 1
explain: "Si n crece 10 veces, n² crece 10² = 100 veces."
```
