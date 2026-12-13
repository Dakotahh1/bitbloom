---
title: Notas en una línea
difficulty: media
minutes: 25
tags:
  - split
  - listas
summary: Lee todas las notas de una evaluación en una sola línea y muestra estadísticas y las notas sobre el promedio.
tests:
  - in: 5.5 3.2 6.8 4.0 7.0 2.9
    out: |
      Promedio: 4.9
      Más alta: 7.0
      Más baja: 2.9
      Aprobados: 4
      Sobre el promedio: 5.5 6.8 7.0
  - in: '4.0'
    out: |
      Promedio: 4.0
      Más alta: 4.0
      Más baja: 4.0
      Aprobados: 1
      Sobre el promedio: Ninguna
  - in: 6.1 6.1 3.0 5.0
    hidden: true
    out: |
      Promedio: 5.0
      Más alta: 6.1
      Más baja: 3.0
      Aprobados: 3
      Sobre el promedio: 6.1 6.1
---

Las notas de una evaluación llegan todas en una sola línea, separadas por espacios. Guárdalas en una lista de números y muestra:

- el promedio con un decimal,
- la nota más alta y la más baja,
- cuántos aprobaron (nota de 4.0 o más),
- las notas mayores que el promedio, en el orden en que llegaron, con un decimal y separadas por un espacio (o `Ninguna`).

Con la entrada `5.5 3.2 6.8 4.0 7.0 2.9`:

```output
Promedio: 4.9
Más alta: 7.0
Más baja: 2.9
Aprobados: 4
Sobre el promedio: 5.5 6.8 7.0
```

<!-- plantilla -->
```python
linea = input()

```

<!-- solucion -->
```python
linea = input()
notas = []
for texto in linea.split():
    notas.append(float(texto))

promedio = sum(notas) / len(notas)
aprobados = 0
sobre = []
for nota in notas:
    if nota >= 4.0:
        aprobados += 1
    if nota > promedio:
        sobre.append(f"{nota:.1f}")

print(f"Promedio: {promedio:.1f}")
print(f"Más alta: {max(notas):.1f}")
print(f"Más baja: {min(notas):.1f}")
print(f"Aprobados: {aprobados}")
if len(sobre) == 0:
    print("Sobre el promedio: Ninguna")
else:
    print("Sobre el promedio: " + " ".join(sobre))
```

<!-- explicacion -->
`split()` entrega textos, así que cada uno se convierte con `float` antes de guardarlo. Las notas sobre el promedio se guardan ya formateadas como texto para poder unirlas con `join`.
