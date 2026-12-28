---
title: Errores que no avisan
minutes: 10
---

Los errores más difíciles no son los que detienen el programa, sino los que lo dejan terminar con un resultado equivocado. Python no puede saber qué querías calcular; solo hace lo que escribiste. A estos se les llama **errores de lógica**.

## Precedencia de operadores

```python run
nota1 = 5.0
nota2 = 7.0
promedio = nota1 + nota2 / 2
print(promedio)
```

Muestra `8.5`, una nota imposible. La división se calcula antes que la suma, así que en realidad se hizo `5.0 + 3.5`. Faltan paréntesis: `(nota1 + nota2) / 2`.

```pip
idea: Que un programa termine no significa que esté bien. Pruébalo con datos de los que ya sabes el resultado.
question: El programa termina sin avisos, pero dice que el promedio de 5 y 7 es 8.5. ¿Qué tipo de error tiene?
options:
  - De sintaxis
  - De ejecución
  - De lógica
answer: 2
explain: Python hizo lo que está escrito. Lo que está mal es la cuenta.
```

## Condiciones imposibles o siempre verdaderas

```python
if x < 0 and x > 10:
    print("Fuera de rango")
```

Ningún número es menor que 0 y mayor que 10 al mismo tiempo, así que ese mensaje nunca aparece. Lo que se quería era `or`.

Otro caso clásico:

```python
if respuesta == "si" or "SI":
    print("Confirmado")
```

Esa condición siempre es verdadera, porque se lee como `(respuesta == "si") or ("SI")`, y un texto no vacío cuenta como verdadero. Lo correcto es `respuesta == "si" or respuesta == "SI"`, o mejor `respuesta in ("si", "SI")`.

## Ciclos que no terminan

Los ciclos se ven en el módulo que viene. Por ahora basta con la idea: `while` repite su bloque mientras la condición sea verdadera.

```python
i = 1
while i <= 5:
    print(i)
```

Nadie cambia `i`, así que la condición siempre es verdadera. Falta `i = i + 1` dentro del ciclo. En Bitbloom, un programa que no termina se detiene después de unos segundos con un aviso.

## Cómo encontrarlos

- **Prueba con datos que conoces.** Si sabes que el promedio de 5 y 7 es 6, prueba con eso primero.
- **Agrega `print` temporales** para ver cuánto valen las variables en cada paso.
- **Revisa los bordes**: el primer y el último dato, el cero, los negativos, el valor que cae justo en un límite.

> [!NOTE]
> El corrector de Bitbloom usa casos de prueba ocultos justamente para atrapar estos errores. Si tu programa pasa los casos visibles pero falla en los ocultos, casi siempre es un borde que no consideraste.

```quiz
question: "¿Por qué if edad > 18 or < 65: es un error?"
options:
  - "Porque falta repetir la variable en la segunda condición"
  - "Porque or no existe en Python"
  - "Porque 18 debería ir entre comillas"
answer: 0
explain: "Cada lado del or debe ser una condición completa: edad > 18 or edad < 65. Python marca un SyntaxError."
```
