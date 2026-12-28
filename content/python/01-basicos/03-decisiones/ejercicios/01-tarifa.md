---
title: Tarifa del pasaje
difficulty: facil
minutes: 6
tags:
  - if
  - elif
summary: Según la edad, muestra qué tarifa paga un pasajero.
hints:
  - Revisa primero si es menor de 12, después si tiene 65 o más. Lo que queda es la tarifa general.
tests:
  - in: '8'
    out: |
      Tarifa infantil: 300
  - in: '30'
    out: |
      Tarifa general: 800
  - in: '70'
    hidden: true
    out: |
      Tarifa adulto mayor: 400
  - in: '12'
    hidden: true
    out: |
      Tarifa general: 800
  - in: '65'
    hidden: true
    out: |
      Tarifa adulto mayor: 400
---

Una empresa de buses cobra según la edad:

- Menores de 12 años: tarifa infantil de 300 pesos.
- Desde los 65 años: tarifa adulto mayor de 400 pesos.
- El resto paga la tarifa general de 800 pesos.

Lee la edad (un entero) y muestra la tarifa.

Con la entrada `8`:

```output
Tarifa infantil: 300
```

Con la entrada `30`:

```output
Tarifa general: 800
```

<!-- plantilla -->
```python
edad = int(input())

```

<!-- solucion -->
```python
edad = int(input())

if edad < 12:
    print("Tarifa infantil: 300")
elif edad >= 65:
    print("Tarifa adulto mayor: 400")
else:
    print("Tarifa general: 800")
```

<!-- explicacion -->
Los dos casos especiales se revisan primero y el `else` atrapa todo lo demás. Cuidado con los bordes: a los 12 años ya se paga tarifa general y a los 65 ya es adulto mayor.

<!-- pasos -->
1. Lee la edad como entero.
2. Pregunta primero por los niños y después por los adultos mayores.
3. El resto paga la tarifa general.
4. Muestra el nombre de la tarifa con su precio.

<!-- ojo -->
Mira bien los bordes: qué pasa justo a los 12 y justo a los 65.

<!-- pregunta -->
```quiz
question: ¿Qué tarifa paga alguien de 12 años?
options:
  - La infantil
  - La general
  - La de adulto mayor
answer: 1
explain: La infantil es para menores de 12, y quien ya tiene 12 no entra en ese grupo.
```
