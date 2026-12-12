---
title: Índice de masa corporal
difficulty: facil
minutes: 20
tags:
  - operadores
  - if
summary: Calcula el IMC de una persona y muestra su clasificación.
tests:
  - in: |-
      70
      1.75
    out: |
      IMC: 22.9
      Normal
  - in: |-
      50
      1.80
    out: |
      IMC: 15.4
      Bajo peso
  - in: |-
      95
      1.70
    hidden: true
    out: |
      IMC: 32.9
      Obesidad
  - in: |-
      82
      1.80
    hidden: true
    out: |
      IMC: 25.3
      Sobrepeso
---

El índice de masa corporal se calcula como el peso (en kg) dividido por la estatura (en metros) al cuadrado. Su clasificación es:

| IMC | Clasificación |
| --- | --- |
| menor que 18.5 | Bajo peso |
| desde 18.5 y menor que 25 | Normal |
| desde 25 y menor que 30 | Sobrepeso |
| 30 o más | Obesidad |

Lee el peso y la estatura (números reales, cada uno en una línea). Muestra el IMC con un decimal y la clasificación.

Con la entrada:

```
70
1.75
```

La salida es:

```output
IMC: 22.9
Normal
```

<!-- plantilla -->
```python
peso = float(input())
estatura = float(input())

```

<!-- solucion -->
```python
peso = float(input())
estatura = float(input())

imc = peso / estatura ** 2
print(f"IMC: {imc:.1f}")

if imc < 18.5:
    print("Bajo peso")
elif imc < 25:
    print("Normal")
elif imc < 30:
    print("Sobrepeso")
else:
    print("Obesidad")
```

<!-- explicacion -->
`estatura ** 2` se calcula antes que la división porque `**` tiene mayor prioridad. La cadena de `elif` aprovecha que cada condición solo se revisa si las anteriores fallaron.
