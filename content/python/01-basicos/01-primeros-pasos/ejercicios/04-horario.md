---
title: El horario de la semana
difficulty: facil
minutes: 4
tags:
  - print
  - sep
summary: Muestra un horario usando sep para poner los separadores entre los datos.
hints:
  - El separador puede ser cualquier texto, también uno con espacios a los lados.
  - text: Cada línea es un print con tres valores y sep=" | ".
    after: 2
tests:
  - in: ''
    out: |
      Lunes | 08:15 | Programación
      Miércoles | 10:00 | Cálculo
      Viernes | 14:30 | Física
---

Muestra este horario. Escribe el día, la hora y el ramo como **tres valores separados por comas** dentro de cada `print`, y deja que `sep` ponga las barras:

```output
Lunes | 08:15 | Programación
Miércoles | 10:00 | Cálculo
Viernes | 14:30 | Física
```

<!-- plantilla -->
```python
print("Lunes", "08:15", "Programación")
```

<!-- solucion -->
```python
print("Lunes", "08:15", "Programación", sep=" | ")
print("Miércoles", "10:00", "Cálculo", sep=" | ")
print("Viernes", "14:30", "Física", sep=" | ")
```

<!-- explicacion -->
Sin `sep`, `print` separa los valores con un espacio. Con `sep=" | "`, pone ese texto completo entre cada par de valores, pero no antes del primero ni después del último. Así los datos quedan escritos una sola vez y el formato se cambia en un solo lugar.

<!-- pasos -->
1. Escribe una instrucción por día, con sus tres valores separados por comas.
2. Pon en el separador la barra, con un espacio a cada lado.
3. Haz lo mismo en las tres líneas.

<!-- ojo -->
La barra tiene un espacio antes y otro después.

<!-- pregunta -->
```quiz
question: Con tres valores en un print, ¿cuántas veces sale el separador?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: "Va solo entre los valores: no sale ni al comienzo ni al final."
```
