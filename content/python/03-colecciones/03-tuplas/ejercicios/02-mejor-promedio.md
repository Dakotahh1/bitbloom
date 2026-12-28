---
title: El mejor promedio del curso
difficulty: media
minutes: 12
tags:
  - listas de tuplas
summary: Guarda los datos de un curso en una lista de tuplas y muestra quién tiene el mejor promedio y cuántos aprobaron.
hints:
  - Separa cada línea con split() y arma una tupla (rol, nombre, promedio) convirtiendo el rol a int y el promedio a float.
  - text: Recorre la lista guardando la tupla del mejor. En un empate se queda el primero, así que compara con >.
    after: 2
tests:
  - in: |-
      4
      2023001 Ana 5.8
      2023002 Bruno 4.2
      2023003 Camila 6.5
      2023004 Diego 3.9
    out: |
      Mejor promedio: Camila (2023003) con 6.5
      Aprobados: 3 de 4
  - in: |-
      1
      2024100 Sofía 4.0
    out: |
      Mejor promedio: Sofía (2024100) con 4.0
      Aprobados: 1 de 1
  - in: |-
      5
      1 Pedro 3.0
      2 Laura 6.9
      3 Tomás 6.9
      4 Ignacia 2.5
      5 Martín 4.4
    hidden: true
    out: |
      Mejor promedio: Laura (2) con 6.9
      Aprobados: 3 de 5
---

Lee la cantidad de estudiantes `n` y luego, en cada línea, el rol, el nombre (una palabra) y el promedio de uno, separados por espacios. Guarda cada estudiante como una tupla en una lista.

Muestra los datos del estudiante con el mejor promedio (si hay empate, el primero que aparece) y cuántos aprobaron (promedio de 4.0 o más).

Con la entrada:

```
4
2023001 Ana 5.8
2023002 Bruno 4.2
2023003 Camila 6.5
2023004 Diego 3.9
```

La salida es:

```output
Mejor promedio: Camila (2023003) con 6.5
Aprobados: 3 de 4
```

<!-- plantilla -->
```python
n = int(input())
curso = []

```

<!-- solucion -->
```python
n = int(input())
curso = []
for i in range(n):
    partes = input().split()
    curso.append((int(partes[0]), partes[1], float(partes[2])))

mejor = curso[0]
aprobados = 0
for estudiante in curso:
    if estudiante[2] > mejor[2]:
        mejor = estudiante
    if estudiante[2] >= 4.0:
        aprobados += 1

rol, nombre, promedio = mejor
print(f"Mejor promedio: {nombre} ({rol}) con {promedio:.1f}")
print(f"Aprobados: {aprobados} de {n}")
```

<!-- explicacion -->
Cada línea se convierte en una tupla con los tipos correctos, y la lista de tuplas funciona como una pequeña tabla. Al guardar la tupla completa del mejor, después se pueden mostrar todos sus datos desempaquetándola.

<!-- pasos -->
1. Por cada línea, separa los tres datos y convierte los que son números.
2. Guárdalos en una tupla y agrégala a la lista.
3. Parte con el primer registro como el mejor, y cámbialo solo si otro lo supera.
4. En el mismo recorrido, cuenta los promedios que alcanzan para aprobar.

<!-- ojo -->
Con un 4.0 justo se aprueba. Si hay empate, queda el primero que aparece.
