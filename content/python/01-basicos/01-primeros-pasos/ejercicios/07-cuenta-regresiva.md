---
title: Cuenta regresiva
difficulty: media
minutes: 7
tags:
  - print
  - sep
  - end
summary: Combina sep y end para armar dos líneas a partir de cuatro print.
hints:
  - sep va entre los valores de un mismo print. end va después del último, en vez del salto de línea.
  - text: En la segunda línea también hay puntos después del 1. Esos puntos los puede poner end.
    after: 2
  - text: 'La segunda línea: print(5, 4, 3, 2, 1, sep="...", end="...") y después print("¡Despegue!").'
    after: 3
tests:
  - in: ''
    out: |
      Preparados: 3-2-1
      5...4...3...2...1...¡Despegue!
---

Muestra estas dos líneas. Los números tienen que ir como números, sin comillas, y **cada línea debe salir de dos `print`**:

```output
Preparados: 3-2-1
5...4...3...2...1...¡Despegue!
```

<!-- plantilla -->
```python
print("Preparados:")
print(3, 2, 1)
print(5, 4, 3, 2, 1)
print("¡Despegue!")
```

<!-- solucion -->
```python
print("Preparados:", end=" ")
print(3, 2, 1, sep="-")
print(5, 4, 3, 2, 1, sep="...", end="...")
print("¡Despegue!")
```

<!-- explicacion -->
`sep` y `end` hacen trabajos distintos: `sep` se pone **entre** los valores y `end` **al final**, en lugar del salto de línea. En la primera línea, `end=" "` deja el cursor después de "Preparados:" con un espacio. En la segunda, `sep="..."` pone los puntos entre los números, y `end="..."` agrega los que van después del 1, justo antes de "¡Despegue!".

<!-- pasos -->
1. La primera instrucción muestra el título y termina con un espacio, sin saltar de línea.
2. La segunda muestra los tres números con un guion entre ellos.
3. La tercera usa los tres puntos dos veces: entre los números y también al final.
4. La última muestra la palabra que falta.

<!-- ojo -->
Después del 1 de la segunda línea también van tres puntos.

<!-- pregunta -->
```quiz
question: ¿Qué muestra print(2, 1, sep="..", end="!")?
options:
  - "2..1..!"
  - "2..1!"
  - "2 1!"
answer: 1
explain: El separador no sale después del último valor. Ahí va lo que dice end.
```
