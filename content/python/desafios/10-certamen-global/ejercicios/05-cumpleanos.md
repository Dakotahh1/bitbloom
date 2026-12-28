---
title: El próximo cumpleaños
difficulty: media
minutes: 15
tags:
  - tuplas
  - sort
  - join
summary: Encuentra quién está de cumpleaños hoy y quién es el siguiente, aunque sea el próximo año.
tests:
  - in: |-
      14 3
      4
      Camila 14 3
      Elena 3 5
      Diego 3 5
      Bruno 20 12
    out: |
      Hoy cumple: Camila
      Próximo: Diego, Elena (3/5)
  - in: |-
      25 12
      2
      Sofi 10 2
      Tomas 30 1
    out: |
      Hoy no cumple nadie
      Próximo: Tomas (30/1)
  - in: |-
      1 1
      3
      Caro 2 1
      Beto 1 1
      Ana 1 1
    hidden: true
    out: |
      Hoy cumple: Ana, Beto
      Próximo: Caro (2/1)
  - in: |-
      5 6
      3
      Luis 4 7
      Marta 6 6
      Nico 30 6
    hidden: true
    out: |
      Hoy no cumple nadie
      Próximo: Marta (6/6)
  - in: |-
      31 12
      2
      Zoe 31 12
      Ana 1 1
    hidden: true
    out: |
      Hoy cumple: Zoe
      Próximo: Ana (1/1)
  - in: |-
      10 10
      3
      Rosa 9 11
      Ivan 10 9
      Olga 11 10
    hidden: true
    out: |
      Hoy no cumple nadie
      Próximo: Olga (11/10)
---

Lee la fecha de hoy como día y mes en una línea, la cantidad de amigos `n` y una línea por amigo con su nombre, el día y el mes de su cumpleaños. Muestra quiénes están de cumpleaños hoy y quiénes son los próximos en estar de cumpleaños después de hoy, con su fecha como `día/mes`. Si hoy no cumple nadie, la primera línea es `Hoy no cumple nadie`. Si nadie cumple después de hoy en lo que queda del año, el próximo es el primero del año siguiente.

Cuando varios amigos cumplen el mismo día, van en orden alfabético, separados por coma. Al menos un amigo está de cumpleaños otro día que no es hoy.

Con la entrada:

```
14 3
4
Camila 14 3
Elena 3 5
Diego 3 5
Bruno 20 12
```

La salida es:

```output
Hoy cumple: Camila
Próximo: Diego, Elena (3/5)
```

<!-- plantilla -->
```python
hoy = input().split()
n = int(input())

```

<!-- solucion -->
```python
hoy = input().split()
fecha_hoy = (int(hoy[1]), int(hoy[0]))

n = int(input())
amigos = []
for i in range(n):
    datos = input().split()
    amigos.append((int(datos[2]), int(datos[1]), datos[0]))
amigos.sort()

de_cumpleanos = []
for mes, dia, nombre in amigos:
    if (mes, dia) == fecha_hoy:
        de_cumpleanos.append(nombre)
if len(de_cumpleanos) == 0:
    print("Hoy no cumple nadie")
else:
    print(f"Hoy cumple: {', '.join(de_cumpleanos)}")

proxima = (amigos[0][0], amigos[0][1])
for mes, dia, nombre in amigos:
    if (mes, dia) > fecha_hoy:
        proxima = (mes, dia)
        break
proximos = []
for mes, dia, nombre in amigos:
    if (mes, dia) == proxima:
        proximos.append(nombre)
print(f"Próximo: {', '.join(proximos)} ({proxima[1]}/{proxima[0]})")
```

<!-- explicacion -->
Guardar cada amigo como `(mes, día, nombre)` hace que `sort()` los deje en el orden del calendario, y los que cumplen el mismo día, en orden alfabético. Las tuplas `(mes, día)` también se comparan entre sí, así que el próximo cumpleaños es el primero mayor que la fecha de hoy. Si no hay ninguno, el año da la vuelta y el próximo es el primero de la lista.
