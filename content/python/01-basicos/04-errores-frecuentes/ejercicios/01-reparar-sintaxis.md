---
title: Repara el programa del promedio
difficulty: facil
minutes: 6
tags:
  - errores
  - SyntaxError
  - IndentationError
summary: El programa tiene errores de sintaxis e indentación. Encuéntralos y corrígelos.
hints:
  - Ejecuta el programa y lee la última línea del error. Te dice el tipo de error y la línea.
  - text: Revisa los dos puntos al final de if y else, y que los print dentro de ellos tengan sangría.
    after: 2
tests:
  - in: |-
      5.0
      6.0
      7.0
    out: |
      Promedio: 6.0
      Aprobado
  - in: |-
      3.0
      4.0
      3.5
    out: |
      Promedio: 3.5
      Reprobado
  - in: |-
      4.0
      4.0
      4.0
    hidden: true
    out: |
      Promedio: 4.0
      Aprobado
  - in: |-
      1.0
      2.5
      6.8
    hidden: true
    out: |
      Promedio: 3.4
      Reprobado
---

Este programa debería leer tres notas, mostrar su promedio con un decimal y decir si el estudiante aprueba (promedio de 4.0 o más). Pero quien lo escribió lo dejó con errores y no alcanza a ejecutarse.

Corrígelo sin cambiar lo que hace.

Con la entrada:

```
5.0
6.0
7.0
```

La salida es:

```output
Promedio: 6.0
Aprobado
```

<!-- plantilla -->
```python
nota1 = float(input())
nota2 = float(input())
nota3 = float(input())

promedio = (nota1 + nota2 + nota3) / 3
print(f"Promedio: {promedio:.1f}")

if promedio >= 4.0
    print("Aprobado")
else:
print("Reprobado")
```

<!-- solucion -->
```python
nota1 = float(input())
nota2 = float(input())
nota3 = float(input())

promedio = (nota1 + nota2 + nota3) / 3
print(f"Promedio: {promedio:.1f}")

if promedio >= 4.0:
    print("Aprobado")
else:
    print("Reprobado")
```

<!-- explicacion -->
Había dos errores. Al `if` le faltaban los dos puntos (`SyntaxError`), y el `print` del `else` no tenía sangría (`IndentationError`). Python te avisa del primero que encuentra; después de corregirlo, al ejecutar de nuevo aparece el siguiente.

<!-- pasos -->
1. Ejecuta el programa y mira qué línea marca el error.
2. Revisa si a alguna línea que abre un bloque le falta algo al final.
3. Revisa que cada línea de un bloque esté corrida hacia la derecha.
4. Vuelve a ejecutar después de cada arreglo.

<!-- ojo -->
Son errores de escritura: la cuenta del promedio está bien.
