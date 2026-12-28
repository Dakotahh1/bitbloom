---
title: La fila del banco
difficulty: dificil
minutes: 18
tags:
  - insert
  - pop
  - listas
summary: Simula la fila de atención de un banco, con clientes normales y preferenciales.
hints:
  - 'Usa una lista como fila: los que llegan se agregan al final con append y se atiende al primero con pop(0).'
  - text: Los preferenciales van detrás de los otros preferenciales que ya están esperando, pero delante de todos los normales. Lleva la cuenta de cuántos preferenciales hay en la fila para saber dónde insertar.
    after: 2
  - text: Al atender, si el atendido era preferencial, resta uno a esa cuenta. Puedes guardar en otra lista quiénes son preferenciales.
    after: 3
tests:
  - in: |-
      llega Ana
      llega Benja
      preferencial Carmen
      atender
      llega Dani
      preferencial Elena
      atender
      atender
      fin
    out: |
      Atendiendo a Carmen
      Atendiendo a Elena
      Atendiendo a Ana
      ['Benja', 'Dani']
  - in: |-
      atender
      fin
    out: |
      Nadie en la fila
      []
  - in: |-
      preferencial A
      preferencial B
      llega C
      preferencial D
      atender
      atender
      atender
      atender
      atender
      fin
    hidden: true
    out: |
      Atendiendo a A
      Atendiendo a B
      Atendiendo a D
      Atendiendo a C
      Nadie en la fila
      []
---

En un banco, los clientes hacen una sola fila. Los clientes preferenciales (adultos mayores, embarazadas) se ubican después de los demás preferenciales que ya están esperando, pero delante de todos los clientes normales.

Lee instrucciones hasta que llegue `fin`:

- `llega nombre`: un cliente normal se pone al final de la fila.
- `preferencial nombre`: un cliente preferencial entra en su lugar.
- `atender`: se atiende al primero de la fila. Muestra `Atendiendo a nombre`, o `Nadie en la fila` si está vacía.

Al final muestra quiénes siguen esperando, en orden, con el formato de una lista de Python.

Con la entrada:

```
llega Ana
llega Benja
preferencial Carmen
atender
llega Dani
preferencial Elena
atender
atender
fin
```

La salida es:

```output
Atendiendo a Carmen
Atendiendo a Elena
Atendiendo a Ana
['Benja', 'Dani']
```

<!-- plantilla -->
```python
fila = []
linea = input()

```

<!-- solucion -->
```python
fila = []
preferenciales = 0
linea = input()

while linea != "fin":
    partes = linea.split()
    if partes[0] == "llega":
        fila.append(partes[1])
    elif partes[0] == "preferencial":
        fila.insert(preferenciales, partes[1])
        preferenciales += 1
    elif partes[0] == "atender":
        if len(fila) == 0:
            print("Nadie en la fila")
        else:
            print(f"Atendiendo a {fila.pop(0)}")
            if preferenciales > 0:
                preferenciales -= 1
    linea = input()

print(fila)
```

<!-- explicacion -->
Los preferenciales siempre ocupan las primeras posiciones de la fila, así que basta con contarlos: el siguiente preferencial se inserta justo después del último, en la posición `preferenciales`. Como se atiende siempre al primero, mientras haya preferenciales esperando, el atendido es uno de ellos, y por eso se descuenta.

<!-- pasos -->
1. Además de la fila, lleva la cuenta de cuántos preferenciales están esperando.
2. Un cliente normal va al final.
3. Un preferencial entra justo después de los que ya esperan: la cuenta te dice en qué posición.
4. Al atender, saca al primero. Si quedaban preferenciales, era uno de ellos.
5. Si la fila está vacía, muestra el aviso.

<!-- ojo -->
Un preferencial no se adelanta a otro que llegó antes.

<!-- pregunta -->
```quiz
question: En la fila están Ana, preferencial, y Benja, normal. Llega Carla, preferencial. ¿En qué lugar queda?
options:
  - En el primero
  - En el segundo
  - En el tercero
answer: 1
explain: Va después de Ana, que también es preferencial, y antes de Benja.
```
