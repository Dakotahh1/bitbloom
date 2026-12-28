---
title: Comunas bien escritas
difficulty: media
minutes: 10
tags:
  - str
  - value_counts
summary: Normaliza los nombres de comuna y cuenta cuántos inscritos tiene cada una.
hints:
  - Encadena los métodos de texto sobre la columna comuna, primero strip() y después title().
  - text: Guarda la columna limpia en la tabla y cuenta con value_counts().
    after: 2
tests:
  - files:
      inscritos.csv: |
        rut,nombre,comuna,taller
        12345678-5,ana rojas,Valparaíso,Fotografía
        15222333-1,BENJAMÍN SOTO,valparaíso ,Teatro
        9876543-2,Catalina Díaz,Viña del Mar,Fotografía
        12345678-5,Ana Rojas,Valparaíso,Fotografía
        18555444-K,diego muñoz, Quilpué,Cerámica
    out: |
      comuna
      Valparaíso      3
      Viña Del Mar    1
      Quilpué         1
      Name: count, dtype: int64
  - files:
      inscritos.csv: |
        rut,nombre,comuna,taller
        20111222-3,laura paz,  LIMACHE,Teatro
        20333444-5,Pablo Ríos,Limache ,Teatro
        20555666-7,Sofía Reyes,quillota,Cerámica
    hidden: true
    out: |
      comuna
      Limache     2
      Quillota    1
      Name: count, dtype: int64
check: tokens
---

Los nombres de comuna de `inscritos.csv` se escribieron a mano. Déjalos sin espacios al principio ni al final y con la primera letra de cada palabra en mayúscula (`title`). Después muestra cuántos inscritos hay por comuna.

```csv file=inscritos.csv
rut,nombre,comuna,taller
12345678-5,ana rojas,Valparaíso,Fotografía
15222333-1,BENJAMÍN SOTO,valparaíso ,Teatro
9876543-2,Catalina Díaz,Viña del Mar,Fotografía
12345678-5,Ana Rojas,Valparaíso,Fotografía
18555444-K,diego muñoz, Quilpué,Cerámica
```

Con ese archivo, la salida es:

```output
comuna
Valparaíso      3
Viña Del Mar    1
Quilpué         1
Name: count, dtype: int64
```

<!-- plantilla -->
```python
import pandas as pd

inscritos = pd.read_csv("inscritos.csv")

```

<!-- solucion -->
```python
import pandas as pd

inscritos = pd.read_csv("inscritos.csv")
inscritos["comuna"] = inscritos["comuna"].str.strip().str.title()
print(inscritos["comuna"].value_counts())
```

<!-- explicacion -->
Sin limpiar, `Valparaíso` y `valparaíso ` son dos categorías distintas. El orden de los métodos no importa en este caso, pero acostúmbrate a quitar los espacios primero: así no te sorprende un texto que empieza con un espacio.

<!-- pasos -->
1. Toma la columna de la comuna como texto.
2. Quita los espacios de los bordes, y después pon en mayúscula la primera letra de cada palabra.
3. Guarda el resultado en la misma columna.
4. Cuenta cuántas veces aparece cada comuna.

<!-- ojo -->
Con ese formato, también la «del» de Viña del Mar queda con mayúscula.

<!-- pregunta -->
```quiz
question: Tres personas escribieron «Quilpué», « quilpué» y «QUILPUÉ». Al terminar, ¿cuántas comunas distintas son?
options:
  - "3"
  - "2"
  - "1"
answer: 2
explain: Sin espacios y con el mismo formato, las tres quedan iguales.
```
