---
title: El calendario del mes
difficulty: dificil
minutes: 15
tags:
  - for
  - tabulaciones
summary: Dibuja el calendario de un mes a partir del día de la semana en que empieza.
hints:
  - Antes del día 1 van tantas celdas vacías como días de la semana hay antes de su columna. print("", end="\t") deja una celda vacía.
  - text: Lleva un contador con la columna actual, de 1 a 7. Después de escribir un día en la columna 7, salta de línea y vuelve a la 1.
    after: 2
  - text: Si el mes no termina en domingo, la última semana todavía necesita su salto de línea.
    after: 3
tests:
  - in: |-
      3
      31
    out: "Lu\tMa\tMi\tJu\tVi\tSá\tDo\n\t\t1\t2\t3\t4\t5\n6\t7\t8\t9\t10\t11\t12\n13\t14\t15\t16\t17\t18\t19\n20\t21\t22\t23\t24\t25\t26\n27\t28\t29\t30\t31\n"
  - in: |-
      1
      28
    out: "Lu\tMa\tMi\tJu\tVi\tSá\tDo\n1\t2\t3\t4\t5\t6\t7\n8\t9\t10\t11\t12\t13\t14\n15\t16\t17\t18\t19\t20\t21\n22\t23\t24\t25\t26\t27\t28\n"
  - in: |-
      7
      30
    hidden: true
    out: "Lu\tMa\tMi\tJu\tVi\tSá\tDo\n\t\t\t\t\t\t1\n2\t3\t4\t5\t6\t7\t8\n9\t10\t11\t12\t13\t14\t15\n16\t17\t18\t19\t20\t21\t22\n23\t24\t25\t26\t27\t28\t29\n30\n"
  - in: |-
      5
      30
    hidden: true
    out: "Lu\tMa\tMi\tJu\tVi\tSá\tDo\n\t\t\t\t1\t2\t3\n4\t5\t6\t7\t8\t9\t10\n11\t12\t13\t14\t15\t16\t17\n18\t19\t20\t21\t22\t23\t24\n25\t26\t27\t28\t29\t30\n"
---

Lee en qué día de la semana empieza un mes, con 1 para el lunes y 7 para el domingo, y cuántos días tiene. Muestra su calendario: una fila de encabezado y después una fila por semana. Separa las columnas con tabulaciones y deja vacías las celdas de antes del día 1.

Con la entrada:

```
3
31
```

La salida es:

```output
Lu	Ma	Mi	Ju	Vi	Sá	Do
		1	2	3	4	5
6	7	8	9	10	11	12
13	14	15	16	17	18	19
20	21	22	23	24	25	26
27	28	29	30	31
```

<!-- plantilla -->
```python
inicio = int(input())
dias = int(input())
print("Lu\tMa\tMi\tJu\tVi\tSá\tDo")
```

<!-- solucion -->
```python
inicio = int(input())
dias = int(input())
print("Lu\tMa\tMi\tJu\tVi\tSá\tDo")
for i in range(1, inicio):
    print("", end="\t")
columna = inicio
for dia in range(1, dias + 1):
    print(dia, end="\t")
    if columna == 7:
        print()
        columna = 1
    else:
        columna += 1
if columna != 1:
    print()
```

<!-- explicacion -->
Si el mes empieza el miércoles, columna 3, hay que dejar dos celdas vacías antes: `range(1, inicio)` da justo esa cantidad de vueltas. Después, cada día ocupa una celda y la variable `columna` recuerda dónde va. Al escribir en la columna 7 termina la semana, así que se salta de línea y se vuelve a la columna 1. Si el último día no cae en domingo, la línea quedó abierta y el `print()` final la cierra.

<!-- pasos -->
1. Muestra tantas celdas vacías como días hay antes del primero.
2. Recorre los días mostrando cada uno seguido de una tabulación.
3. Lleva la cuenta de la columna: después del domingo, salta de línea y vuelve al lunes.
4. Si el mes no terminó en domingo, cierra la última línea.

<!-- ojo -->
Si el mes empieza en lunes, no hay celdas vacías.

<!-- pregunta -->
```quiz
question: El mes empieza en jueves, el día 4. ¿Cuántas celdas vacías van antes del 1?
options:
  - "4"
  - "3"
  - "1"
answer: 1
explain: Quedan vacías las del lunes, el martes y el miércoles.
```
