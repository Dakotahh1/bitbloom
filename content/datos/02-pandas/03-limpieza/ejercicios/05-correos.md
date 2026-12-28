---
title: Correos
difficulty: facil
minutes: 8
tags:
  - str
  - duplicated
summary: Normaliza una lista de correos y encuentra los repetidos.
hints:
  - str.strip() quita los espacios de los bordes y str.lower() deja todo en minúsculas.
  - text: Después de normalizar, duplicated(subset=["correo"]) marca los repetidos, y str.contains("@correo.cl") encuentra los de ese dominio.
    after: 2
tests:
  - files:
      contactos.csv: |
        nombre,correo
        Ana, Ana.Rojas@correo.cl
        Bruno,bruno.diaz@mensajes.cl 
        Carla,carla@CORREO.cl
        Diego,diego.paz@buzon.cl
        Ana R.,ana.rojas@correo.cl
        Elena,ELENA@campus.cl
    out: |
      Contactos: 6
      Repetidos: 1
      De correo.cl: 2
      ['ana.rojas@correo.cl', 'bruno.diaz@mensajes.cl', 'carla@correo.cl', 'diego.paz@buzon.cl', 'elena@campus.cl']
  - files:
      contactos.csv: |
        nombre,correo
        Isa,isa@campus.cl
        Juan,juan@campus.cl
    hidden: true
    out: |
      Contactos: 2
      Repetidos: 0
      De correo.cl: 0
      ['isa@campus.cl', 'juan@campus.cl']
check: tokens
---

En `contactos.csv`, los correos se escribieron con mayúsculas al azar y con espacios de más. Déjalos sin espacios en los bordes y en minúsculas. Muestra cuántos contactos hay y cuántos correos están repetidos. Después deja solo la primera aparición de cada correo y muestra cuántos de los que quedan son de `correo.cl` y la lista de correos.

```csv file=contactos.csv
nombre,correo
Ana, Ana.Rojas@correo.cl
Bruno,bruno.diaz@mensajes.cl 
Carla,carla@CORREO.cl
Diego,diego.paz@buzon.cl
Ana R.,ana.rojas@correo.cl
Elena,ELENA@campus.cl
```

Con ese archivo:

```output
Contactos: 6
Repetidos: 1
De correo.cl: 2
['ana.rojas@correo.cl', 'bruno.diaz@mensajes.cl', 'carla@correo.cl', 'diego.paz@buzon.cl', 'elena@campus.cl']
```

<!-- plantilla -->
```python
import pandas as pd

contactos = pd.read_csv("contactos.csv")

```

<!-- solucion -->
```python
import pandas as pd

contactos = pd.read_csv("contactos.csv")
contactos["correo"] = contactos["correo"].str.strip().str.lower()
print("Contactos:", len(contactos))
print("Repetidos:", contactos.duplicated(subset=["correo"]).sum())

unicos = contactos.drop_duplicates(subset=["correo"])
print("De correo.cl:", unicos["correo"].str.contains("@correo.cl").sum())
print(unicos["correo"].tolist())
```

<!-- explicacion -->
Antes de normalizar, ` Ana.Rojas@correo.cl` y `ana.rojas@correo.cl` son textos distintos y nadie los vería como el mismo correo. Las direcciones de correo no distinguen mayúsculas, así que pasarlas a minúsculas no cambia a quién le llegan.

<!-- pasos -->
1. Limpia la columna: quita los espacios de los bordes y pasa todo a minúsculas.
2. Muestra cuántos contactos hay.
3. Cuenta cuántos correos repiten uno que ya apareció.
4. Quédate con la primera aparición de cada uno.
5. Entre los que quedan, cuenta los que contienen `@correo.cl`, y muestra la lista.

<!-- ojo -->
Los de `correo.cl` se cuentan después de sacar los repetidos.

<!-- pregunta -->
```quiz
question: Un mismo correo aparece 3 veces. ¿Cuántos repetidos cuenta?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: La primera aparición no repite a nadie. Las otras dos, sí.
```
