---
title: Validar un RUT
difficulty: dificil
minutes: 20
tags:
  - cadenas
  - módulo 11
summary: Revisa si el dígito verificador de un RUT chileno es correcto, aceptando puntos y la K mayúscula o minúscula.
hints:
  - Limpia el RUT quitando los puntos con replace y pasándolo a mayúscula. Después sepáralo por el guion con split("-").
  - text: Recorre los dígitos del número de derecha a izquierda (puedes usar numero[::-1]) multiplicándolos por 2, 3, 4, 5, 6, 7 y volviendo a 2.
    after: 2
  - text: 'Calcula 11 - suma % 11: si da 11 el verificador es "0", si da 10 es "K" y si no, str(resultado).'
    after: 3
tests:
  - in: 12.345.678-5
    out: |
      RUT válido
  - in: 12345678-4
    out: |
      RUT inválido
  - in: 11.111.111-1
    hidden: true
    out: |
      RUT válido
  - in: 7654321-6
    hidden: true
    out: |
      RUT válido
  - in: 10.000.013-k
    hidden: true
    out: |
      RUT válido
  - in: 19-1
    hidden: true
    out: |
      RUT válido
  - in: 123A5678-5
    hidden: true
    out: |
      RUT inválido
---

El dígito verificador del RUT chileno se calcula con el algoritmo del **módulo 11**:

1. Se toman los dígitos del número de derecha a izquierda y se multiplican por la serie 2, 3, 4, 5, 6, 7, que se repite si hay más dígitos.
2. Se suman los productos.
3. Se calcula `11 - (suma % 11)`. Si da 11, el verificador es `0`; si da 10, es `K`; si no, es ese número.

Para 12345678: 8·2 + 7·3 + 6·4 + 5·5 + 4·6 + 3·7 + 2·2 + 1·3 = 138, y 11 - (138 % 11) = 5. El RUT es 12.345.678-5.

Lee un RUT, que puede venir con o sin puntos, con el verificador después de un guion (`k` o `K`). Muestra `RUT válido` o `RUT inválido`. Si el número antes del guion tiene algo que no sea un dígito, también es inválido.

Con la entrada `12.345.678-5`:

```output
RUT válido
```

<!-- plantilla -->
```python
rut = input()

```

<!-- solucion -->
```python
def verificador(numero):
    suma = 0
    factor = 2
    for c in numero[::-1]:
        suma += int(c) * factor
        factor += 1
        if factor > 7:
            factor = 2
    resultado = 11 - suma % 11
    if resultado == 11:
        return "0"
    if resultado == 10:
        return "K"
    return str(resultado)


rut = input().strip().replace(".", "").upper()
partes = rut.split("-")

if len(partes) == 2 and partes[0].isdigit() and len(partes[1]) == 1 and verificador(partes[0]) == partes[1]:
    print("RUT válido")
else:
    print("RUT inválido")
```

<!-- explicacion -->
La limpieza inicial (quitar espacios y puntos, pasar a mayúscula) permite aceptar todas las formas de escribir un mismo RUT. `split("-")` separa número y verificador, e `isdigit()` descarta números con letras antes de intentar convertirlos. Gracias a `and`, si una condición falla, las siguientes ni siquiera se evalúan, así que `verificador` nunca recibe un número inválido.

<!-- pasos -->
1. Quita los puntos y separa el número del verificador por el guion.
2. Revisa que el número tenga solo dígitos.
3. Recorre los dígitos desde el último, multiplicando por 2, 3 y así hasta 7. Después vuelve al 2.
4. Con la suma, calcula el verificador, cuidando los dos casos especiales.
5. Compáralo con el que venía escrito.

<!-- ojo -->
El verificador puede venir como k o como K, y las dos valen.

<!-- pregunta -->
```quiz
question: Si la suma da 143, ¿cuál es el verificador?
options:
  - "11"
  - "0"
  - K
answer: 1
explain: "143 es múltiplo de 11, así que la resta da 11, y en ese caso el verificador es 0."
```
