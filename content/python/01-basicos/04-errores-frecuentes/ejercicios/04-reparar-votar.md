---
title: Repara el programa de las elecciones
difficulty: facil
minutes: 5
tags:
  - errores
  - SyntaxError
  - IndentationError
summary: El programa no alcanza a ejecutarse. Corrige los errores de sintaxis y de indentación.
hints:
  - Python muestra un error de sintaxis a la vez. Corrige el que indica, vuelve a ejecutar y sigue con el próximo.
  - text: Revisa los dos puntos al final del if, que cada texto cierre sus comillas y que lo que va dentro del else esté corrido hacia la derecha.
    after: 2
tests:
  - in: '18'
    out: |
      Puede votar
  - in: '17'
    out: |
      Todavía no puede votar
  - in: '40'
    hidden: true
    out: |
      Puede votar
  - in: '0'
    hidden: true
    out: |
      Todavía no puede votar
---

Este programa lee una edad y dice si la persona puede votar, lo que en Chile se puede desde los 18 años. Pero tiene tres errores y Python ni siquiera alcanza a ejecutarlo. Corrígelo.

Con la entrada `17`:

```output
Todavía no puede votar
```

<!-- plantilla -->
```python
edad = int(input())
if edad >= 18
    print("Puede votar)
else:
print("Todavía no puede votar")
```

<!-- solucion -->
```python
edad = int(input())
if edad >= 18:
    print("Puede votar")
else:
    print("Todavía no puede votar")
```

<!-- explicacion -->
Los tres errores se detectan antes de ejecutar, así que el programa no hace nada, ni siquiera leer la edad. Faltaban los dos puntos al final del `if`, la comilla de cierre de "Puede votar" y la indentación del `print` que va dentro del `else`. Python informa uno por vez, el primero que encuentra al leer de arriba hacia abajo.

<!-- pasos -->
1. Ejecuta y mira qué línea marca Python.
2. Revisa cómo termina la línea que pregunta por la edad.
3. Revisa que cada texto abra y cierre sus comillas.
4. Revisa la sangría de las líneas que muestran algo.

<!-- ojo -->
Python avisa de un error a la vez: al corregir uno aparece el siguiente.
