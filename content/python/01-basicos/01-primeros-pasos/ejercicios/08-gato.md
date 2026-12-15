---
title: Un gato con barras
difficulty: dificil
minutes: 8
tags:
  - print
  - escape
summary: Dibuja un gato con barras invertidas y comillas sin que Python las confunda con secuencias de escape.
hints:
  - Cada barra invertida que quieras mostrar se escribe doble, \\.
  - text: Ojo con la ruta. En "\nala", la barra y la n juntas son un salto de línea.
    after: 2
  - text: Para la línea de las comillas dobles, encierra el texto entre comillas simples.
    after: 3
tests:
  - in: ''
    out: |2
       /\_/\
      ( o.o )  "Miau"
       > ^ <   Foto: C:\gatos\nala.png
---

Muestra exactamente este dibujo. Respeta los espacios del comienzo de cada línea:

```output
 /\_/\
( o.o )  "Miau"
 > ^ <   Foto: C:\gatos\nala.png
```

<!-- plantilla -->
```python
print(" /\_/\")
```

<!-- solucion -->
```python
print(" /\\_/\\")
print('( o.o )  "Miau"')
print(" > ^ <   Foto: C:\\gatos\\nala.png")
```

<!-- explicacion -->
La plantilla ni siquiera se ejecuta: la última barra, `\"`, se lee como una comilla escapada y el texto nunca se cierra. En la ruta pasa algo más silencioso, porque `\n` de `\nala` es un salto de línea y el dibujo se rompería sin ningún error. Duplicar todas las barras evita las dos trampas. Las comillas dobles de "Miau" se muestran sin escape si el texto va entre comillas simples.
