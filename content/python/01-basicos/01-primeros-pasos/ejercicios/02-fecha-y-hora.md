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

Usando **números** (no textos) para el día, el mes, el año, la hora y los minutos, muestra:

```output
15/03/2026 08:30
```

La fecha y la hora deben salir de **dos llamadas distintas** a `print`. Usa `sep` y `end`.

Detalle: `print(8)` muestra `8`, no `08`. Para el cero a la izquierda, pon el texto `"08"` en ese único caso.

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
