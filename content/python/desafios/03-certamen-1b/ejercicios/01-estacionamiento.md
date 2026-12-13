---
title: Estacionamiento del mall
difficulty: dificil
minutes: 30
tags:
  - decisiones
  - operadores
  - validación
summary: Calcula el cobro de un estacionamiento con minutos gratis, descuento por compra y tope diario.
tests:
  - in: |-
      9
      15
      11
      50
      0
    out: |
      Tiempo: 2 h 35 min
      Total: $3375
  - in: |-
      9
      15
      11
      50
      25000
    out: |
      Tiempo: 2 h 35 min
      Total: $875
  - in: |-
      8
      0
      23
      59
      0
    out: |
      Tiempo: 15 h 59 min
      Total: $9500
  - in: |-
      14
      30
      14
      45
      0
    hidden: true
    out: |
      Tiempo: 0 h 15 min
      Total: $0
  - in: |-
      18
      40
      17
      10
      0
    hidden: true
    out: |
      Horario inválido
  - in: |-
      10
      60
      12
      0
      0
    hidden: true
    out: |
      Horario inválido
  - in: |-
      12
      0
      14
      0
      20000
    hidden: true
    out: |
      Tiempo: 2 h 0 min
      Total: $0
  - in: |-
      7
      5
      7
      5
      0
    hidden: true
    out: |
      Tiempo: 0 h 0 min
      Total: $0
  - in: |-
      24
      0
      24
      30
      0
    hidden: true
    out: |
      Horario inválido
  - in: |-
      10
      0
      10
      21
      19990
    hidden: true
    out: |
      Tiempo: 0 h 21 min
      Total: $25
---

El estacionamiento de un mall cobra $25 por minuto, pero los primeros 20 minutos son gratis: si te quedas 35 minutos, pagas 15. Si muestras una boleta de compra de $20.000 o más, los minutos gratis suben a 120. Además, nadie paga más de $9.500 en un día.

Lee, cada uno en una línea, la hora y el minuto de entrada, la hora y el minuto de salida, y el monto de la boleta (0 si no compraste nada). Muestra cuánto tiempo estuviste y el total a pagar.

Si alguna hora no es válida (las horas van de 0 a 23 y los minutos de 0 a 59) o la salida es antes de la entrada, muestra solo `Horario inválido`.

Con la entrada:

```
9
15
11
50
0
```

La salida es:

```output
Tiempo: 2 h 35 min
Total: $3375
```

Y con la entrada:

```
9
15
11
50
25000
```

La salida es:

```output
Tiempo: 2 h 35 min
Total: $875
```

<!-- plantilla -->
```python
hora_entrada = int(input())
minuto_entrada = int(input())
hora_salida = int(input())
minuto_salida = int(input())
compra = int(input())

```

<!-- solucion -->
```python
hora_entrada = int(input())
minuto_entrada = int(input())
hora_salida = int(input())
minuto_salida = int(input())
compra = int(input())

entrada = hora_entrada * 60 + minuto_entrada
salida = hora_salida * 60 + minuto_salida
horas_ok = 0 <= hora_entrada <= 23 and 0 <= hora_salida <= 23
minutos_ok = 0 <= minuto_entrada <= 59 and 0 <= minuto_salida <= 59

if not horas_ok or not minutos_ok or salida < entrada:
    print("Horario inválido")
else:
    minutos = salida - entrada
    if compra >= 20000:
        gratis = 120
    else:
        gratis = 20
    cobrados = max(0, minutos - gratis)
    total = min(cobrados * 25, 9500)
    print(f"Tiempo: {minutos // 60} h {minutos % 60} min")
    print(f"Total: ${total}")
```

<!-- explicacion -->
Pasar cada hora a minutos desde la medianoche convierte el problema en una resta. `max(0, minutos - gratis)` evita cobrar minutos negativos cuando te quedas menos que los gratis, y `min(..., 9500)` aplica el tope. Las validaciones van primero, para no calcular con datos que no tienen sentido.
