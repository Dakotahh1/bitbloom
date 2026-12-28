---
title: Mostrar resultados con print
minutes: 8
---

Python lee tu programa de arriba hacia abajo y ejecuta una instrucción por línea. No hay que compilar aparte ni escribir una función principal: la primera línea del archivo ya es la primera instrucción.

## print

`print` muestra en pantalla lo que le pases entre paréntesis. Cada llamada termina con un salto de línea.

```python run
print("Hola, mundo")
print("Esto sale en la línea siguiente")
print(7 * 6)
```

Los textos van entre comillas, simples o dobles, da lo mismo: `"hola"` y `'hola'` son el mismo texto. Los números van sin comillas, y si escribes una operación, Python muestra el resultado.

```pip
idea: Entre comillas va un texto, y Python lo muestra tal cual. Sin comillas, Python intenta calcularlo.
question: ¿Qué muestra print("7 * 6")?
options:
  - "42"
  - "7 * 6"
  - Un error
answer: 1
explain: Está entre comillas, así que es un texto y sale como lo escribiste.
```

## Varios valores en un print

Si separas valores con comas, `print` los muestra en la misma línea con un espacio entre ellos:

```python run
print("Tengo", 19, "años")
```

```output
Tengo 19 años
```

Dos parámetros cambian ese comportamiento:

- `sep` define qué se pone **entre** los valores (por defecto, un espacio).
- `end` define qué se pone **al final** (por defecto, un salto de línea `"\n"`).

```pip
idea: "`sep` va entre los valores de un mismo `print`. `end` va al final, en lugar del salto de línea."
question: ¿Qué muestra print(1, 2, sep="-", end="!")?
options:
  - "1-2-!"
  - "1-2!"
  - "1 2!"
answer: 1
explain: El guion va solo entre los valores, y el signo reemplaza al salto de línea del final.
```

```python run
print("2026", "03", "15", sep="-")
print("Cargando", end="")
print("...", end="")
print(" listo")
```

```output
2026-03-15
Cargando... listo
```

## Secuencias de escape

Dentro de un texto, la barra invertida empieza una **secuencia de escape**:

| Secuencia | Qué muestra |
| --- | --- |
| `\n` | salto de línea |
| `\t` | tabulación |
| `\"` y `\'` | comillas |
| `\\` | una barra invertida |

## Textos de varias líneas

Con tres comillas puedes escribir un texto que ocupa varias líneas tal cual se ve:

```python run
print("""Menú
1. Jugar
2. Salir""")
```

## Comentarios

Todo lo que viene después de `#` en una línea es un comentario: Python lo ignora.

```python
# Esto es un comentario
print("Esto sí se ejecuta")  # y esto también es comentario
```

```quiz
question: ¿Qué muestra print("a", "b", sep="")?
options:
  - "a b"
  - "ab"
  - "a,b"
answer: 1
explain: Con sep="" no se pone nada entre los valores.
```

> [!CAUTION]
> En Python la indentación (los espacios al inicio de la línea) tiene significado. Si pones un espacio antes de `print` sin motivo, aparece un `IndentationError`. Por ahora, todas tus líneas empiezan en la columna cero.
