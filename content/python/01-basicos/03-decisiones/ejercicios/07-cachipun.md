---
title: Cachipún
difficulty: media
minutes: 10
tags:
  - if
  - and
  - or
summary: Decide quién gana una mano de cachipún y rechaza las jugadas que no existen.
hints:
  - Revisa primero que las dos jugadas sean válidas. El operador in con las tres opciones lo resuelve en una línea.
  - text: Después del empate, basta escribir los tres casos en que gana el jugador 1. Cualquier otro caso lo gana el jugador 2.
    after: 2
  - text: Cada caso en que gana el jugador 1 es un and, y los tres casos se unen con or. Usa paréntesis para que se lea bien.
    after: 3
tests:
  - in: |-
      piedra
      tijera
    out: |
      Gana el jugador 1
  - in: |-
      papel
      tijera
    out: |
      Gana el jugador 2
  - in: |-
      papel
      papel
    hidden: true
    out: |
      Empate
  - in: |-
      piedra
      lagarto
    hidden: true
    out: |
      Jugada inválida
  - in: |-
      tijera
      papel
    hidden: true
    out: |
      Gana el jugador 1
  - in: |-
      piedra
      papel
    hidden: true
    out: |
      Gana el jugador 2
  - in: |-
      Piedra
      tijera
    hidden: true
    out: |
      Jugada inválida
---

En el cachipún, la piedra le gana a la tijera, la tijera le gana al papel y el papel le gana a la piedra. Lee la jugada de cada jugador, en minúsculas y en líneas separadas, y muestra `Gana el jugador 1`, `Gana el jugador 2` o `Empate`. Si alguna jugada no es `piedra`, `papel` ni `tijera`, escrita exactamente así, muestra `Jugada inválida`.

Con la entrada:

```
papel
tijera
```

La salida es:

```output
Gana el jugador 2
```

<!-- plantilla -->
```python
jugada1 = input()
jugada2 = input()
```

<!-- solucion -->
```python
jugada1 = input()
jugada2 = input()
if jugada1 not in ("piedra", "papel", "tijera") or jugada2 not in ("piedra", "papel", "tijera"):
    print("Jugada inválida")
elif jugada1 == jugada2:
    print("Empate")
elif (jugada1 == "piedra" and jugada2 == "tijera") or (jugada1 == "tijera" and jugada2 == "papel") or (jugada1 == "papel" and jugada2 == "piedra"):
    print("Gana el jugador 1")
else:
    print("Gana el jugador 2")
```

<!-- explicacion -->
`not in` revisa que la jugada no esté entre las tres opciones. Una vez descartados los errores y el empate, solo quedan seis combinaciones posibles: en tres gana el jugador 1 y en las otras tres el 2. Por eso basta con describir las victorias del 1, y el `else` se queda con el resto. Los paréntesis alrededor de cada `and` no cambian el resultado, pero dejan claro qué va con qué.

<!-- pasos -->
1. Revisa primero si alguna de las jugadas no es válida.
2. Después, si son iguales: es un empate.
3. Revisa las tres formas en que gana el jugador 1.
4. En cualquier otro caso gana el jugador 2.

<!-- ojo -->
Dos jugadas iguales no son un empate si están mal escritas.

<!-- pregunta -->
```quiz
question: Las jugadas son Piedra, con mayúscula, y papel. ¿Qué se muestra?
options:
  - Gana el jugador 2
  - Jugada inválida
  - Empate
answer: 1
explain: Tiene que estar escrita exactamente como dice el enunciado, en minúsculas.
```
