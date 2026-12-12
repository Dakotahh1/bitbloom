---
title: Costo de envío
difficulty: facil
minutes: 25
tags:
  - if
  - elif
summary: Calcula el costo de enviar un paquete según su peso, la zona de destino y si es urgente.
tests:
  - in: |-
      3.5
      norte
      no
    out: |
      Costo: 6600
  - in: |-
      0.8
      centro
      si
    out: |
      Costo: 5500
  - in: |-
      12
      sur
      si
    hidden: true
    out: |
      Costo: 16660
  - in: |-
      5
      centro
      no
    hidden: true
    out: |
      Costo: 5500
  - in: |-
      2
      isla
      no
    hidden: true
    out: |
      Zona no válida
---

Una empresa de despacho calcula el costo de un envío así:

- Tarifa base por peso: hasta 1 kg, 3000 pesos; más de 1 kg y hasta 5 kg, 5500 pesos; más de 5 kg, 5500 pesos más 900 por cada kilo (o fracción) sobre los 5.
- Recargo por zona: `centro` no tiene recargo, `norte` y `sur` agregan un 20% a la tarifa base.
- Si el envío es urgente, se suman 2500 pesos al final.

Lee el peso (un número real), la zona y si es urgente (`si` o `no`), cada uno en una línea. Si la zona no es ninguna de las tres, muestra `Zona no válida`. Si no, muestra el costo total sin decimales.

Con la entrada:

```
3.5
norte
no
```

La salida es:

```output
Costo: 6600
```

<!-- plantilla -->
```python
peso = float(input())
zona = input()
urgente = input()

```

<!-- solucion -->
```python
peso = float(input())
zona = input()
urgente = input()

if zona not in ("centro", "norte", "sur"):
    print("Zona no válida")
else:
    if peso <= 1:
        base = 3000
    elif peso <= 5:
        base = 5500
    else:
        kilos_extra = int(peso - 5)
        if peso - 5 > kilos_extra:
            kilos_extra += 1
        base = 5500 + 900 * kilos_extra

    if zona == "centro":
        costo = base
    else:
        costo = base * 1.2

    if urgente == "si":
        costo += 2500

    print(f"Costo: {costo:.0f}")
```

<!-- explicacion -->
"Kilo o fracción" significa redondear hacia arriba: 6.2 kg son 2 kilos extra. `int()` corta los decimales y, si sobraba algo, se suma uno más. Primero se descarta la zona inválida para no calcular nada en ese caso.
