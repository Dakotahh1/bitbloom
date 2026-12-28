---
title: Repetir con while
minutes: 14
---

Un **ciclo** repite un bloque de instrucciones. El ciclo `while` lo repite **mientras** una condición sea verdadera:

```python run
i = 1
while i <= 5:
    print("Vuelta", i)
    i = i + 1
print("Listo")
```

Así lo ejecuta Python:

1. Revisa la condición `i <= 5`. Si es verdadera, entra al bloque.
2. Ejecuta el bloque completo: muestra el número y suma 1 a `i`.
3. Vuelve al paso 1. Cuando `i` llega a 6, la condición es falsa y el programa sigue con lo que viene después del ciclo.

```pip
idea: La condición se revisa antes de cada vuelta, nunca en la mitad. Una vez que entra, el bloque se ejecuta completo.
question: i vale 5 y la condición es i <= 5. Dentro del ciclo van i = i + 1 y después print(i). ¿Qué muestra esa última vuelta?
options:
  - "5"
  - "6"
  - Nada, porque 6 ya no cumple
answer: 1
explain: La condición se revisa recién al volver arriba, así que el print de esa vuelta alcanza a ejecutarse.
```

Como en el `if`, lo que pertenece al ciclo se reconoce por la indentación.

> [!WARNING]
> Si nada dentro del ciclo hace que la condición se vuelva falsa, el ciclo nunca termina. Si olvidas `i = i + 1` en el ejemplo, se muestra "Vuelta 1" para siempre. En Bitbloom el programa se detiene solo después de unos segundos.

## Contadores y acumuladores

Dos patrones aparecen en casi todos los ciclos:

- Un **contador** suma de a uno para saber cuántas veces pasó algo: `cantidad += 1`.
- Un **acumulador** va juntando valores: `total += precio`.

Ambos se inicializan antes del ciclo.

```python run
n = 1
suma = 0
while n <= 100:
    suma += n
    n += 1
print("La suma del 1 al 100 es", suma)
```

## Valor centinela

Cuando no sabes cuántos datos vendrán, puedes leer hasta que llegue un valor especial que marque el final, el **centinela**. Por ejemplo, sumar precios hasta que se ingrese 0:

```python run
total = 0
productos = 0
precio = int(input("Precio (0 para terminar): "))
while precio != 0:
    total += precio
    productos += 1
    precio = int(input("Precio (0 para terminar): "))
print(f"{productos} productos, total {total}")
```

Se lee un dato antes del ciclo y otro al final de cada vuelta. Así el centinela nunca se procesa como si fuera un dato.

```pip
idea: Con un centinela se lee un dato antes del ciclo y otro al final de cada vuelta. Así el valor que marca el final nunca se procesa.
question: Olvidas leer el dato nuevo dentro del ciclo. ¿Qué pasa?
options:
  - El ciclo da una sola vuelta
  - El ciclo no termina nunca
  - Python da un error
answer: 1
explain: El dato no cambia, así que la condición se sigue cumpliendo para siempre.
```

## Validar datos

Otro uso típico es insistir hasta que el dato sea correcto:

```python run
nota = float(input("Nota entre 1.0 y 7.0: "))
while nota < 1.0 or nota > 7.0:
    print("Esa nota no es válida")
    nota = float(input("Nota entre 1.0 y 7.0: "))
print("Nota registrada:", nota)
```

## break

`break` sale del ciclo de inmediato, aunque la condición siga siendo verdadera. Es útil cuando la razón para terminar se descubre en medio del bloque:

```python run
numero = 2
while True:
    if numero * numero > 500:
        break
    numero += 1
print("El primer número cuyo cuadrado supera 500 es", numero)
```

`while True` es un ciclo que, por sí solo, nunca termina: depende de que un `break` lo corte.

```quiz
question: "¿Cuántas veces se muestra Hola? i = 10 / while i > 0: print('Hola'); i = i - 3"
options:
  - "3"
  - "4"
  - "Infinitas veces"
answer: 1
explain: "i toma los valores 10, 7, 4 y 1. Después pasa a -2 y la condición i > 0 es falsa."
```
