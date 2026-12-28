---
title: Saludo doble
difficulty: facil
minutes: 3
tags:
  - print
summary: Muestra dos líneas de texto exactamente como se piden.
hints:
  - Un print por línea es suficiente.
  - text: Revisa mayúsculas, tildes y la coma, la salida debe ser idéntica.
    after: 2
tests:
  - in: ''
    out: |
      Hola, Bitbloom
      Estoy aprendiendo Python
---

Escribe un programa que muestre exactamente estas dos líneas:

```output
Hola, Bitbloom
Estoy aprendiendo Python
```

<!-- plantilla -->
```python
# Escribe tu programa aquí
```

<!-- solucion -->
```python
print("Hola, Bitbloom")
print("Estoy aprendiendo Python")
```

<!-- explicacion -->
Cada `print` termina con un salto de línea, así que dos llamadas producen dos líneas.

<!-- pasos -->
1. Usa una instrucción para cada línea.
2. Escribe cada texto entre comillas, igual que en el enunciado.

<!-- ojo -->
Las mayúsculas, la coma y los espacios tienen que ser los mismos.

<!-- pregunta -->
```quiz
question: ¿Qué pasa si escribes el texto sin comillas?
options:
  - Sale igual
  - Sale sin la coma
  - Python da un error
answer: 2
explain: Sin comillas, Python cree que son instrucciones y no las entiende.
```
