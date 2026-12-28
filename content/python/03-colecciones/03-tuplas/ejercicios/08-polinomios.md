---
title: Sumar polinomios
difficulty: dificil
minutes: 25
tags:
  - tuplas
  - funciones
summary: Representa polinomios como listas de tuplas, súmalos y muestra el resultado con la notación habitual.
hints:
  - Guarda cada término como una tupla (exponente, coeficiente). Así, ordenar la lista de mayor a menor la deja por exponente.
  - text: Para sumar, recorre todos los términos de los dos polinomios. Si ya hay un término con ese exponente en el resultado, reemplázalo por una tupla nueva con el coeficiente sumado; las tuplas no se pueden modificar.
    after: 2
  - text: Al mostrar, el primer término solo lleva signo si es negativo. Los demás van con " + " o " - " y el valor absoluto del coeficiente, que no se escribe si es 1, salvo en el término sin x.
    after: 3
tests:
  - in: |-
      3
      3 2
      2 1
      -5 0
      3
      1 3
      -2 1
      5 0
    out: |
      P(x) = 3x^2 + 2x - 5
      Q(x) = x^3 - 2x + 5
      P(x) + Q(x) = x^3 + 3x^2
  - in: |-
      2
      4 2
      -1 1
      2
      -4 2
      1 1
    out: |
      P(x) = 4x^2 - x
      Q(x) = -4x^2 + x
      P(x) + Q(x) = 0
  - in: |-
      1
      5 0
      1
      -7 1
    hidden: true
    out: |
      P(x) = 5
      Q(x) = -7x
      P(x) + Q(x) = -7x + 5
  - in: |-
      2
      -1 5
      2 0
      2
      3 5
      -1 2
    hidden: true
    out: |
      P(x) = -x^5 + 2
      Q(x) = 3x^5 - x^2
      P(x) + Q(x) = 2x^5 - x^2 + 2
  - in: |-
      3
      1 0
      1 1
      1 2
      1
      -1 1
    hidden: true
    out: |
      P(x) = x^2 + x + 1
      Q(x) = -x
      P(x) + Q(x) = x^2 + 1
---

Un polinomio se puede guardar como una lista de términos, cada uno con su coeficiente y su exponente. Lee dos polinomios `P` y `Q`. Cada uno viene con su cantidad de términos y después un término por línea, primero el coeficiente y después el exponente. Los coeficientes son enteros distintos de 0, y en un mismo polinomio no se repiten exponentes, aunque pueden venir en cualquier orden.

Muestra `P`, `Q` y su suma, con los términos de mayor a menor exponente y con la notación habitual:

- `x^2` para las potencias, `x` para el exponente 1 y solo el número para el exponente 0.
- Un coeficiente 1 no se escribe, salvo en el término sin `x`: `x^3`, no `1x^3`.
- Entre términos va ` + ` o ` - `. Si el primero es negativo, lleva el signo pegado: `-7x`.
- Si todos los términos se cancelan, la suma es `0`.

Con la entrada:

```
3
3 2
2 1
-5 0
3
1 3
-2 1
5 0
```

La salida es:

```output
P(x) = 3x^2 + 2x - 5
Q(x) = x^3 - 2x + 5
P(x) + Q(x) = x^3 + 3x^2
```

<!-- plantilla -->
```python
def leer_polinomio():
    pass


def sumar(p, q):
    pass


def mostrar(polinomio):
    pass


p = leer_polinomio()
q = leer_polinomio()
```

<!-- solucion -->
```python
def leer_polinomio():
    m = int(input())
    terminos = []
    for i in range(m):
        coef, exp = input().split()
        terminos.append((int(exp), int(coef)))
    return terminos


def sumar(p, q):
    resultado = []
    for exp, coef in p + q:
        encontrado = False
        for i in range(len(resultado)):
            if resultado[i][0] == exp:
                resultado[i] = (exp, resultado[i][1] + coef)
                encontrado = True
        if not encontrado:
            resultado.append((exp, coef))
    sin_ceros = []
    for exp, coef in resultado:
        if coef != 0:
            sin_ceros.append((exp, coef))
    sin_ceros.sort(reverse=True)
    return sin_ceros


def texto_termino(coef, exp):
    if exp == 0:
        return f"{coef}"
    if coef == 1:
        texto = ""
    else:
        texto = f"{coef}"
    if exp == 1:
        return texto + "x"
    return texto + f"x^{exp}"


def mostrar(polinomio):
    if len(polinomio) == 0:
        return "0"
    texto = ""
    for i in range(len(polinomio)):
        exp, coef = polinomio[i]
        if i == 0:
            if coef < 0:
                texto += "-"
        elif coef < 0:
            texto += " - "
        else:
            texto += " + "
        texto += texto_termino(abs(coef), exp)
    return texto


p = leer_polinomio()
q = leer_polinomio()
print(f"P(x) = {mostrar(sumar(p, []))}")
print(f"Q(x) = {mostrar(sumar(q, []))}")
print(f"P(x) + Q(x) = {mostrar(sumar(p, q))}")
```

<!-- explicacion -->
Con el exponente primero en cada tupla, `sort(reverse=True)` ordena los términos como se escriben. Para sumar coeficientes de un mismo exponente no se puede cambiar la tupla que ya está en la lista, así que se reemplaza por una nueva: `resultado[i] = (exp, resultado[i][1] + coef)`. Mostrar un polinomio se separa en dos funciones: una decide el signo de cada término según su posición y la otra escribe el término sin signo. Sumar un polinomio con la lista vacía lo deja ordenado, y así `mostrar` sirve también para `P` y `Q`.

<!-- pasos -->
1. Guarda cada término como una tupla con el exponente primero: así se ordena solo.
2. Para sumar, recorre los términos de los dos y junta los que tengan el mismo exponente.
3. Descarta los que quedaron en 0 y ordena de mayor a menor.
4. Para mostrar, arma el texto término por término: el signo y después el número sin signo.
5. Trata aparte el exponente 0, el exponente 1 y el coeficiente 1.
6. Si no quedó ningún término, el resultado es 0.

<!-- ojo -->
El signo del primer término va pegado. El de los demás lleva un espacio a cada lado.
