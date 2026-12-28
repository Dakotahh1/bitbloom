---
title: ¿A qué hora llego?
difficulty: media
minutes: 10
tags:
  - división entera
  - resto
summary: Calcula cuánto dura un viaje y a qué hora se llega, aunque sea al día siguiente.
hints:
  - Trabaja todo en minutos. El viaje dura distancia · 60 // velocidad minutos.
  - text: Pasa la hora de salida a minutos desde la medianoche y súmale la duración. Con // 60 y % 60 vuelves a horas y minutos.
    after: 2
  - text: Si las horas pasan de 23, el resto de dividir por 24 da la hora del día siguiente.
    after: 3
tests:
  - in: |-
      350
      90
      7
      30
    out: |
      Duración: 3 h 53 min
      Llegada: 11 h 23 min
  - in: |-
      1200
      100
      20
      15
    out: |
      Duración: 12 h 0 min
      Llegada: 8 h 15 min
  - in: |-
      60
      60
      23
      59
    hidden: true
    out: |
      Duración: 1 h 0 min
      Llegada: 0 h 59 min
  - in: |-
      5
      80
      9
      0
    hidden: true
    out: |
      Duración: 0 h 3 min
      Llegada: 9 h 3 min
---

Lee la distancia de un viaje en kilómetros, la velocidad promedio en km/h y la hora y el minuto de salida, cada dato en su propia línea. Todos son enteros. Muestra cuánto dura el viaje, contando solo los minutos completos, y a qué hora se llega. Si se llega al día siguiente, la hora vuelve a contar desde 0.

Con la entrada:

```
350
90
7
30
```

La salida es:

```output
Duración: 3 h 53 min
Llegada: 11 h 23 min
```

<!-- plantilla -->
```python
distancia = int(input())
velocidad = int(input())
hora = int(input())
minuto = int(input())
```

<!-- solucion -->
```python
distancia = int(input())
velocidad = int(input())
hora = int(input())
minuto = int(input())

duracion = distancia * 60 // velocidad
print(f"Duración: {duracion // 60} h {duracion % 60} min")

llegada = hora * 60 + minuto + duracion
print(f"Llegada: {llegada // 60 % 24} h {llegada % 60} min")
```

<!-- explicacion -->
Pasar todo a minutos evita tener que sumar horas y minutos por separado y preocuparse de cuándo los minutos pasan de 60. `distancia * 60 // velocidad` multiplica antes de dividir para no perder precisión: 350 km a 90 km/h son 233 minutos completos. Al final, `// 60` saca las horas, `% 60` los minutos que sobran y `% 24` hace que las 32 horas se lean como las 8 del día siguiente.

<!-- pasos -->
1. Calcula la duración en minutos: la distancia por 60, dividida por la velocidad, sin decimales.
2. Separa esos minutos en horas y minutos.
3. Pasa la hora de salida a minutos y súmale la duración.
4. Separa ese total otra vez en horas y minutos.
5. Para que la hora vuelva a contar desde 0, quédate con el resto al dividir por 24.

<!-- ojo -->
La llegada puede caer al día siguiente, y los minutos incompletos no cuentan.
