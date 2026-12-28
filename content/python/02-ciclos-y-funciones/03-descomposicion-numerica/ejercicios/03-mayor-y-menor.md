---
title: Dígito mayor y menor
difficulty: media
minutes: 10
tags:
  - descomposición numérica
  - máximo y mínimo
summary: Encuentra el dígito más grande y el más pequeño de un número.
hints:
  - Parte suponiendo que el mayor y el menor son el último dígito. Después recorre los demás comparando.
  - text: Como cada dígito está entre 0 y 9, también puedes partir con mayor = 0 y menor = 9.
    after: 2
tests:
  - in: '583917'
    out: |
      Mayor: 9
      Menor: 1
      Diferencia: 8
  - in: '4'
    out: |
      Mayor: 4
      Menor: 4
      Diferencia: 0
  - in: '1000'
    hidden: true
    out: |
      Mayor: 1
      Menor: 0
      Diferencia: 1
  - in: '777'
    hidden: true
    out: |
      Mayor: 7
      Menor: 7
      Diferencia: 0
---

Lee un entero positivo y muestra su dígito mayor, su dígito menor y la diferencia entre ambos.

Con la entrada `583917`:

```output
Mayor: 9
Menor: 1
Diferencia: 8
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
mayor = 0
menor = 9

while n > 0:
    digito = n % 10
    if digito > mayor:
        mayor = digito
    if digito < menor:
        menor = digito
    n //= 10

print(f"Mayor: {mayor}")
print(f"Menor: {menor}")
print(f"Diferencia: {mayor - menor}")
```

<!-- explicacion -->
Como los dígitos siempre están entre 0 y 9, partir con `mayor = 0` y `menor = 9` es seguro: cualquier dígito real va a reemplazar esos valores si corresponde. Es el mismo patrón de máximo y mínimo que se usa con cualquier serie de datos.

<!-- pasos -->
1. Parte con un mayor muy chico y un menor muy grande, para que el primer dígito los reemplace.
2. Saca los dígitos uno por uno y compara cada uno con los dos.
3. Quita el dígito y repite hasta que no queden.
4. Muestra los dos y su diferencia.

<!-- ojo -->
Un mismo dígito puede ser el mayor y el menor a la vez.
