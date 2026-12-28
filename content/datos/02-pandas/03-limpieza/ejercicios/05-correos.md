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
  - text: Después de normalizar, duplicated(subset=["correo"]) marca los repetidos, y str.contains("@gmail.") encuentra los de Gmail.
    after: 2
tests:
  - files:
      contactos.csv: |
        nombre,correo
        Ana, Ana.Rojas@gmail.com
        Bruno,bruno.diaz@outlook.com 
        Carla,carla@GMAIL.com
        Diego,diego.paz@yahoo.com
        Ana R.,ana.rojas@gmail.com
        Elena,ELENA@uv.cl
    out: |
      Contactos: 6
      Repetidos: 1
      De Gmail: 2
      ['ana.rojas@gmail.com', 'bruno.diaz@outlook.com', 'carla@gmail.com', 'diego.paz@yahoo.com', 'elena@uv.cl']
  - files:
      contactos.csv: |
        nombre,correo
        Isa,isa@uv.cl
        Juan,juan@uv.cl
    hidden: true
    out: |
      Contactos: 2
      Repetidos: 0
      De Gmail: 0
      ['isa@uv.cl', 'juan@uv.cl']
check: tokens
---

En `contactos.csv`, los correos se escribieron con mayúsculas al azar y con espacios de más. Déjalos sin espacios en los bordes y en minúsculas. Muestra cuántos contactos hay y cuántos correos están repetidos. Después deja solo la primera aparición de cada correo y muestra cuántos de los que quedan son de Gmail y la lista de correos.

```csv file=contactos.csv
nombre,correo
Ana, Ana.Rojas@gmail.com
Bruno,bruno.diaz@outlook.com 
Carla,carla@GMAIL.com
Diego,diego.paz@yahoo.com
Ana R.,ana.rojas@gmail.com
Elena,ELENA@uv.cl
```

Con ese archivo:

```output
Contactos: 6
Repetidos: 1
De Gmail: 2
['ana.rojas@gmail.com', 'bruno.diaz@outlook.com', 'carla@gmail.com', 'diego.paz@yahoo.com', 'elena@uv.cl']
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
print("De Gmail:", unicos["correo"].str.contains("@gmail.").sum())
print(unicos["correo"].tolist())
```

<!-- explicacion -->
Antes de normalizar, ` Ana.Rojas@gmail.com` y `ana.rojas@gmail.com` son textos distintos y nadie los vería como el mismo correo. Las direcciones de correo no distinguen mayúsculas, así que pasarlas a minúsculas no cambia a quién le llegan.

<!-- pasos -->
1. Limpia la columna: quita los espacios de los bordes y pasa todo a minúsculas.
2. Muestra cuántos contactos hay.
3. Cuenta cuántos correos repiten uno que ya apareció.
4. Quédate con la primera aparición de cada uno.
5. Entre los que quedan, cuenta los que contienen el dominio de Gmail, y muestra la lista.

<!-- ojo -->
Los de Gmail se cuentan después de sacar los repetidos.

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
