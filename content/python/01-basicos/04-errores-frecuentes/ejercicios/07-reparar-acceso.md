---
title: Repara el control de acceso
difficulty: media
minutes: 10
tags:
  - errores
  - NameError
  - and y or
summary: Corrige un control de acceso que se cae por un nombre mal escrito y que, una vez arreglado, deja pasar a quien no tiene entrada.
hints:
  - El primer error es un NameError. Compara letra por letra cómo se escribe la variable en la línea del error y cómo se creó.
  - text: and se evalúa antes que or. Sin paréntesis, alguien sin entrada que va acompañado cumple la condición.
    after: 2
  - text: La regla es tener entrada y, además, cumplir una de dos cosas. Esas dos cosas van juntas entre paréntesis.
    after: 3
tests:
  - in: |-
      si
      20
      no
    out: |
      Puede entrar
  - in: |-
      no
      15
      si
    out: |
      No puede entrar
      Motivo: no tiene entrada
  - in: |-
      si
      15
      si
    hidden: true
    out: |
      Puede entrar
  - in: |-
      si
      15
      no
    hidden: true
    out: |
      No puede entrar
      Motivo: es menor de edad y va sin un adulto
  - in: |-
      no
      30
      no
    hidden: true
    out: |
      No puede entrar
      Motivo: no tiene entrada
  - in: |-
      si
      18
      no
    hidden: true
    out: |
      Puede entrar
---

A un concierto puede entrar quien tiene entrada y, además, es mayor de edad o va acompañado de un adulto. El programa lee si la persona tiene entrada (`si` o `no`), su edad y si va acompañada (`si` o `no`). Si no puede entrar, explica por qué.

El programa tiene dos errores: uno lo detiene al ejecutarse y el otro deja entrar a quien no debe. Corrígelos.

Con la entrada:

```
no
15
si
```

La salida es:

```output
No puede entrar
Motivo: no tiene entrada
```

<!-- plantilla -->
```python
entrada = input()
edad = int(input())
acompanado = input()
if entrada == "si" and edad >= 18 or acompañado == "si":
    print("Puede entrar")
else:
    print("No puede entrar")
    if entrada != "si":
        print("Motivo: no tiene entrada")
    else:
        print("Motivo: es menor de edad y va sin un adulto")
```

<!-- solucion -->
```python
entrada = input()
edad = int(input())
acompanado = input()
if entrada == "si" and (edad >= 18 or acompanado == "si"):
    print("Puede entrar")
else:
    print("No puede entrar")
    if entrada != "si":
        print("Motivo: no tiene entrada")
    else:
        print("Motivo: es menor de edad y va sin un adulto")
```

<!-- explicacion -->
La variable se creó como `acompanado`, sin eñe, y en la condición aparecía como `acompañado`: para Python son dos nombres distintos, y el segundo no existe. Al corregirlo, el programa corre, pero `and` se evalúa antes que `or`, así que la condición era `(tiene entrada y es mayor) or va acompañado`. Con los paréntesis en su lugar, la entrada se exige siempre y la edad o la compañía completan el requisito.

<!-- pasos -->
1. Ejecuta con el ejemplo y lee el error: un nombre no está escrito igual en todas partes.
2. Escribe con palabras la regla para entrar.
3. Agrupa con paréntesis lo que va junto.

<!-- ojo -->
Tener entrada es obligatorio siempre, también para quien va con un adulto.
