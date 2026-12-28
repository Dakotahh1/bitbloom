---
title: Definir tus propias funciones
minutes: 14
---

Ya usaste funciones que vienen con Python: `print`, `input`, `int`, `round`, `abs`. Les entregas datos entre paréntesis, hacen su trabajo y, a veces, devuelven un resultado. Ahora vas a escribir las tuyas.

```python run
def cuadrado(numero):
    resultado = numero * numero
    return resultado

x = cuadrado(4)
print(x)
print(cuadrado(9))
```

## Las partes de una función

```python
def cuadrado(numero):
    resultado = numero * numero
    return resultado
```

- `def` indica que empieza la definición de una función.
- `cuadrado` es su nombre. Elige uno que diga lo que hace.
- `numero` es el **parámetro**: el dato que la función necesita. Dentro de ella funciona como una variable normal.
- El bloque indentado es el cuerpo, las instrucciones que se ejecutan.
- `return` termina la función y entrega el resultado a quien la llamó.

Definir una función no la ejecuta. Solo cuando escribes `cuadrado(4)` se **llama**: el 4 (el **argumento**) se asigna al parámetro `numero`, se ejecuta el cuerpo y la llamada completa se reemplaza por el valor devuelto.

```pip
idea: Definir una función solo la deja lista. Se ejecuta cuando la llamas, y la llamada vale lo que entrega su `return`.
question: cuadrado(n) devuelve n por sí mismo. ¿Qué muestra print(cuadrado(3) + 1)?
options:
  - "9"
  - "10"
  - "16"
answer: 1
explain: La llamada se reemplaza por 9, y después se suma 1.
```

Python no acepta una función sin cuerpo. Mientras no lo escribes, se deja un `pass`, que no hace nada:

```python
def area(base, altura):
    pass
```

Las plantillas de los ejercicios traen las funciones así. Reemplaza el `pass` por tu código.

## Parámetros y argumentos

Los parámetros son los nombres en la definición; los argumentos son los valores concretos de cada llamada:

```python run
def suma(a, b):          # a y b son parámetros
    return a + b

print(suma(3, 5))        # 3 y 5 son argumentos
x = 10
print(suma(x, x * 2))    # los argumentos pueden ser expresiones
```

## Funciones que no devuelven nada

Algunas funciones solo realizan una acción, como mostrar algo. No necesitan `return`:

```python run
def linea(largo):
    print("-" * largo)

linea(20)
print("  Boleta electrónica")
linea(20)
```

Si una función no tiene `return`, devuelve el valor especial `None`, que significa "nada". Por eso `x = linea(5)` deja `x` en `None`.

```pip
idea: Mostrar no es devolver. `print` deja el valor en la pantalla; `return` se lo entrega a quien llamó.
question: doble(x) solo hace print(2 * x). ¿Qué queda en r después de r = doble(4)?
options:
  - "8"
  - None
  - El texto 8
answer: 1
explain: El 8 se vio en la pantalla, pero la función no entregó nada.
```

## return termina la función

Apenas se ejecuta un `return`, la función termina, aunque queden líneas abajo. Eso permite salir antes cuando ya tienes la respuesta:

```python run
def es_par(n):
    if n % 2 == 0:
        return True
    return False

print(es_par(10), es_par(7))
```

## El programa principal

La costumbre es escribir primero todas las funciones y al final el **programa principal**: las instrucciones que leen datos, llaman a las funciones y muestran resultados.

```python run
def factorial(n):
    resultado = 1
    for i in range(1, n + 1):
        resultado *= i
    return resultado

# programa principal
numero = 6
print(f"{numero}! = {factorial(numero)}")
```

> [!IMPORTANT]
> Python lee el archivo de arriba hacia abajo. Una función tiene que estar definida antes de la línea que la llama; por eso las definiciones van primero.

```quiz
question: ¿Qué devuelve una función que no tiene return?
options:
  - "0"
  - "None"
  - "Un error"
answer: 1
explain: "Sin return, la función termina y devuelve None, el valor que en Python representa la ausencia de valor."
```
