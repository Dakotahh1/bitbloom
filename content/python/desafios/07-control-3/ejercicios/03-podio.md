---
title: El podio de la carrera
difficulty: media
minutes: 30
tags:
  - tuplas
  - sort
  - split
summary: Ordena a los corredores por tiempo, con puestos compartidos y la diferencia con el ganador.
tests:
  - in: |-
      5
      Ana 12:45
      Benja 11:58
      Cata 12:03
      Dani 13:10
      Eli 11:58
    out: |
      1. Benja 11:58
      1. Eli 11:58
      3. Cata 12:03 (+0:05)
      4. Ana 12:45 (+0:47)
      5. Dani 13:10 (+1:12)
  - in: |-
      1
      Sofi 9:07
    out: |
      1. Sofi 9:07
  - in: |-
      4
      Zoe 10:00
      Ana 10:30
      Bea 10:30
      Cami 9:59
    hidden: true
    out: |
      1. Cami 9:59
      2. Zoe 10:00 (+0:01)
      3. Ana 10:30 (+0:31)
      3. Bea 10:30 (+0:31)
  - in: |-
      4
      Tomas 8:00
      Ines 8:00
      Raul 8:00
      Luz 21:09
    hidden: true
    out: |
      1. Ines 8:00
      1. Raul 8:00
      1. Tomas 8:00
      4. Luz 21:09 (+13:09)
  - in: |-
      3
      Max 59:59
      Leo 60:00
      Ivo 58:01
    hidden: true
    out: |
      1. Ivo 58:01
      2. Max 59:59 (+1:58)
      3. Leo 60:00 (+1:59)
---

En una corrida, cada participante tiene un nombre y un tiempo en formato `m:ss`. Lee la cantidad de corredores `n` y una línea por corredor con su nombre (una palabra) y su tiempo.

Muestra la clasificación del más rápido al más lento. Quienes tienen el mismo tiempo comparten el puesto y van en orden alfabético, y el puesto siguiente se salta, como en 1, 1, 3. Junto a cada corredor que no quedó primero, muestra entre paréntesis cuánto más tardó que el ganador, también en formato `m:ss`.

Con la entrada:

```
5
Ana 12:45
Benja 11:58
Cata 12:03
Dani 13:10
Eli 11:58
```

La salida es:

```output
1. Benja 11:58
1. Eli 11:58
3. Cata 12:03 (+0:05)
4. Ana 12:45 (+0:47)
5. Dani 13:10 (+1:12)
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
def segundos(tiempo):
    partes = tiempo.split(":")
    return int(partes[0]) * 60 + int(partes[1])


def formato(total):
    minutos = total // 60
    resto = total % 60
    if resto < 10:
        return f"{minutos}:0{resto}"
    return f"{minutos}:{resto}"


n = int(input())
corredores = []
for i in range(n):
    partes = input().split()
    corredores.append((segundos(partes[1]), partes[0]))
corredores.sort()

ganador = corredores[0][0]
puesto = 1
for i in range(n):
    tiempo, nombre = corredores[i]
    if i > 0 and tiempo != corredores[i - 1][0]:
        puesto = i + 1
    if tiempo == ganador:
        print(f"{puesto}. {nombre} {formato(tiempo)}")
    else:
        print(f"{puesto}. {nombre} {formato(tiempo)} (+{formato(tiempo - ganador)})")
```

<!-- explicacion -->
Guardar cada corredor como la tupla `(segundos, nombre)` hace que `sort()` ordene por tiempo y, en un empate, por nombre. El puesto solo cambia cuando el tiempo es distinto del anterior, y entonces pasa a ser la posición en la lista más uno: así, dos empatados en el primer lugar dejan al siguiente en el tercero. Trabajar en segundos evita restar minutos y segundos por separado.
