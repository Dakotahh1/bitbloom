---
title: Primos hasta n
difficulty: media
minutes: 12
tags:
  - ciclos anidados
  - divisores
summary: Muestra todos los números primos entre 2 y n.
hints:
  - Un número es primo si no tiene divisores entre 2 y él mismo menos uno. Para cada candidato, prueba esos divisores con un for interno.
  - text: Usa una variable es_primo que parta en True y cambie a False si encuentras un divisor. Un break corta la búsqueda.
    after: 2
  - text: Ve juntando los primos en un texto, o cuéntalos y usa end=" " con cuidado para no dejar un espacio al final.
    after: 3
tests:
  - in: '20'
    out: |
      2 3 5 7 11 13 17 19
  - in: '2'
    out: |
      2
  - in: '1'
    out: |
      Ninguno
  - in: '50'
    hidden: true
    out: |
      2 3 5 7 11 13 17 19 23 29 31 37 41 43 47
  - in: '97'
    hidden: true
    out: |
      2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97
---

Lee un entero `n` y muestra en una línea, separados por un espacio, todos los números primos desde 2 hasta `n`. Si no hay ninguno, muestra `Ninguno`.

Un número primo es mayor que 1 y solo se divide exactamente por 1 y por sí mismo.

Con la entrada `20`:

```output
2 3 5 7 11 13 17 19
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
resultado = ""

for candidato in range(2, n + 1):
    es_primo = True
    d = 2
    while d * d <= candidato:
        if candidato % d == 0:
            es_primo = False
            break
        d += 1
    if es_primo:
        if resultado != "":
            resultado += " "
        resultado += str(candidato)

if resultado == "":
    print("Ninguno")
else:
    print(resultado)
```

<!-- explicacion -->
El ciclo externo recorre los candidatos y el interno busca divisores. Basta con probar hasta la raíz cuadrada del candidato: si tuviera un divisor mayor, también tendría uno menor que ya se habría encontrado. Probar todos hasta `candidato - 1` con un `for` también es correcto, solo que más lento.

<!-- pasos -->
1. Recorre los candidatos desde el 2 hasta el número leído.
2. Para cada uno, supón que es primo y busca un divisor que lo desmienta.
3. Si lo encuentras, deja de buscar.
4. Si no apareció ninguno, agrégalo al resultado, separado por un espacio.
5. Al final, si el resultado quedó vacío, avisa.

<!-- ojo -->
El número leído también se revisa: puede ser primo.

<!-- pregunta -->
```quiz
question: ¿Qué se muestra con la entrada 1?
options:
  - "1"
  - Ninguno
  - Una línea vacía
answer: 1
explain: El primer primo es el 2, así que hasta el 1 no hay ninguno.
```
