---
title: and, or y not
minutes: 8
---

Para combinar condiciones, Python usa palabras en vez de símbolos:

| Operador | Es verdadero cuando |
| --- | --- |
| `and` | las dos condiciones son verdaderas |
| `or` | al menos una es verdadera |
| `not` | la condición es falsa |

```pip
idea: Con `and` tienen que cumplirse las dos condiciones. Con `or` basta con una.
question: Hay descuento para los menores de 12 y para los mayores de 65. ¿Qué va entre las dos condiciones?
options:
  - and
  - or
  - not
answer: 1
explain: Nadie es menor de 12 y mayor de 65 a la vez. Basta con cumplir una de las dos.
```

```python run
nota = 5.5
asistencia = 72

if nota >= 4.0 and asistencia >= 75:
    print("Aprueba el ramo")
else:
    print("No aprueba")
```

## Comparaciones encadenadas

Python permite escribir rangos como en matemáticas, algo que C no permite:

```python run
nota = 6.3
if 1.0 <= nota <= 7.0:
    print("Nota válida")
```

`1.0 <= nota <= 7.0` es lo mismo que `1.0 <= nota and nota <= 7.0`.

## Revisar si algo está en un grupo

El operador `in` revisa si un valor aparece en un texto o en una colección. Es muy cómodo para comparar con varias opciones:

```python run
letra = "e"
if letra in "aeiou":
    print("Es vocal")

dia = "sábado"
if dia in ("sábado", "domingo"):
    print("Fin de semana")
```

## Variables booleanas

Puedes guardar el resultado de una condición en una variable y usarla después. Con un buen nombre, el código se lee casi como una frase:

```python run
anio = 2024
es_bisiesto = (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0
if es_bisiesto:
    print(anio, "es bisiesto")
```

> [!TIP]
> Cuando mezclas `and` y `or`, usa paréntesis aunque no sean obligatorios. `and` se evalúa antes que `or`, pero nadie quiere tener que recordarlo al leer tu código.

```quiz
question: ¿Qué vale not (3 > 1 and 2 > 5)?
options:
  - "True"
  - "False"
answer: 0
explain: "3 > 1 es True y 2 > 5 es False, así que el and da False. not False es True."
```
