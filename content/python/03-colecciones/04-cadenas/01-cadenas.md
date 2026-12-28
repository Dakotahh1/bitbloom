---
title: El texto como secuencia
minutes: 12
---

Un texto (`str`) es una **secuencia de caracteres**. Por eso muchas cosas que aprendiste con listas funcionan igual con cadenas: los índices, los cortes, `len`, `in` y el ciclo `for`.

```python run
ciudad = "Valparaíso"
print(len(ciudad))
print(ciudad[0], ciudad[-1])
print(ciudad[0:5])
print(ciudad[::-1])
```

## Recorrer un texto

```python run
frase = "Hoy hay control de algoritmos"
espacios = 0
for caracter in frase:
    if caracter == " ":
        espacios += 1
print("Palabras:", espacios + 1)
```

Y cuando necesitas la posición, igual que con listas, recorres los índices:

```python run
palabra = "programa"
for i in range(len(palabra)):
    if palabra[i] == "r":
        print("Hay una r en la posición", i)
```

## Las cadenas son inmutables

A diferencia de las listas, un texto no se puede modificar. `palabra[0] = "P"` produce un `TypeError`. Para "cambiar" un texto se crea uno nuevo:

```python run
palabra = "programa"
palabra = "P" + palabra[1:]
print(palabra)
```

Todos los métodos que parecen modificar un texto, como `upper()` o `replace()`, en realidad devuelven un texto nuevo y dejan el original igual.

```pip
idea: "Un texto nunca cambia: cada método entrega uno nuevo, y hay que guardarlo."
question: nombre vale "ana" y ejecutas nombre.upper(). ¿Cuánto vale nombre después?
options:
  - ANA
  - ana
  - Ana
answer: 1
explain: upper entregó ANA, pero nadie lo guardó.
```

## Operadores

| Operación | Resultado |
| --- | --- |
| `"hola" + " mundo"` | `"hola mundo"` |
| `"ja" * 3` | `"jajaja"` |
| `"mar" in "Valparaíso"` | `False` |
| `"par" in "Valparaíso"` | `True` |
| `"auto" < "avión"` | `True`, por orden alfabético |

La comparación de textos se hace carácter por carácter según su código. Las mayúsculas tienen códigos menores que las minúsculas, así que `"Zapato" < "auto"` es `True`. Para comparar sin que importen las mayúsculas, convierte ambos textos a minúscula primero.

## Armar un texto de a poco

Un patrón común es partir con un texto vacío e ir agregando caracteres:

```python run
original = "Fundamentos de Algoritmos"
sin_vocales = ""
for c in original:
    if c.lower() not in "aeiou":
        sin_vocales += c
print(sin_vocales)
```

## Códigos de caracteres

Cada carácter tiene un número asociado. `ord(c)` entrega el código de un carácter y `chr(n)` el carácter de un código:

```python run
print(ord("a"), ord("b"), ord("z"))
print(chr(65), chr(66))
print(chr(ord("a") + 2))
```

Las letras de la `a` a la `z` tienen códigos seguidos, lo que permite hacer cuentas con ellas, como avanzar una letra en el alfabeto.

```pip
idea: Si a una letra le restas el código de la a, obtienes su lugar en el alfabeto, contando desde 0.
question: ¿Cuánto es ord("d") - ord("a")?
options:
  - "4"
  - "3"
  - "100"
answer: 1
explain: "Contando desde 0: a es 0, b es 1, c es 2 y d es 3."
```

```quiz
question: Si s = "algoritmo", ¿qué es s[2:5]?
options:
  - "gor"
  - "lgo"
  - "gori"
answer: 0
explain: "El corte toma desde el índice 2 hasta el 4: g, o, r."
```
