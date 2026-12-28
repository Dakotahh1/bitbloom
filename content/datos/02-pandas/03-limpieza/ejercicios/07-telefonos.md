---
title: Teléfonos
difficulty: media
minutes: 12
tags:
  - str.replace
  - str.len
summary: Deja los teléfonos solo con dígitos y separa los que tienen un largo válido.
hints:
  - 'Encadena tres str.replace: uno para "+56", otro para los espacios y otro para los guiones.'
  - text: str.len() entrega el largo de cada texto. Compáralo con 9 para saber cuáles son válidos.
    after: 2
tests:
  - files:
      telefonos.csv: |
        nombre,telefono
        Ana,+56 9 8765 4321
        Bruno,987654321
        Carla,9-8123-4567
        Diego,+569 7123 456
        Elena,22 345 6789
        Fabián,+56 9 6543 2109
    out: |2
         nombre   telefono
      0     Ana  987654321
      1   Bruno  987654321
      2   Carla  981234567
      3   Diego   97123456
      4   Elena  223456789
      5  Fabián  965432109
      Válidos: 5
      Inválidos: ['Diego']
      Repetidos: 1
  - files:
      telefonos.csv: |
        nombre,telefono
        Isa,912345678
        Juan,+56 9 1234 5678
    hidden: true
    out: |2
        nombre   telefono
      0    Isa  912345678
      1   Juan  912345678
      Válidos: 2
      Inválidos: []
      Repetidos: 1
check: tokens
---

En `telefonos.csv`, cada persona escribió su teléfono como quiso: con o sin `+56`, con espacios o con guiones. Deja cada número solo con sus dígitos, sin el `+56`. Un número es válido si queda con 9 dígitos.

Muestra la tabla con los números limpios, cuántos son válidos, los nombres de quienes tienen un número inválido y cuántos números válidos están repetidos.

```csv file=telefonos.csv
nombre,telefono
Ana,+56 9 8765 4321
Bruno,987654321
Carla,9-8123-4567
Diego,+569 7123 456
Elena,22 345 6789
Fabián,+56 9 6543 2109
```

Con ese archivo:

```output
   nombre   telefono
0     Ana  987654321
1   Bruno  987654321
2   Carla  981234567
3   Diego   97123456
4   Elena  223456789
5  Fabián  965432109
Válidos: 5
Inválidos: ['Diego']
Repetidos: 1
```

<!-- plantilla -->
```python
import pandas as pd

telefonos = pd.read_csv("telefonos.csv", dtype=str)

```

<!-- solucion -->
```python
import pandas as pd

telefonos = pd.read_csv("telefonos.csv", dtype=str)
limpio = telefonos["telefono"].str.replace("+56", "").str.replace(" ", "").str.replace("-", "")
telefonos["telefono"] = limpio
print(telefonos)

validos = telefonos[telefonos["telefono"].str.len() == 9]
invalidos = telefonos[telefonos["telefono"].str.len() != 9]
print("Válidos:", len(validos))
print("Inválidos:", invalidos["nombre"].tolist())
print("Repetidos:", validos.duplicated(subset=["telefono"]).sum())
```

<!-- explicacion -->
El orden de los reemplazos no importa aquí, pero sí que `+56` se quite antes de contar: con él, ningún número tendría 9 dígitos. `dtype=str` al leer evita que pandas convierta a número la columna cuando todos los teléfonos vienen sin símbolos.

<!-- pasos -->
1. La plantilla lee los números como texto. Cambia por nada el +56, los espacios y los guiones.
2. Guarda la columna limpia y muestra la tabla.
3. Separa las filas según si el largo es 9 o no.
4. Muestra cuántas son válidas y los nombres de las inválidas.
5. Cuenta los repetidos, mirando solo las válidas.

<!-- ojo -->
Dos números escritos de distinta manera pueden ser el mismo cuando están limpios.

<!-- pregunta -->
```quiz
question: Alguien escribió «+56 9 123 4567». ¿Es válido?
options:
  - Sí, quedan 9 dígitos
  - No, quedan 8 dígitos
  - No, porque tiene espacios
answer: 1
explain: Sin el +56 queda 91234567.
```
