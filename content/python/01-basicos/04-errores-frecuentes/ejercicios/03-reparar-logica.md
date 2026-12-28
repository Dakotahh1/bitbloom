---
title: Repara el control de temperatura
difficulty: media
minutes: 10
tags:
  - errores
  - errores de lógica
summary: El programa no se cae, pero entrega resultados equivocados. Encuentra los errores de lógica.
hints:
  - Calcula a mano el promedio para la primera prueba y compáralo con lo que muestra el programa.
  - text: Una temperatura no puede ser al mismo tiempo menor que 2 y mayor que 30. ¿Qué operador corresponde?
    after: 2
tests:
  - in: |-
      10
      20
    out: |
      Media: 15.0
      Sin alerta
  - in: |-
      1
      3
    out: |
      Media: 2.0
      Alerta
  - in: |-
      28
      36
    hidden: true
    out: |
      Media: 32.0
      Alerta
  - in: |-
      15
      15
    hidden: true
    out: |
      Media: 15.0
      Sin alerta
---

Una bodega de alimentos registra la temperatura mínima y máxima del día. El programa debe mostrar la temperatura media (el promedio de ambas) con un decimal y decir si hubo **alerta**: hay alerta cuando la mínima baja de 2 grados o la máxima pasa de 30.

El programa se ejecuta sin errores, pero sus resultados están mal. Corrígelo.

Con la entrada:

```
10
20
```

La salida es:

```output
Media: 15.0
Sin alerta
```

<!-- plantilla -->
```python
minima = float(input())
maxima = float(input())

media = minima + maxima / 2
print(f"Media: {media:.1f}")

if minima < 2 and maxima > 30:
    print("Alerta")
else:
    print("Sin alerta")
```

<!-- solucion -->
```python
minima = float(input())
maxima = float(input())

media = (minima + maxima) / 2
print(f"Media: {media:.1f}")

if minima < 2 or maxima > 30:
    print("Alerta")
else:
    print("Sin alerta")
```

<!-- explicacion -->
Sin paréntesis, la división se hacía antes que la suma y solo afectaba a la máxima. Y la condición de alerta usaba `and`, que exige que pasen las dos cosas a la vez; el enunciado dice que basta una, así que es `or`. Ninguno de los dos errores produce un mensaje: solo se notan al comparar los resultados con lo que esperabas.

<!-- pasos -->
1. Calcula a mano la media del ejemplo y compárala con la que muestra el programa.
2. Revisa en qué orden se hacen las operaciones.
3. Relee cuándo hay alerta y compáralo con la condición.

<!-- ojo -->
Hay dos errores, y ninguno detiene el programa.
