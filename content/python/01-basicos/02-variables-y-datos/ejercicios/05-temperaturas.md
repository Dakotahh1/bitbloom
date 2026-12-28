---
title: Tres escalas de temperatura
difficulty: facil
minutes: 6
tags:
  - float
  - f-strings
summary: Convierte una temperatura en grados Celsius a Fahrenheit y Kelvin.
hints:
  - 'Las fórmulas: F = C · 9 / 5 + 32 y K = C + 273.15.'
  - text: Con {valor:.1f} una f-string muestra un decimal, y con {valor:.2f}, dos.
    after: 2
tests:
  - in: '25'
    out: |
      25.0 °C = 77.0 °F = 298.15 K
  - in: '-40'
    out: |
      -40.0 °C = -40.0 °F = 233.15 K
  - in: '36.6'
    hidden: true
    out: |
      36.6 °C = 97.9 °F = 309.75 K
  - in: '0'
    hidden: true
    out: |
      0.0 °C = 32.0 °F = 273.15 K
  - in: '100'
    hidden: true
    out: |
      100.0 °C = 212.0 °F = 373.15 K
---

Lee una temperatura en grados Celsius, que puede tener decimales, y muéstrala convertida a Fahrenheit y a Kelvin. Los Celsius y los Fahrenheit van con un decimal y los Kelvin con dos.

Con la entrada `25`:

```output
25.0 °C = 77.0 °F = 298.15 K
```

<!-- plantilla -->
```python
celsius = float(input())
```

<!-- solucion -->
```python
celsius = float(input())
fahrenheit = celsius * 9 / 5 + 32
kelvin = celsius + 273.15
print(f"{celsius:.1f} °C = {fahrenheit:.1f} °F = {kelvin:.2f} K")
```

<!-- explicacion -->
Como la temperatura puede tener decimales, se lee con `float`. La multiplicación y la división se hacen antes que la suma, así que la fórmula de Fahrenheit no necesita paréntesis. Cada valor lleva su propio formato dentro de la f-string, y el texto entre las llaves, como ` °C = `, se muestra tal cual.

<!-- pasos -->
1. Lee la temperatura como decimal.
2. Para pasar a Fahrenheit, multiplica por 9, divide por 5 y suma 32.
3. Para pasar a Kelvin, suma 273.15.
4. Muestra los tres valores en una línea, cada uno con sus decimales.

<!-- ojo -->
Los Kelvin llevan dos decimales. Los otros dos valores, solo uno.
