---
title: if, elif y else
minutes: 12
---

Para que un programa tome decisiones se usa `if`. Si la condición es verdadera, se ejecuta el bloque que va debajo; si no, se salta.

```python run
nota = float(input("Nota: "))

if nota >= 4.0:
    print("Aprobado")
else:
    print("Reprobado")
print("Fin")
```

## La indentación es parte del código

En Python, lo que pertenece al `if` se reconoce por la **indentación**: las líneas que están corridas hacia la derecha (cuatro espacios es la costumbre) forman el bloque. La línea `print("Fin")` vuelve al margen, así que ya no es parte del `if` ni del `else` y se ejecuta siempre.

```pip
idea: La sangría decide qué líneas son del `if`. La primera que vuelve al margen ya está fuera y se ejecuta siempre.
question: La nota es 3.0 y se ejecuta el else. ¿Sale también Fin, que está pegado al margen?
options:
  - No, ya se ejecutó el else
  - Sí, sale siempre
  - Solo si la nota es 4.0 o más
answer: 1
explain: "Esa línea no es parte del if ni del else: el programa llega a ella por cualquiera de los dos caminos."
```

No olvides los dos puntos al final de la línea del `if` y del `else`. Si faltan, Python marca un `SyntaxError`; si la indentación está mal, un `IndentationError`.

## Comparaciones

| Operador | Significa |
| --- | --- |
| `==` | igual a |
| `!=` | distinto de |
| `<` y `>` | menor que, mayor que |
| `<=` y `>=` | menor o igual, mayor o igual |

El resultado de una comparación es un valor de tipo `bool`: `True` o `False`.

> [!WARNING]
> `=` asigna y `==` compara. `if x = 5:` es un error de sintaxis en Python.

## Más de dos caminos con elif

`elif` (abreviación de "else if") agrega otra condición. Python revisa las condiciones en orden y ejecuta solo el primer bloque cuya condición sea verdadera:

```python run
temperatura = 18

if temperatura < 10:
    print("Lleva parka")
elif temperatura < 20:
    print("Lleva un chaleco")
else:
    print("Polera nomás")
```

Cambia el valor y vuelve a ejecutar. En el `elif` no hace falta preguntar `temperatura >= 10`: si el programa llegó ahí, la primera condición ya fue falsa.

```pip
idea: "Se ejecuta un solo bloque: el primero cuya condición se cumple. Por eso se pregunta antes lo más exigente."
```

## Decisiones dentro de decisiones

Un `if` puede ir dentro de otro. Cada nivel lleva cuatro espacios más:

```python run
edad = 20
tiene_licencia = False

if edad >= 18:
    if tiene_licencia:
        print("Puede manejar")
    else:
        print("Necesita sacar licencia")
else:
    print("Todavía no tiene edad")
```

```quiz
question: "Con x = 15, ¿qué muestra? if x > 10: print('A') elif x > 5: print('B') else: print('C')"
options:
  - "A"
  - "A y B"
  - "B"
answer: 0
explain: "La primera condición es verdadera, así que se ejecuta su bloque y las demás ya no se revisan."
```
