---
title: Lista de espera
difficulty: facil
minutes: 6
tags:
  - cortes
  - tolist
summary: Usa índices y cortes para responder preguntas sobre una fila de espera.
hints:
  - fila[:3] son los tres primeros y fila[-1] es el último. Con tolist() se muestran como lista.
  - text: fila[::-1] recorre la fila al revés y fila[::2] toma uno sí y uno no, desde el primero.
    after: 2
tests:
  - in: |
      Ana Beto Caro Dani Eli Fran Gael
    out: |
      En espera: 7
      Próximos: ['Ana', 'Beto', 'Caro']
      Último en llegar: Gael
      Al revés: ['Gael', 'Fran', 'Eli', 'Dani', 'Caro', 'Beto', 'Ana']
      Uno sí, uno no: ['Ana', 'Caro', 'Eli', 'Gael']
  - in: |
      Zoe
    hidden: true
    out: |
      En espera: 1
      Próximos: ['Zoe']
      Último en llegar: Zoe
      Al revés: ['Zoe']
      Uno sí, uno no: ['Zoe']
  - in: |
      Iván Juli Kai Lía
    hidden: true
    out: |
      En espera: 4
      Próximos: ['Iván', 'Juli', 'Kai']
      Último en llegar: Lía
      Al revés: ['Lía', 'Kai', 'Juli', 'Iván']
      Uno sí, uno no: ['Iván', 'Kai']
---

La entrada trae, en una línea, los nombres de las personas que esperan atención, en orden de llegada. Muestra cuántas personas esperan, los tres próximos en ser atendidos, el último en llegar, la fila al revés y, por último, uno sí y uno no desde el primero. Muestra las listas con `tolist()`.

Con la entrada `Ana Beto Caro Dani Eli Fran Gael`:

```output
En espera: 7
Próximos: ['Ana', 'Beto', 'Caro']
Último en llegar: Gael
Al revés: ['Gael', 'Fran', 'Eli', 'Dani', 'Caro', 'Beto', 'Ana']
Uno sí, uno no: ['Ana', 'Caro', 'Eli', 'Gael']
```

<!-- plantilla -->
```python
import numpy as np

fila = np.array(input().split())

```

<!-- solucion -->
```python
import numpy as np

fila = np.array(input().split())
print("En espera:", fila.size)
print("Próximos:", fila[:3].tolist())
print("Último en llegar:", fila[-1])
print("Al revés:", fila[::-1].tolist())
print("Uno sí, uno no:", fila[::2].tolist())
```

<!-- explicacion -->
Los cortes de un arreglo funcionan igual que los de una lista. Si la fila tiene menos de tres personas, `fila[:3]` entrega las que haya, sin error.

<!-- pasos -->
1. Cuántas personas esperan es el tamaño del arreglo.
2. Los tres próximos son un corte desde el principio, y el último en llegar está al final.
3. Para la fila al revés, recorre todo con un paso hacia atrás.
4. Para uno sí y uno no, recorre todo de dos en dos.

<!-- ojo -->
Las listas se muestran con comillas y comas, como una lista de Python.

<!-- pregunta -->
```quiz
question: Esperan Ana, Beto, Caro y Dani. ¿Qué lista muestra la última línea?
options:
  - "['Ana', 'Caro']"
  - "['Beto', 'Dani']"
  - "['Ana', 'Beto']"
answer: 0
explain: "Desde el primero: Ana sí, Beto no, Caro sí y Dani no."
```
