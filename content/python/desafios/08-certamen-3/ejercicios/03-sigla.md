---
title: Siglas y letras
difficulty: media
minutes: 30
tags:
  - cadenas
  - split
summary: Arma la sigla de un nombre ignorando las palabras cortas y encuentra la letra más repetida.
tests:
  - in: Museo Nacional de Bellas Artes
    out: |
      Sigla: MNBA
      Letra más repetida: a (4 veces)
  - in: sol y mar
    out: |
      Sigla: -
      Letra más repetida: a (1 vez)
  - in: Organizacion de las Naciones Unidas
    hidden: true
    out: |
      Sigla: ONU
      Letra más repetida: a (5 veces)
---

Lee el nombre de una institución (sin tildes). Muestra:

- Su **sigla**: la primera letra en mayúscula de cada palabra de más de 3 letras. Si ninguna palabra tiene más de 3 letras, la sigla es `-`.
- La **letra más repetida** del nombre, sin distinguir mayúsculas ni contar espacios, y cuántas veces aparece. Si es una sola, escribe `(1 vez)`. Si hay empate, gana la que va primero en el alfabeto.

Con la entrada `Museo Nacional de Bellas Artes`:

```output
Sigla: MNBA
Letra más repetida: a (4 veces)
```

<!-- plantilla -->
```python
nombre = input()

```

<!-- solucion -->
```python
nombre = input()

sigla = ""
for palabra in nombre.split():
    if len(palabra) > 3:
        sigla += palabra[0].upper()
if sigla == "":
    sigla = "-"

texto = nombre.lower()
mejor = ""
mejor_veces = 0
for letra in "abcdefghijklmnopqrstuvwxyz":
    veces = texto.count(letra)
    if veces > mejor_veces:
        mejor = letra
        mejor_veces = veces

if mejor_veces == 1:
    unidad = "vez"
else:
    unidad = "veces"

print(f"Sigla: {sigla}")
print(f"Letra más repetida: {mejor} ({mejor_veces} {unidad})")
```

<!-- explicacion -->
Para la sigla, `split()` separa las palabras y se toma la primera letra de las que tienen más de 3. Para la letra más repetida, recorrer el alfabeto en orden y contar con `count` resuelve el empate solo: como se usa `>`, una letra posterior con la misma cantidad no reemplaza a la anterior.
