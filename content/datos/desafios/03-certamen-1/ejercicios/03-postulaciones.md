---
title: Postulaciones
difficulty: dificil
minutes: 30
tags:
  - drop_duplicates
  - filtrar
  - nlargest
summary: Elige a los seleccionados de una carrera con cupos limitados.
tests:
  - files:
      postulantes.csv: |
        rut,nombre,carrera,puntaje
        20111222,Ana Rojas,Informática,712
        20333444,Bruno Díaz,Civil,688
        20111222,Ana Rojas,Informática,712
        20555666,Carla Soto,Informática,655
        20777888,Diego Paz,Informática,731
        20999000,Elisa Mora,Informática,698
        21111222,Felipe Lagos,Civil,702
        20555666,Carla Soto,Informática,655
        21333444,Gabriela Ruiz,Informática,640
    out: |
      Postulantes: 5
             nombre  puntaje
      4   Diego Paz      731
      0   Ana Rojas      712
      5  Elisa Mora      698
      3  Carla Soto      655
      Puntaje de corte: 655
  - files:
      postulantes.csv: |
        rut,nombre,carrera,puntaje
        1,Iván Toro,Informática,600
        2,Julia Vera,Civil,710
        1,Iván Toro,Informática,600
        3,Kevin Ríos,Informática,622
    hidden: true
    out: |
      Postulantes: 2
             nombre  puntaje
      3  Kevin Ríos      622
      0   Iván Toro      600
      Puntaje de corte: 600
check: tokens
---

`postulantes.csv` tiene las postulaciones a dos carreras. Algunas personas enviaron su postulación más de una vez, y se reconocen por el rut repetido: cuenta solo la primera.

Informática tiene 4 cupos. Muestra cuántas personas distintas postularon a Informática, y después el nombre y el puntaje de las seleccionadas, de mayor a menor puntaje. Si postularon menos de 4, quedan todas. Termina con el puntaje de corte, el menor puntaje entre las seleccionadas.

```csv file=postulantes.csv
rut,nombre,carrera,puntaje
20111222,Ana Rojas,Informática,712
20333444,Bruno Díaz,Civil,688
20111222,Ana Rojas,Informática,712
20555666,Carla Soto,Informática,655
20777888,Diego Paz,Informática,731
20999000,Elisa Mora,Informática,698
21111222,Felipe Lagos,Civil,702
20555666,Carla Soto,Informática,655
21333444,Gabriela Ruiz,Informática,640
```

Con ese archivo:

```output
Postulantes: 5
       nombre  puntaje
4   Diego Paz      731
0   Ana Rojas      712
5  Elisa Mora      698
3  Carla Soto      655
Puntaje de corte: 655
```

<!-- plantilla -->
```python
import pandas as pd

postulantes = pd.read_csv("postulantes.csv")

```

<!-- solucion -->
```python
import pandas as pd

postulantes = pd.read_csv("postulantes.csv")
postulantes = postulantes.drop_duplicates(subset="rut")
informatica = postulantes[postulantes["carrera"] == "Informática"]
print("Postulantes:", len(informatica))

seleccionados = informatica.nlargest(4, "puntaje")
print(seleccionados[["nombre", "puntaje"]])
print("Puntaje de corte:", seleccionados["puntaje"].min())
```

<!-- explicacion -->
El orden importa: si se filtra la carrera antes de sacar los repetidos da lo mismo, pero si se cuenta antes de sacarlos, Ana y Carla cuentan dos veces. `nlargest(4, ...)` ya resuelve el caso de menos de 4 postulantes: entrega las que haya.
