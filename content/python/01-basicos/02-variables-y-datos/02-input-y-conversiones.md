---
title: Leer datos con input
minutes: 10
---

`input` detiene el programa, espera que el usuario escriba algo y presione Enter, y devuelve lo que escribió:

```python run
nombre = input("¿Cómo te llamas? ")
print("Hola,", nombre)
```

El texto entre paréntesis es opcional: es el mensaje que se muestra antes de esperar el dato.

## input siempre devuelve texto

Esto es lo que más confunde al principio. Aunque el usuario escriba un número, `input` entrega un `str`:

```python run
edad = input("Edad: ")
print(edad + 1)
```

Ese programa falla con un `TypeError`, porque no se puede sumar texto con un número. Para trabajar con el dato como número, hay que **convertirlo**:

| Función | Convierte a | Ejemplo |
| --- | --- | --- |
| `int(x)` | entero | `int("19")` es `19` |
| `float(x)` | decimal | `float("5.8")` es `5.8` |
| `str(x)` | texto | `str(19)` es `"19"` |

```pip
idea: "`input` siempre entrega texto, aunque escribas un número. Conviértelo antes de hacer cuentas."
question: Escribes 3 y después 4. ¿Qué muestra print(input() + input())?
options:
  - "7"
  - "34"
  - Un error
answer: 1
explain: Son dos textos, y sumar textos los pega uno después del otro.
```

Lo normal es convertir en la misma línea en que lees:

```python run
edad = int(input("Edad: "))
print("El próximo año vas a tener", edad + 1)
```

> [!WARNING]
> `int("5.8")` falla con un `ValueError`, porque "5.8" no es un entero válido. Si el dato puede tener decimales, usa `float`.

## Varios datos

En los ejercicios de este curso, cada dato llega en su propia línea, así que haces un `input` por dato:

```python
largo = float(input())
ancho = float(input())
```

> [!TIP]
> Los mensajes como "Edad: " son útiles para quien usa el programa, pero el corrector de Bitbloom los ignora. En los ejercicios puedes escribir `input()` sin mensaje.

```quiz
question: Si el usuario escribe 7, ¿qué muestra print(input() * 2)?
options:
  - "14"
  - "77"
  - "Un error"
answer: 1
explain: "input devuelve el texto \"7\", y multiplicar un texto por 2 lo repite: \"77\"."
```
