---
title: Números felices
difficulty: dificil
minutes: 18
tags:
  - descomposición numérica
  - while
summary: Revisa si un número es feliz sumando repetidamente los cuadrados de sus dígitos.
hints:
  - Primero resuelve una sola transformación, sumar los cuadrados de los dígitos de n, con el recorrido de siempre.
  - text: Repite la transformación mientras el número no sea 1 ni 4. Si llega a 1 es feliz; si llega a 4, entró en el ciclo y no lo es.
    after: 2
  - text: Para mostrar el recorrido, ve armando un texto con los valores separados por " -> ".
    after: 3
tests:
  - in: '19'
    out: |
      19 -> 82 -> 68 -> 100 -> 1
      Es feliz
  - in: '4'
    out: |
      4
      No es feliz
  - in: '7'
    hidden: true
    out: |
      7 -> 49 -> 97 -> 130 -> 10 -> 1
      Es feliz
  - in: '2'
    hidden: true
    out: |
      2 -> 4
      No es feliz
  - in: '1'
    hidden: true
    out: |
      1
      Es feliz
---

Toma un número, reemplázalo por la suma de los cuadrados de sus dígitos y repite. Si en algún momento llegas a 1, el número es **feliz**. Si no, termina dando vueltas para siempre en un ciclo que siempre pasa por el 4 (4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4).

Por ejemplo, 19 es feliz: 1² + 9² = 82, luego 8² + 2² = 68, luego 6² + 8² = 100 y 1² + 0² + 0² = 1.

Lee un entero positivo, muestra el recorrido hasta llegar a 1 o a 4 y después si es feliz.

Con la entrada `19`:

```output
19 -> 82 -> 68 -> 100 -> 1
Es feliz
```

Con la entrada `4`:

```output
4
No es feliz
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
recorrido = str(n)

while n != 1 and n != 4:
    suma = 0
    while n > 0:
        digito = n % 10
        suma += digito * digito
        n //= 10
    n = suma
    recorrido += " -> " + str(n)

print(recorrido)
if n == 1:
    print("Es feliz")
else:
    print("No es feliz")
```

<!-- explicacion -->
Hay dos ciclos: el interno hace la descomposición numérica de siempre para sumar los cuadrados, y el externo repite la transformación. Saber que todos los números no felices caen en el ciclo del 4 permite usar el 4 como condición de término; sin ese dato, habría que recordar todos los valores vistos para detectar la repetición.

<!-- pasos -->
1. Repite mientras el número no sea 1 ni 4.
2. En cada vuelta, recorre sus dígitos sumando los cuadrados.
3. Esa suma pasa a ser el número, y se agrega al recorrido.
4. Muestra el recorrido y decide según en cuál de los dos terminó.

<!-- ojo -->
La suma de los cuadrados vuelve a empezar de cero con cada número.

<!-- pregunta -->
```quiz
question: ¿Qué número sigue después de 23?
options:
  - "5"
  - "10"
  - "13"
answer: 2
explain: "Se suman los cuadrados de sus dígitos: 4 + 9."
```
