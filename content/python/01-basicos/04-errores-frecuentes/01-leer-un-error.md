---
title: Cómo leer un mensaje de error
minutes: 12
---

Equivocarse es parte normal de programar, también para quienes llevan años haciéndolo. Lo que cambia con la práctica es la rapidez para entender qué pasó. Y para eso, lo primero es leer bien el mensaje de error.

Python puede detectar problemas en dos momentos distintos:

1. **Antes de ejecutar**, al revisar que el código esté bien escrito. Aquí aparecen los errores de sintaxis y de indentación, y el programa no alcanza a hacer nada.
2. **Durante la ejecución**, cuando una instrucción no se puede realizar con los datos que tiene. El programa corre hasta esa línea y se detiene.

## Anatomía de un error

Ejecuta este programa:

```python run error
precio = 1500
cantidad = "3"
total = precio * cantidad + 100
print(total)
```

Python muestra algo así:

```
Traceback (most recent call last):
  File "main.py", line 3, in <module>
    total = precio * cantidad + 100
TypeError: can only concatenate str (not "int") to str
```

Se lee de abajo hacia arriba:

- **La última línea** dice el tipo de error (`TypeError`) y una descripción.
- **Más arriba** está el número de línea y el código que falló.

```pip
idea: "Un error se lee desde abajo: la última línea dice qué pasó y más arriba está dónde."
question: "La última línea dice NameError: name 'Total' is not defined. ¿Qué revisas primero?"
options:
  - Si falta un paréntesis
  - Cómo se escribió ese nombre al crear la variable
  - Si el número tiene decimales
answer: 1
explain: NameError es un nombre que Python no conoce. Casi siempre es una mayúscula o una letra cambiada.
```

Aquí, `precio * cantidad` multiplica un número por el texto `"3"`, lo que en Python repite el texto 1500 veces. Después intenta sumarle 100 a ese texto, y eso no se puede. En Bitbloom, además del mensaje original, vas a ver una explicación en español y la línea marcada en el editor.

## Errores antes de ejecutar

| Error | Cuándo ocurre | Ejemplo |
| --- | --- | --- |
| `SyntaxError` | el código no respeta las reglas del lenguaje | `if x > 0` sin los dos puntos |
| `IndentationError` | los bloques no están bien corridos | el contenido de un `if` sin sangría |

## Errores durante la ejecución

| Error | Cuándo ocurre | Ejemplo |
| --- | --- | --- |
| `NameError` | usas un nombre que no existe | `print(Edad)` si la variable es `edad` |
| `TypeError` | operación con tipos incompatibles | `10 + "hola"` |
| `ValueError` | conversión imposible | `int("abc")` o `int("5.5")` |
| `ZeroDivisionError` | división por cero | `10 / 0` |
| `IndexError` | posición que no existe | `[1, 2, 3][3]` |
| `AttributeError` | método que el tipo no tiene | `(10).upper()` |
| `ModuleNotFoundError` | módulo que no existe | `import maths` en vez de `math` |

> [!TIP]
> Cuando un `NameError` te diga que una variable no existe, revisa las mayúsculas y la ortografía. `Promedio` y `promedio` son nombres distintos para Python.

```quiz
question: "¿Qué error produce int(\"7.5\")?"
options:
  - "TypeError"
  - "ValueError"
  - "SyntaxError"
answer: 1
explain: "El texto \"7.5\" no representa un entero, así que la conversión falla con ValueError. Para decimales se usa float."
```
