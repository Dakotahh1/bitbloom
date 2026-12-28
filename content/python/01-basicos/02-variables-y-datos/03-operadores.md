---
title: Operadores y f-strings
minutes: 12
---

## Operadores aritméticos

| Operador | Operación | Ejemplo | Resultado |
| --- | --- | --- | --- |
| `+` | suma | `7 + 2` | `9` |
| `-` | resta | `7 - 2` | `5` |
| `*` | multiplicación | `7 * 2` | `14` |
| `/` | división | `7 / 2` | `3.5` |
| `//` | división entera | `7 // 2` | `3` |
| `%` | resto | `7 % 2` | `1` |
| `**` | potencia | `7 ** 2` | `49` |

Ojo con la división: en Python, `/` siempre da un `float`, incluso `8 / 2` da `4.0`. Si quieres la parte entera, usa `//`.

`//` y `%` trabajan juntos: `//` dice cuántas veces cabe un número en otro y `%` cuánto sobra.

```pip
idea: "`//` dice cuántas veces cabe un número en otro y `%`, cuánto sobra. Juntos sirven para repartir y para cambiar de unidad."
question: Tienes 23 huevos y cajas de 6. ¿Qué operación dice cuántos huevos sobran?
options:
  - "23 / 6"
  - "23 // 6"
  - "23 % 6"
answer: 2
explain: "23 // 6 da las 3 cajas que se llenan, y 23 % 6, los 5 huevos que sobran."
```

```python run
minutos = 135
horas = minutos // 60
resto = minutos % 60
print(minutos, "minutos son", horas, "h y", resto, "min")
```

## Precedencia

Primero se calcula `**`, después `*`, `/`, `//` y `%`, y al final `+` y `-`. Con paréntesis cambias el orden:

```python
promedio = (n1 + n2) / 2     # correcto
malo = n1 + n2 / 2           # divide solo n2
```

## Funciones útiles

- `round(x, n)` redondea `x` a `n` decimales, y `round(x)` al entero más cercano. Si `x` está justo en la mitad, elige el par: `round(2.5)` da `2` y `round(3.5)` da `4`.
- `abs(x)` entrega el valor absoluto.
- `max(a, b, ...)` y `min(a, b, ...)` entregan el mayor y el menor.

## Atajos de asignación

`x += 5` es lo mismo que `x = x + 5`. También existen `-=`, `*=`, `/=` y `//=`. El `x++` de otros lenguajes no existe en Python.

## Mostrar resultados con f-strings

Para armar textos con valores, lo más cómodo es una **f-string**: un texto con una `f` antes de las comillas, donde lo que va entre llaves se reemplaza por su valor.

```python run
nombre = "Tomás"
nota1 = 5.5
nota2 = 6.2
promedio = (nota1 + nota2) / 2
print(f"{nombre} tiene promedio {promedio}")
print(f"Con un decimal: {promedio:.1f}")
print(f"Con dos decimales: {promedio:.2f}")
```

Lo que va después de los dos puntos es el **formato**: `.1f` muestra un decimal y `.2f` dos. Entre las llaves puedes poner cualquier expresión, como `{precio * 2}`.

Con los enteros, el formato `02d` completa con un cero a la izquierda hasta tener dos cifras. Es lo que se usa para las horas:

```python run
hora = 8
minutos = 5
print(f"{hora:02d}:{minutos:02d}")
```

```pip
idea: El formato cambia cómo se muestra el número, no cuánto vale la variable.
question: x vale 2.718 y haces print(f"{x:.1f}"). ¿Cuánto vale x después?
options:
  - "2.7"
  - "2.718"
  - El texto 2.7
answer: 1
explain: La f-string arma un texto con el número redondeado. La variable sigue igual.
```

> [!NOTE]
> Entre la `f` y la comilla no puede haber espacios: `f "texto"` es un error.

```quiz
question: ¿Cuánto vale 17 // 5?
options:
  - "3.4"
  - "3"
  - "2"
answer: 1
explain: "// es la división entera: 5 cabe 3 veces en 17. El resto (2) se obtiene con %."
```
