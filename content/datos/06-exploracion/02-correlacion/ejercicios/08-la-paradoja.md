---
title: La paradoja de los grupos
difficulty: dificil
minutes: 15
tags:
  - corr
  - ciclos
  - filtrar
summary: Descubre cómo una correlación puede cambiar de signo al separar los datos por grupo.
hints:
  - La correlación general usa todas las filas juntas.
  - text: Para cada nivel, en orden alfabético, filtra sus filas y calcula la correlación con ellas.
    after: 2
tests:
  - files:
      practica.csv: |
        nivel,horas,errores
        básico,2,10
        básico,3,9
        básico,4,9
        básico,5,7
        básico,6,6
        avanzado,8,20
        avanzado,9,18
        avanzado,10,18
        avanzado,11,16
        avanzado,12,15
    out: |
      General: 0.72
      avanzado: -0.97
      básico: -0.96
  - files:
      practica.csv: |
        nivel,horas,errores
        uno,1,5
        uno,2,4
        uno,3,3
        dos,6,9
        dos,7,8
        dos,8,7
    hidden: true
    out: |
      General: 0.76
      dos: -1.00
      uno: -1.00
check: tokens
---

`practica.csv` tiene, para estudiantes de un curso de programación de nivel básico y avanzado, las horas que practicaron en la semana y los errores que cometieron en una prueba de su nivel. Muestra la correlación de Pearson entre horas y errores con todos los datos, y después la de cada nivel por separado, en orden alfabético, todas con dos decimales.

```csv file=practica.csv
nivel,horas,errores
básico,2,10
básico,3,9
básico,4,9
básico,5,7
básico,6,6
avanzado,8,20
avanzado,9,18
avanzado,10,18
avanzado,11,16
avanzado,12,15
```

Con ese archivo:

```output
General: 0.72
avanzado: -0.97
básico: -0.96
```

<!-- plantilla -->
```python
import pandas as pd

practica = pd.read_csv("practica.csv")

```

<!-- solucion -->
```python
import pandas as pd

practica = pd.read_csv("practica.csv")
general = practica["horas"].corr(practica["errores"])
print(f"General: {general:.2f}")

for nivel in sorted(practica["nivel"].unique()):
    grupo = practica[practica["nivel"] == nivel]
    print(f"{nivel}: {grupo['horas'].corr(grupo['errores']):.2f}")
```

<!-- explicacion -->
Con todos los datos, practicar más parece ir con más errores. Pero dentro de cada nivel pasa lo contrario: quien practica más, se equivoca menos. La confusión la produce el nivel, porque los de avanzado practican más y también rinden una prueba más difícil. Es la paradoja de Simpson, y por eso conviene mirar los grupos antes de sacar conclusiones.

<!-- pasos -->
1. Calcula la correlación con todos los datos.
2. Recorre los niveles, sin repetir y en orden alfabético.
3. En cada vuelta, quédate con las filas de ese nivel y calcula la suya.
4. Muestra cada una con dos decimales.

<!-- ojo -->
Compara los signos: la general y la de cada nivel no dicen lo mismo.

<!-- pregunta -->
```quiz
question: Dentro de un mismo nivel, ¿qué pasa con los errores cuando se practica más?
options:
  - Suben
  - Bajan
  - Quedan igual
answer: 1
explain: La general sale positiva porque en el nivel avanzado se practica más y la prueba es más difícil.
```
