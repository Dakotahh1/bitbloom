---
title: Nombre para un certificado
difficulty: media
minutes: 12
tags:
  - split
  - join
  - title
summary: Reordena un nombre completo al formato Apellidos, Nombres con las mayúsculas correctas.
hints:
  - Limpia los espacios sobrantes con strip() y separa las palabras con split(). Así también desaparecen los espacios repetidos.
  - text: Los dos últimos elementos de la lista son los apellidos y el resto son los nombres. Usa cortes con índices negativos.
    after: 2
  - text: Une cada parte con " ".join(...) y aplica title() para dejar la primera letra de cada palabra en mayúscula.
    after: 3
tests:
  - in: maría josé PÉREZ soto
    out: |
      Pérez Soto, María José
  - in: '  benjamín   rojas    vera '
    out: |
      Rojas Vera, Benjamín
  - in: ANA LUISA FERNANDA DÍAZ CID
    hidden: true
    out: |
      Díaz Cid, Ana Luisa Fernanda
---

Para imprimir certificados, los nombres deben quedar en el formato `Apellidos, Nombres`, con la primera letra de cada palabra en mayúscula y el resto en minúscula.

Lee un nombre completo (pueden venir espacios de más y mayúsculas mezcladas). Las dos últimas palabras siempre son los apellidos y todas las anteriores son nombres (al menos uno).

Con la entrada `maría josé PÉREZ soto`:

```output
Pérez Soto, María José
```

<!-- plantilla -->
```python
nombre_completo = input()

```

<!-- solucion -->
```python
nombre_completo = input()
palabras = nombre_completo.strip().split()

nombres = " ".join(palabras[:-2])
apellidos = " ".join(palabras[-2:])

print(f"{apellidos.title()}, {nombres.title()}")
```

<!-- explicacion -->
`split()` sin argumentos corta por cualquier cantidad de espacios, así que los espacios repetidos desaparecen solos. Con cortes negativos, `palabras[-2:]` son las dos últimas palabras y `palabras[:-2]` todas las demás, sin importar cuántos nombres tenga la persona. `title()` arregla las mayúsculas, también en letras con tilde.

<!-- pasos -->
1. Separa el nombre en palabras: así desaparecen los espacios de más.
2. Las dos últimas son los apellidos y las demás, los nombres.
3. Une cada grupo con un solo espacio.
4. Deja cada palabra con la primera letra en mayúscula.

<!-- ojo -->
Primero van los apellidos, y puede haber un nombre o varios.
