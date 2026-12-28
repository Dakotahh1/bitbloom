---
title: Problemas computacionales
minutes: 12
---

Hasta ahora la pregunta era si tu programa funcionaba con los ejemplos que probaste. En este curso la pregunta cambia: ¿funciona con **cualquier** entrada válida? ¿Y cuánto tarda cuando la entrada crece? Para responder eso hay que partir por definir con precisión qué problema se está resolviendo.

## Qué es un problema computacional

Un **problema computacional** es una pregunta formulada con tanta precisión que no deja dudas sobre qué cuenta como respuesta. Se describe con tres partes:

- **Entrada:** qué datos recibe y de qué tipo son.
- **Restricciones:** las condiciones que cumplen esos datos o que debe cumplir la respuesta.
- **Salida:** qué hay que entregar.

Por ejemplo, ordenar:

> **Entrada:** una secuencia de n números a₁, a₂, …, aₙ.
> **Salida:** una permutación de la secuencia, b₁, b₂, …, bₙ, tal que b₁ ≤ b₂ ≤ … ≤ bₙ.

Una **instancia** es una entrada concreta del problema: `[5, 2, 4, 6, 1]` es una instancia de ordenar. El problema es la regla general; la instancia, un caso particular.

Escribir la descripción formal parece burocracia, pero obliga a responder preguntas que el enunciado informal esconde. ¿Pueden venir números repetidos? ¿La secuencia puede estar vacía? ¿Qué pasa si n vale 0 en una potencia aⁿ?

> **Potencia.** **Entrada:** un número a y un entero n ≥ 0. **Salida:** aⁿ, usando solo multiplicaciones.
>
> **Máximo común divisor.** **Entrada:** dos enteros a, b ≥ 0, no ambos cero. **Salida:** el mayor entero que divide a ambos.

```pip
idea: Antes de programar, escribe con tus palabras qué entra y qué sale. Si una frase admite dos lecturas, todavía falta definir el problema.
question: "«Encuentra el mayor de una lista.» ¿Qué falta definir?"
options:
  - Qué se responde si la lista está vacía
  - En qué lenguaje se resuelve
  - Nada, está completo
answer: 0
explain: Una lista vacía no tiene mayor. El problema tiene que decir si puede venir y qué se entrega.
```

## Tres tipos de problemas según su salida

| Tipo | La salida es | Ejemplo |
| --- | --- | --- |
| Decisión | sí o no | ¿Es primo n? |
| Búsqueda | un objeto que cumple una condición | Un camino entre dos nodos de un grafo |
| Optimización | el mejor objeto según una medida | El recorrido más corto que pasa por todas las ciudades |

Muchos problemas vienen en las tres versiones. «¿Hay un recorrido de largo menor que 100?» es de decisión; «encuentra un recorrido de largo menor que 100» es de búsqueda, y «encuentra el recorrido más corto» es de optimización. Esa relación va a ser importante al final del curso, cuando veamos los problemas que nadie sabe resolver rápido.

```quiz
question: «Dado un mapa y dos ciudades, encontrar la ruta con menos kilómetros entre ellas.» ¿De qué tipo es?
options:
  - Decisión
  - Búsqueda
  - Optimización
answer: 2
explain: No basta con una ruta cualquiera; se pide la mejor según una medida (los kilómetros). Eso es optimización.
```

## Qué es un algoritmo

Un **algoritmo** es una secuencia finita de pasos bien definidos que transforma cualquier entrada válida en la salida correcta. Tiene que terminar siempre: un procedimiento que para algunas entradas da vueltas para siempre no es un algoritmo para ese problema.

```pip
idea: El problema dice qué se quiere. El algoritmo dice cómo conseguirlo, y para un mismo problema puede haber muchos.
```

InsertionSort es un algoritmo para ordenar. Recorre el arreglo de izquierda a derecha y va insertando cada elemento en su lugar dentro de la parte que ya está ordenada, como quien ordena las cartas de su mano:

```python run
def insertion_sort(a):
    for i in range(1, len(a)):
        clave = a[i]
        j = i - 1
        while j >= 0 and a[j] > clave:
            a[j + 1] = a[j]      # corre a la derecha los mayores que la clave
            j -= 1
        a[j + 1] = clave         # la clave cae en el hueco que quedó
        print(f"i = {i}: {a}")


insertion_sort([5, 2, 4, 6, 1])
```

```output
i = 1: [2, 5, 4, 6, 1]
i = 2: [2, 4, 5, 6, 1]
i = 3: [2, 4, 5, 6, 1]
i = 4: [1, 2, 4, 5, 6]
```

Fíjate en que después de cada vuelta la parte `a[0..i]` está ordenada. Esa observación es la que, en el tema de invariantes, va a permitir **demostrar** que el algoritmo es correcto para cualquier arreglo, no solo para este.

```quiz
question: ¿Cuál de estas es una instancia del problema de ordenar?
options:
  - «Dada una secuencia, entregarla de menor a mayor»
  - "[3, 1, 2]"
  - InsertionSort
answer: 1
explain: La primera opción es el problema y la tercera es un algoritmo que lo resuelve. Una instancia es una entrada concreta, como la lista [3, 1, 2].
```
