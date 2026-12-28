---
title: La palabra que más se repite
difficulty: media
minutes: 12
tags:
  - split
  - count
summary: Encuentra la palabra más repetida de una frase, sin distinguir mayúsculas y con desempate alfabético.
hints:
  - Pasa la frase a minúsculas antes de separarla, así "Hola" y "hola" cuentan como la misma palabra.
  - text: count(palabra) sobre la lista de palabras dice cuántas veces aparece cada una.
    after: 2
  - text: Cambia de favorita si una palabra aparece más veces, o las mismas veces pero va antes en orden alfabético.
    after: 3
tests:
  - in: el perro y el gato y el raton
    out: |
      Palabra más repetida: el
      Veces: 3
  - in: Hola hola HOLA chao
    out: |
      Palabra más repetida: hola
      Veces: 3
  - in: uno dos tres
    hidden: true
    out: |
      Palabra más repetida: dos
      Veces: 1
  - in: b a b a
    hidden: true
    out: |
      Palabra más repetida: a
      Veces: 2
  - in: Casa
    hidden: true
    out: |
      Palabra más repetida: casa
      Veces: 1
---

Lee una frase sin tildes ni signos de puntuación y muestra la palabra que más se repite, sin distinguir mayúsculas de minúsculas, y cuántas veces aparece. Si varias empatan, muestra la que va primero en orden alfabético. La palabra se muestra en minúsculas.

Con la entrada `el perro y el gato y el raton`:

```output
Palabra más repetida: el
Veces: 3
```

<!-- plantilla -->
```python
frase = input()
```

<!-- solucion -->
```python
frase = input()
palabras = frase.lower().split()
mejor = ""
veces_mejor = 0
for palabra in palabras:
    veces = palabras.count(palabra)
    if veces > veces_mejor or (veces == veces_mejor and palabra < mejor):
        mejor = palabra
        veces_mejor = veces
print(f"Palabra más repetida: {mejor}")
print(f"Veces: {veces_mejor}")
```

<!-- explicacion -->
Los métodos se encadenan: `lower()` devuelve la frase en minúsculas y sobre ese resultado `split()` arma la lista. Una palabra repetida se cuenta varias veces, una por cada aparición, pero eso no cambia el resultado, solo repite la misma comparación. Los textos se comparan en orden alfabético con `<`, lo que resuelve el desempate.

<!-- pasos -->
1. Pasa la frase a minúsculas y sepárala en palabras.
2. Cuenta cuántas veces aparece cada una.
3. Guarda la que lleva más, y cámbiala si otra la supera.
4. Si empatan, quédate con la que va antes en el alfabeto.

<!-- ojo -->
Una palabra con mayúscula y la misma sin mayúscula son una sola.

<!-- pregunta -->
```quiz
question: ¿Qué palabra se muestra para «sol y luna y sol»?
options:
  - sol
  - "y"
  - luna
answer: 0
explain: sol y la palabra y aparecen dos veces cada una. En el alfabeto, sol va antes.
```
