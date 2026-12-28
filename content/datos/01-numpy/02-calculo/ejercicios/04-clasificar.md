---
title: Frío, templado o calor
difficulty: dificil
minutes: 14
tags:
  - np.where
  - máscaras
summary: Clasifica temperaturas con np.where anidado y cuenta cada grupo.
hints:
  - Un np.where elige entre dos opciones. Para tres, pon un segundo np.where en el lugar de la opción "si no".
  - text: 'Por ejemplo: np.where(t < 10, "frío", np.where(t < 25, "templado", "calor")). Para contar, compara el arreglo de etiquetas con cada texto y suma.'
    after: 2
tests:
  - in: 8.5 17 31.2 24.9
    out: |
      ['frío' 'templado' 'calor' 'templado']
      frío: 1
      templado: 2
      calor: 1
  - in: 25 10 9.9
    out: |
      ['calor' 'templado' 'frío']
      frío: 1
      templado: 1
      calor: 1
  - in: 30 31 32
    hidden: true
    out: |
      ['calor' 'calor' 'calor']
      frío: 0
      templado: 0
      calor: 3
  - in: 12 14 15 16
    hidden: true
    out: |
      ['templado' 'templado' 'templado' 'templado']
      frío: 0
      templado: 4
      calor: 0
---

Clasifica cada temperatura de la entrada: bajo 10 grados es `frío`, desde 10 y bajo 25 es `templado`, y desde 25 es `calor`. Muestra el arreglo con las etiquetas y luego cuántas temperaturas hay de cada tipo.

Con la entrada `8.5 17 31.2 24.9`:

```output
['frío' 'templado' 'calor' 'templado']
frío: 1
templado: 2
calor: 1
```

<!-- plantilla -->
```python
import numpy as np

t = np.array(input().split(), dtype=float)

```

<!-- solucion -->
```python
import numpy as np

t = np.array(input().split(), dtype=float)
clase = np.where(t < 10, "frío", np.where(t < 25, "templado", "calor"))
print(clase)
print("frío:", (clase == "frío").sum())
print("templado:", (clase == "templado").sum())
print("calor:", (clase == "calor").sum())
```

<!-- explicacion -->
El `np.where` de afuera separa lo frío; el de adentro decide entre templado y calor para el resto. Comparar el arreglo de textos con `"frío"` entrega otra máscara, y su suma cuenta cuántos hay.

<!-- pasos -->
1. Elige la etiqueta con una condición: bajo 10 es frío.
2. Para el resto hay otra pregunta: bajo 25 es templado y, si no, calor. Esa elección va dentro de la primera.
3. Muestra el arreglo de etiquetas.
4. Para contar, compara el arreglo con cada etiqueta y suma los que calzan.

<!-- ojo -->
Los tres conteos se muestran siempre, aunque alguno sea cero.

<!-- pregunta -->
```quiz
question: ¿Cómo se clasifica una temperatura de exactamente 25 grados?
options:
  - templado
  - calor
  - Las dos
answer: 1
explain: Templado llega hasta antes de 25, y desde 25 es calor.
```
