---
title: Velocidad por tramo
difficulty: media
minutes: 12
tags:
  - decisiones
  - float
  - f-strings
summary: Calcula la velocidad media entre dos pórticos y clasifica la infracción.
tests:
  - in: |-
      120
      6000
      150
    out: |
      144.0 km/h
      Infracción grave
  - in: |-
      100
      4500
      180
    out: |
      90.0 km/h
      Sin infracción
  - in: |-
      80
      3000
      120
    hidden: true
    out: |
      90.0 km/h
      Infracción leve
  - in: |-
      120
      10000
      290
    hidden: true
    out: |
      124.1 km/h
      Infracción leve
  - in: |-
      60
      1000
      30
    hidden: true
    out: |
      120.0 km/h
      Infracción grave
  - in: |-
      100
      2500
      70
    hidden: true
    out: |
      128.6 km/h
      Infracción grave
---

En una autopista, dos pórticos separados por `d` metros registran cuándo pasa cada auto. Con la distancia y los `t` segundos que tardó entre ellos se calcula su velocidad media en km/h: `d / t * 3.6`.

Lee el límite de velocidad en km/h, la distancia en metros y el tiempo en segundos, cada uno en una línea. Muestra la velocidad con un decimal y, en la línea siguiente:

- `Sin infracción` si no supera el límite;
- `Infracción leve` si lo supera por 20 km/h o menos;
- `Infracción grave` si lo supera por más de 20 km/h.

Con la entrada:

```
120
6000
150
```

La salida es:

```output
144.0 km/h
Infracción grave
```

<!-- plantilla -->
```python
limite = int(input())
distancia = int(input())
tiempo = int(input())

```

<!-- solucion -->
```python
limite = int(input())
distancia = int(input())
tiempo = int(input())

velocidad = distancia / tiempo * 3.6
print(f"{velocidad:.1f} km/h")
if velocidad <= limite:
    print("Sin infracción")
elif velocidad - limite <= 20:
    print("Infracción leve")
else:
    print("Infracción grave")
```

<!-- explicacion -->
La fórmula entrega metros por segundo multiplicados por 3,6, que es pasar a kilómetros por hora. Las condiciones se revisan de la más tranquila a la más grave, así que en el `elif` ya se sabe que el auto superó el límite y solo falta ver por cuánto.
