---
title: Inscripciones repetidas
difficulty: media
minutes: 12
tags:
  - drop_duplicates
  - str
summary: Elimina las inscripciones repetidas por RUT, conservando la última, y ordena la lista.
hints:
  - drop_duplicates(subset=["rut"], keep="last") conserva la última inscripción de cada RUT.
  - text: Normaliza los nombres con str.title() y ordena con sort_values("nombre").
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
      Inscripciones: 5
      Personas: 4
                nombre      taller
      0      Ana Rojas  Fotografía
      1  Benjamín Soto      Teatro
      2  Catalina Díaz  Fotografía
      3    Diego Muñoz    Cerámica
  - files:
      inscritos.csv: |
        rut,nombre,comuna,taller
        20111222-3,laura paz,Limache,Teatro
        20111222-3,Laura Paz,Limache,Cerámica
        20111222-3,LAURA PAZ,Limache,Fotografía
        20333444-5,pablo ríos,Limache,Teatro
    hidden: true
    out: |
      Inscripciones: 4
      Personas: 2
             nombre      taller
      0   Laura Paz  Fotografía
      1  Pablo Ríos      Teatro
check: tokens
---

Algunas personas se inscribieron más de una vez en `inscritos.csv`. Muestra cuántas inscripciones hay, elimina las repetidas por RUT conservando la última de cada persona, y muestra cuántas quedan. Después muestra el nombre y el taller de cada persona, con el nombre en formato `title`, ordenados por nombre y numerados desde 0.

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
Inscripciones: 5
Personas: 4
          nombre      taller
0      Ana Rojas  Fotografía
1  Benjamín Soto      Teatro
2  Catalina Díaz  Fotografía
3    Diego Muñoz    Cerámica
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
print("Inscripciones:", len(inscritos))
unicas = inscritos.drop_duplicates(subset=["rut"], keep="last")
print("Personas:", len(unicas))

unicas["nombre"] = unicas["nombre"].str.title()
unicas = unicas.sort_values("nombre").reset_index(drop=True)
print(unicas[["nombre", "taller"]])
```

<!-- explicacion -->
Se compara por RUT porque los nombres están escritos de formas distintas. Con `keep="last"` se respeta la última inscripción, que en el caso oculto cambia el taller de Laura dos veces.

<!-- pasos -->
1. Muestra cuántas filas tiene la tabla.
2. Elimina las repetidas comparando solo el RUT, y conserva la última de cada persona.
3. Muestra cuántas quedan.
4. Pon los nombres con la primera letra de cada palabra en mayúscula.
5. Ordena por nombre, vuelve a numerar desde 0 y muestra las dos columnas.

<!-- ojo -->
Corrige los nombres antes de ordenar: para pandas, las mayúsculas van antes que las minúsculas.

<!-- pregunta -->
```quiz
question: Ana se inscribió primero en Teatro y después en Cerámica. ¿Qué taller se muestra?
options:
  - Teatro
  - Cerámica
  - Los dos
answer: 1
explain: Se conserva la última inscripción de cada persona.
```
