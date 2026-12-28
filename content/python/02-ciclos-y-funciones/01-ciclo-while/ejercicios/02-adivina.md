---
title: Adivina el número
difficulty: media
minutes: 10
tags:
  - while
  - contador
summary: Simula un juego donde se intenta adivinar un número secreto con pistas de más alto o más bajo.
hints:
  - Lee el número secreto y después el primer intento. Repite mientras el intento sea distinto del secreto.
  - text: Dentro del ciclo, muestra la pista, cuenta el intento y lee el siguiente. Al salir, el último intento fue el correcto.
    after: 2
tests:
  - in: |-
      37
      50
      25
      37
    out: |
      Más bajo
      Más alto
      Correcto en 3 intentos
  - in: |-
      8
      8
    out: |
      Correcto en 1 intentos
  - in: |-
      90
      10
      50
      75
      88
      95
      90
    hidden: true
    out: |
      Más alto
      Más alto
      Más alto
      Más alto
      Más bajo
      Correcto en 6 intentos
---

En un juego, una persona elige un número secreto y otra intenta adivinarlo. Después de cada intento fallido se le dice si el secreto es más alto o más bajo.

Lee el número secreto en la primera línea y después los intentos, uno por línea, hasta que uno sea correcto. Para cada intento fallido muestra `Más alto` o `Más bajo`. Al acertar, muestra en cuántos intentos se logró.

Con la entrada:

```
37
50
25
37
```

La salida es:

```output
Más bajo
Más alto
Correcto en 3 intentos
```

<!-- plantilla -->
```python
secreto = int(input())
intento = int(input())

```

<!-- solucion -->
```python
secreto = int(input())
intento = int(input())
intentos = 1

while intento != secreto:
    if intento < secreto:
        print("Más alto")
    else:
        print("Más bajo")
    intento = int(input())
    intentos += 1

print(f"Correcto en {intentos} intentos")
```

<!-- explicacion -->
No sabemos cuántos intentos habrá, por eso es un `while`. El contador parte en 1 porque el primer intento se lee antes del ciclo. Si se acierta a la primera, el ciclo no se ejecuta ninguna vez y el mensaje dice 1 intento.

<!-- pasos -->
1. Lee el número secreto y el primer intento, que ya cuenta como uno.
2. Mientras el intento no sea el secreto, di si el secreto es más alto o más bajo.
3. Lee el intento siguiente y súmalo a la cuenta.
4. Al salir del ciclo, muestra cuántos fueron.

<!-- ojo -->
El intento correcto también se cuenta.

<!-- pregunta -->
```quiz
question: El secreto es 20 y el intento, 35. ¿Qué se muestra?
options:
  - Más alto
  - Más bajo
  - Correcto en 1 intentos
answer: 1
explain: El mensaje dice cómo es el secreto comparado con el intento, no al revés.
```
