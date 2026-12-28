---
title: De la nota al concepto
difficulty: facil
minutes: 6
tags:
  - if
  - elif
summary: Convierte una nota de 1.0 a 7.0 en su concepto y rechaza las notas fuera de rango.
hints:
  - Revisa primero si la nota está fuera del rango. Así, las demás condiciones ya pueden suponer que es válida.
  - text: Si ordenas los conceptos de mayor a menor, cada elif solo necesita revisar el límite de abajo.
    after: 2
tests:
  - in: '6.5'
    out: |
      Excelente
  - in: '7.5'
    out: |
      Nota inválida
  - in: '4.0'
    hidden: true
    out: |
      Suficiente
  - in: '3.9'
    hidden: true
    out: |
      Insuficiente
  - in: '5.0'
    hidden: true
    out: |
      Bueno
  - in: '1.0'
    hidden: true
    out: |
      Insuficiente
  - in: '0.5'
    hidden: true
    out: |
      Nota inválida
---

Lee una nota y muestra su concepto según esta tabla. Si la nota no está entre 1.0 y 7.0, muestra `Nota inválida`.

| Nota | Concepto |
| --- | --- |
| 6.0 a 7.0 | `Excelente` |
| 5.0 a 5.9 | `Bueno` |
| 4.0 a 4.9 | `Suficiente` |
| 1.0 a 3.9 | `Insuficiente` |

Con la entrada `6.5`:

```output
Excelente
```

<!-- plantilla -->
```python
nota = float(input())
```

<!-- solucion -->
```python
nota = float(input())
if nota < 1.0 or nota > 7.0:
    print("Nota inválida")
elif nota >= 6.0:
    print("Excelente")
elif nota >= 5.0:
    print("Bueno")
elif nota >= 4.0:
    print("Suficiente")
else:
    print("Insuficiente")
```

<!-- explicacion -->
Python revisa las condiciones en orden y se queda con la primera verdadera. Por eso, una vez descartadas las notas inválidas, preguntar `nota >= 5.0` basta para "Bueno": si la nota fuera 6.0 o más, el programa ya habría entrado en el `elif` anterior. El `else` del final recibe todo lo que queda, que son las notas de 1.0 a 3.9.

<!-- pasos -->
1. Revisa primero si la nota está fuera del rango.
2. Pregunta por los conceptos desde el más alto hacia abajo.
3. Lo que quede al final es insuficiente.

<!-- ojo -->
Una nota como 5.95 no está escrita en la tabla, pero también tiene su concepto.
