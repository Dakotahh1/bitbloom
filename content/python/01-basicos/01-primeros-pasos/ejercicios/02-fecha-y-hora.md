---
title: Fecha y hora
difficulty: facil
minutes: 5
tags:
  - print
  - sep
  - end
summary: Usa sep y end para armar una salida sin concatenar textos.
hints:
  - 'sep cambia lo que va entre los valores: print(15, 3, 2026, sep="/")'
  - text: Para que el segundo print siga en la misma línea, el primero necesita end con un espacio.
    after: 2
tests:
  - in: ''
    out: |
      15/03/2026 08:30
---

Muestra esta fecha con su hora:

```output
15/03/2026 08:30
```

La fecha y la hora deben salir de **dos llamadas distintas** a `print`. Usa `sep` para las barras y los dos puntos, y `end` para el espacio entre las dos.

El día, el año y los minutos van como números. El mes y la hora llevan un cero a la izquierda, y `print(8)` muestra `8`, no `08`: por eso esos dos van como texto, `"03"` y `"08"`.

<!-- plantilla -->
```python
print(15, 3, 2026)
print("08", 30)
```

<!-- solucion -->
```python
print(15, "03", 2026, sep="/", end=" ")
print("08", 30, sep=":")
```

<!-- explicacion -->
El primer `print` usa `sep="/"` para unir la fecha y `end=" "` para que, en vez de saltar de línea, deje un espacio. El segundo usa `sep=":"`. Como `3` se mostraría sin el cero, el mes también va como texto `"03"`.

<!-- pasos -->
1. La primera instrucción muestra el día, el mes y el año, con una barra entre ellos.
2. Esa misma instrucción termina con un espacio, en lugar de saltar de línea.
3. La segunda muestra la hora y los minutos, con dos puntos entre ellos.

<!-- ojo -->
Dos de los datos llevan un cero adelante, y entre el año y la hora va un solo espacio.

<!-- pregunta -->
```quiz
question: ¿Qué muestra print(10, 45, sep=":", end=" ")?
options:
  - "10 45:"
  - "10:45 y un espacio al final"
  - "10:45: y un salto de línea"
answer: 1
explain: Lo de sep va entre los valores y lo de end, al final.
```
