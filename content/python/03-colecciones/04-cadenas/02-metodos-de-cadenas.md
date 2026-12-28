---
title: Métodos de las cadenas
minutes: 14
---

Los textos traen muchos métodos. Recuerda que ninguno modifica el texto original: todos devuelven un resultado nuevo.

## Mayúsculas y minúsculas

| Método | Resultado con `"hola Mundo"` |
| --- | --- |
| `upper()` | `"HOLA MUNDO"` |
| `lower()` | `"hola mundo"` |
| `capitalize()` | `"Hola mundo"` |
| `title()` | `"Hola Mundo"` |

## Limpiar y reemplazar

```python run
entrada = "   12.345.678-5   "
limpia = entrada.strip()
sin_puntos = limpia.replace(".", "")
print(f"[{limpia}]")
print(sin_puntos)
```

- `strip()` quita los espacios del principio y del final.
- `replace(viejo, nuevo)` cambia todas las apariciones de un texto por otro.

## Separar y unir

`split()` corta un texto y entrega una **lista** con los pedazos. Sin argumentos, corta por los espacios; con un argumento, corta por ese separador. `join` hace lo contrario: une una lista de textos usando un separador.

```python run
linea = "Ana 5.5 6.0 7.0"
partes = linea.split()
print(partes)

fecha = "15/03/2026"
dia, mes, anio = fecha.split("/")
print(dia, mes, anio)

palabras = ["Fundamentos", "de", "Algoritmos"]
print("-".join(palabras))
```

`split` es la forma habitual de leer varios datos escritos en una misma línea:

```python
numeros = input().split()          # lista de textos
a = int(numeros[0])
b = int(numeros[1])
```

```pip
idea: "`split` entrega una lista de textos. Si eran números, todavía hay que convertirlos."
question: Escribes 4 5. ¿Qué queda en p después de p = input().split()?
options:
  - "[4, 5]"
  - "['4', '5']"
  - "'4 5'"
answer: 1
explain: Son dos textos. Para sumarlos hay que pasarlos por int.
```

## Buscar y contar

| Método | Devuelve |
| --- | --- |
| `find(x)` | la posición de la primera aparición de `x`, o `-1` si no está |
| `count(x)` | cuántas veces aparece `x` |
| `startswith(x)` | `True` si el texto empieza con `x` |
| `endswith(x)` | `True` si termina con `x` |

```python run
correo = "estudiante@correo.cl"
arroba = correo.find("@")
print("Usuario:", correo[:arroba])
print("Dominio:", correo[arroba + 1:])
print(correo.endswith(".cl"))
```

## Preguntar por el contenido

| Método | Es `True` si |
| --- | --- |
| `isdigit()` | todos los caracteres son dígitos |
| `isalpha()` | todos son letras |
| `isspace()` | todos son espacios |
| `isupper()` / `islower()` | todas las letras son mayúsculas / minúsculas |

```python run
dato = input("Ingresa tu edad: ")
if dato.isdigit():
    print("En diez años tendrás", int(dato) + 10)
else:
    print("Eso no es un número entero")
```

Revisar con `isdigit()` antes de convertir evita el `ValueError` de `int()`.

```pip
idea: "`isdigit()` dice si todos los caracteres son dígitos. Un signo o un punto ya no lo son."
question: ¿Qué entrega "-5".isdigit()?
options:
  - "True"
  - "False"
  - Un error
answer: 1
explain: El signo menos no es un dígito, aunque -5 sea un número.
```

> [!TIP]
> Los métodos se pueden encadenar, porque cada uno devuelve un texto nuevo: `entrada.strip().lower().replace(" ", "")` limpia, pasa a minúscula y quita los espacios en una sola línea.

```quiz
question: ¿Qué devuelve "a,b,,c".split(",")?
options:
  - "['a', 'b', 'c']"
  - "['a', 'b', '', 'c']"
  - "['a,b,,c']"
answer: 1
explain: "Cuando se indica un separador, cada coma corta el texto, y entre las dos comas seguidas queda un texto vacío."
```
