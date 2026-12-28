---
title: ¿Desde cuándo gana?
difficulty: media
minutes: 18
tags:
  - notación asintótica
  - constantes
summary: Encuentra desde qué tamaño un algoritmo n log n con constante grande le gana para siempre a uno cuadrático.
hints:
  - Para cada n, B gana si b · n · L(n) < a · n², es decir, si b · L(n) < a · n. Recorre n = 1, 2, 3… y anota el primer n donde gana y el último donde no gana.
  - text: L(n) sube de golpe en cada potencia de 2, así que B puede ganar y después volver a perder. Por eso el primer cruce y el definitivo pueden ser distintos.
    after: 2
  - text: 'Para saber cuándo detenerte: si B gana justo en una potencia de 2, ya gana para siempre. Desde ahí a · n crece al menos el doble en cada tramo y b · L(n) solo suma b.'
    after: 3
tests:
  - in: |-
      3
      1 10
      2 3
      5 1
    out: |
      a = 1, b = 10: primer cruce en n = 61, gana para siempre desde n = 71
      a = 2, b = 3: primer cruce en n = 5, gana para siempre desde n = 5
      a = 5, b = 1: primer cruce en n = 1, gana para siempre desde n = 1
  - in: |-
      1
      3 100
    out: |
      a = 3, b = 100: primer cruce en n = 301, gana para siempre desde n = 301
  - in: |-
      3
      1 10000
      7 4096
      1 1
    hidden: true
    out: |
      a = 1, b = 10000: primer cruce en n = 180001, gana para siempre desde n = 180001
      a = 7, b = 4096: primer cruce en n = 7607, gana para siempre desde n = 8193
      a = 1, b = 1: primer cruce en n = 3, gana para siempre desde n = 3
  - in: |-
      2
      10 9
      1 2000
    hidden: true
    out: |
      a = 10, b = 9: primer cruce en n = 1, gana para siempre desde n = 1
      a = 1, b = 2000: primer cruce en n = 30001, gana para siempre desde n = 30001
---

El algoritmo A hace a · n² operaciones y el B hace b · n · L(n), donde L(n) es la cantidad de dígitos de n en binario (`n.bit_length()`). B es asintóticamente mejor, pero si su constante b es grande, A puede ganarle con entradas pequeñas. Decimos que B **gana** en n si hace estrictamente menos operaciones que A.

Para cada par `a b`, muestra el primer `n` donde B gana y el menor `n` desde el cual B gana para todos los tamaños siguientes. La primera línea trae cuántos pares vienen, con a y b entre 1 y 10 000.

Con la entrada:

```
3
1 10
2 3
5 1
```

La salida es:

```output
a = 1, b = 10: primer cruce en n = 61, gana para siempre desde n = 71
a = 2, b = 3: primer cruce en n = 5, gana para siempre desde n = 5
a = 5, b = 1: primer cruce en n = 1, gana para siempre desde n = 1
```

Con `1 10`, B gana por primera vez en n = 61, pero en n = 64 L(n) sube de 6 a 7 y A vuelve a ganar hasta n = 70.

<!-- plantilla -->
```python
q = int(input())
for _ in range(q):
    a, b = map(int, input().split())
```

<!-- solucion -->
```python
q = int(input())
for _ in range(q):
    a, b = map(int, input().split())
    primero = None
    ultimo_que_pierde = 0
    n = 1
    while True:
        gana = b * n.bit_length() < a * n
        if gana and primero is None:
            primero = n
        if not gana:
            ultimo_que_pierde = n
        # En una potencia de 2, si B gana, ya no vuelve a perder.
        if gana and n & (n - 1) == 0:
            break
        n += 1
    print(f"a = {a}, b = {b}: primer cruce en n = {primero}, gana para siempre desde n = {ultimo_que_pierde + 1}")
```

<!-- explicacion -->
B gana en n si b · L(n) < a · n. El lado derecho sube de a en a; el izquierdo se queda quieto y sube b de golpe en cada potencia de 2. Por eso, cuando b es mayor que a, B puede ganar al final de un tramo y perder al empezar el siguiente, como en n = 64 para el par `1 10`.

¿Cuándo es seguro parar? Si B gana en n = 2ʲ, a lo largo de ese tramo L(n) no cambia y a · n solo crece. En la siguiente potencia, a · n se duplica mientras b · L(n) solo suma b, que es menos que lo que ya se ganaba. La moraleja asintótica se mantiene: una constante grande retrasa el cruce, pero no lo evita.

<!-- pasos -->
1. Divide las dos cantidades por n: B gana cuando b por la cantidad de dígitos es menor que a por n.
2. Recorre n desde 1 y guarda el primero donde B gana.
3. Guarda también el último donde no gana. Desde el siguiente gana para siempre.
4. La cantidad de dígitos solo sube en las potencias de 2. Si B gana en una de ellas, ya no vuelve a perder y puedes detenerte.

<!-- ojo -->
B puede ganar en un n y volver a perder más adelante.

<!-- pregunta -->
```quiz
question: a es 1 y b es 2. ¿En qué n gana B por primera vez?
options:
  - "6"
  - "7"
  - "9"
answer: 1
explain: En 6 empatan, con 36 operaciones. En 7, B hace 2 · 7 · 3 = 42, y A hace 49.
```
