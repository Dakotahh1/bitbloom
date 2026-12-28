---
title: Impuesto por tramos
difficulty: dificil
minutes: 12
tags:
  - if
  - elif
  - tramos
summary: Calcula un impuesto progresivo, donde cada tasa se aplica solo a la parte del sueldo que cae en su tramo.
hints:
  - 'El 12% no se cobra sobre todo el sueldo: solo sobre lo que pasa de $2.000.000.'
  - text: 'Si el sueldo pasa de $2.000.000, el tramo del 5% está completo: son $1.100.000 al 5%.'
    after: 2
  - text: Para calcular un porcentaje sin decimales, multiplica primero y divide al final con //, como monto * 5 // 100.
    after: 3
tests:
  - in: '2500000'
    out: |
      Impuesto: $115000
      Sueldo líquido: $2385000
  - in: '800000'
    out: |
      Impuesto: $0
      Sueldo líquido: $800000
  - in: '1500000'
    hidden: true
    out: |
      Impuesto: $30000
      Sueldo líquido: $1470000
  - in: '2000000'
    hidden: true
    out: |
      Impuesto: $55000
      Sueldo líquido: $1945000
  - in: '900000'
    hidden: true
    out: |
      Impuesto: $0
      Sueldo líquido: $900000
  - in: '950033'
    hidden: true
    out: |
      Impuesto: $2501
      Sueldo líquido: $947532
  - in: '2000001'
    hidden: true
    out: |
      Impuesto: $55000
      Sueldo líquido: $1945001
---

En un país imaginario, el impuesto al sueldo se cobra por tramos:

| Parte del sueldo | Tasa |
| --- | --- |
| hasta $900.000 | 0% |
| entre $900.000 y $2.000.000 | 5% |
| sobre $2.000.000 | 12% |

Cada tasa se aplica **solo a la parte del sueldo que cae en su tramo**. Por ejemplo, con un sueldo de $2.500.000 se paga el 5% de 1.100.000, que son 55.000, más el 12% de 500.000, que son 60.000.

Lee un sueldo, un entero, y muestra el impuesto y el sueldo líquido, que es lo que queda después de pagarlo. Los porcentajes se calculan sin decimales, redondeando hacia abajo.

Con la entrada `2500000`:

```output
Impuesto: $115000
Sueldo líquido: $2385000
```

<!-- plantilla -->
```python
sueldo = int(input())
```

<!-- solucion -->
```python
sueldo = int(input())
if sueldo > 2000000:
    impuesto = (2000000 - 900000) * 5 // 100 + (sueldo - 2000000) * 12 // 100
elif sueldo > 900000:
    impuesto = (sueldo - 900000) * 5 // 100
else:
    impuesto = 0
print(f"Impuesto: ${impuesto}")
print(f"Sueldo líquido: ${sueldo - impuesto}")
```

<!-- explicacion -->
El error típico es cobrar el 12% sobre el sueldo completo, lo que haría que ganar un peso más de $2.000.000 costara miles de pesos en impuesto. Con tramos, cada parte paga su propia tasa: quien supera los $2.000.000 paga el tramo del 5% completo más el 12% del exceso. Multiplicar antes de dividir con `//` evita los decimales sin perder precisión en el camino.

<!-- pasos -->
1. Averigua en qué tramo cae el sueldo.
2. Si está en el del medio, cobra el 5% solo de la parte que pasa el primer límite.
3. Si está en el más alto, cobra el 5% de todo el tramo del medio y el 12% de lo que pasa el segundo límite.
4. Réstale el impuesto al sueldo y muestra los dos valores.

<!-- ojo -->
La tasa más alta no se aplica al sueldo completo.

<!-- pregunta -->
```quiz
question: ¿Cuánto impuesto paga un sueldo de 1000000?
options:
  - "$50000"
  - "$5000"
  - "$0"
answer: 1
explain: Solo 100.000 pesos pasan el primer límite, y el 5% de eso es 5.000.
```
