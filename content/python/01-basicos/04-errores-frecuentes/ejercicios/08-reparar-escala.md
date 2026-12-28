---
title: Repara la escala de notas
difficulty: dificil
minutes: 15
tags:
  - errores
  - TypeError
  - precedencia
summary: Corrige el programa que convierte un puntaje en nota con exigencia del 60%. Tiene un error que lo detiene y dos que dan notas equivocadas.
hints:
  - El primer error es un TypeError. Revisa qué tipo de dato tiene maximo cuando se multiplica.
  - text: Bajo el 60%, la nota tiene que llegar a 4.0 justo en el puntaje de exigencia. ¿Por qué número se divide en la plantilla?
    after: 2
  - text: Sobre el 60%, a la nota 4.0 se le suma 3 por la fracción del tramo superior. Esa fracción, (puntaje - exigencia) / (maximo - exigencia), necesita paréntesis.
    after: 3
tests:
  - in: |-
      45
      60
    out: |
      Nota: 5.1
      Aprobado
  - in: |-
      30
      60
    out: |
      Nota: 3.5
      Reprobado
  - in: |-
      60
      60
    hidden: true
    out: |
      Nota: 7.0
      Aprobado
  - in: |-
      0
      50
    hidden: true
    out: |
      Nota: 1.0
      Reprobado
  - in: |-
      34
      50
    hidden: true
    out: |
      Nota: 4.6
      Aprobado
  - in: |-
      29
      50
    hidden: true
    out: |
      Nota: 3.9
      Reprobado
  - in: |-
      55
      70
    hidden: true
    out: |
      Nota: 5.4
      Aprobado
---

En una escala con exigencia del 60%, sacar el 60% del puntaje máximo equivale a un 4.0. Las notas se calculan con dos rectas:

- Bajo la exigencia, la nota va de 1.0 (0 puntos) a 4.0: `nota = 1 + 3 · puntaje / exigencia`.
- Desde la exigencia, va de 4.0 a 7.0 (puntaje máximo): `nota = 4 + 3 · (puntaje - exigencia) / (maximo - exigencia)`.

Aquí, `exigencia` es el 60% del puntaje máximo. El programa lee el puntaje obtenido y el máximo, y muestra la nota con un decimal y si se aprueba con 4.0 o más. Tiene tres errores; corrígelos.

Con la entrada:

```
45
60
```

La salida es:

```output
Nota: 5.1
Aprobado
```

<!-- plantilla -->
```python
puntaje = int(input())
maximo = input()

exigencia = 0.6 * maximo
if puntaje < exigencia:
    nota = 1 + 3 * puntaje / maximo
else:
    nota = 4 + 3 * puntaje - exigencia / (maximo - exigencia)

print(f"Nota: {nota:.1f}")
if nota >= 4.0:
    print("Aprobado")
else:
    print("Reprobado")
```

<!-- solucion -->
```python
puntaje = int(input())
maximo = int(input())

exigencia = 0.6 * maximo
if puntaje < exigencia:
    nota = 1 + 3 * puntaje / exigencia
else:
    nota = 4 + 3 * (puntaje - exigencia) / (maximo - exigencia)

print(f"Nota: {nota:.1f}")
if nota >= 4.0:
    print("Aprobado")
else:
    print("Reprobado")
```

<!-- explicacion -->
`maximo` se leía sin convertir, y multiplicar un `float` por un texto produce un `TypeError`. Los otros dos errores no avisan. Bajo la exigencia, dividir por `maximo` en vez de `exigencia` daba notas demasiado bajas: con 30 de 60 puntos salía 2.5 en vez de 3.5. Sobre la exigencia faltaban paréntesis, así que se multiplicaba el puntaje completo por 3 y solo `exigencia` se dividía. Una forma de detectar errores así es probar con los extremos: 0 puntos debe dar 1.0, la exigencia 4.0 y el máximo 7.0.

<!-- pasos -->
1. Haz a mano el ejemplo: la exigencia es 36 y el puntaje la supera.
2. Revisa que todos los datos leídos sean números.
3. Compara cada fórmula del enunciado con la del programa, término por término.
4. Agrega los paréntesis que falten.

<!-- ojo -->
Las dos fórmulas se parecen, pero no dividen por lo mismo.
