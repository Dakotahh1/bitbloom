---
title: Variables y tipos de datos
minutes: 10
---

Una **variable** es un nombre que apunta a un valor. En Python se crea en el momento en que le asignas algo con `=`, sin declarar nada antes:

```python run
nombre = "Florencia"
edad = 19
estatura = 1.64
print(nombre, "tiene", edad, "años y mide", estatura)
```

El `=` no significa "igual" como en matemáticas: significa "guarda el valor de la derecha en el nombre de la izquierda". Por eso tiene sentido escribir `edad = edad + 1`: calcula `edad + 1` y guarda el resultado otra vez en `edad`.

```pip
idea: "El `=` guarda: primero se calcula lo de la derecha y después queda en el nombre de la izquierda."
question: Después de x = 5 y x = x + 2, ¿cuánto vale x?
options:
  - "5"
  - "7"
  - Da un error, porque x no es igual a x + 2
answer: 1
explain: Primero calcula x + 2, que es 7, y después guarda ese valor en x.
```

## Los tipos básicos

Cada valor tiene un **tipo**, que define qué puedes hacer con él:

| Tipo | Qué guarda | Ejemplos |
| --- | --- | --- |
| `int` | números enteros | `42`, `-7`, `0` |
| `float` | números con decimales | `3.14`, `-0.5`, `2.0` |
| `str` | texto | `"Hola"`, `'Valparaíso'` |
| `bool` | verdadero o falso | `True`, `False` |

La función `type` te dice el tipo de un valor:

```python run
print(type(42))
print(type(4.2))
print(type("42"))
print(type(True))
```

Fíjate en que `42` y `"42"` son cosas distintas: el primero es un número y el segundo es texto que se ve como número. Esa diferencia va a importar mucho cuando leas datos del usuario.

## Python decide el tipo solo

A diferencia de C, en Python no escribes el tipo de la variable. Python lo deduce del valor, y una misma variable puede pasar a guardar otro tipo más adelante. Esto se llama **tipado dinámico**. Es cómodo, pero exige que tengas claro qué hay guardado en cada variable.

## Reglas para los nombres

- Pueden tener letras, dígitos y guion bajo, pero no empezar con un dígito.
- Distinguen mayúsculas: `total` y `Total` son variables distintas.
- No pueden ser palabras reservadas como `if`, `for`, `while` o `def`.
- La costumbre en Python es escribirlos en minúscula y separar palabras con guion bajo: `precio_total`, `cantidad_alumnos`. A ese estilo se le llama *snake_case*.

> [!TIP]
> Elige nombres que expliquen el dato: `promedio_final` se entiende sin comentarios, `pf` no.

```quiz
question: ¿De qué tipo es el valor "3.5"?
options:
  - "float"
  - "str"
  - "int"
answer: 1
explain: "Está entre comillas, así que es texto (str), aunque su contenido parezca un número."
```
