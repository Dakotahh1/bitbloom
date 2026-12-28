---
title: Cartel con comillas
difficulty: media
minutes: 6
tags:
  - print
  - escape
summary: Combina comillas, barras y tabulaciones en una misma salida.
hints:
  - Puedes usar comillas simples por fuera para no tener que escapar las dobles de adentro.
  - text: Entre "Ruta:" y la comilla de apertura hay un \t.
    after: 2
tests:
  - in: ''
    out: "Ruta:\t\"C:\\Users\\pip\\notas.txt\"\nPip dice: 'Vamos bien'\n"
---

Muestra exactamente esto. Entre `Ruta:` y la comilla hay **una tabulación**, no espacios:

```output
Ruta:	"C:\Users\pip\notas.txt"
Pip dice: 'Vamos bien'
```

<!-- plantilla -->
```python
print()
```

<!-- solucion -->
```python
print('Ruta:\t"C:\\Users\\pip\\notas.txt"')
print("Pip dice: 'Vamos bien'")
```

<!-- explicacion -->
Si el texto va entre comillas simples, las dobles de adentro no necesitan escape, y al revés. Lo que sí necesita escape son las barras de la ruta: cada `\` se escribe `\\`. Y ojo: `\n` dentro de `\notas` sería un salto de línea, otra razón para duplicar la barra.

<!-- pasos -->
1. Elige con qué comillas rodear cada texto: conviene usar las que no aparecen adentro.
2. Escribe la tabulación con su secuencia de escape.
3. Cada barra invertida de la ruta se escribe doble.

<!-- ojo -->
Entre la palabra Ruta y la comilla hay una tabulación, no espacios.

<!-- pregunta -->
```quiz
question: ¿Qué muestra print("C:\\notas")?
options:
  - C:\\notas
  - C:\notas
  - "C: y, en otra línea, otas"
answer: 1
explain: Dos barras seguidas muestran una sola. Con una, \n sería un salto de línea.
```
