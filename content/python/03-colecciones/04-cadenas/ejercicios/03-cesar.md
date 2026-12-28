---
title: Cifrado César
difficulty: media
minutes: 12
tags:
  - cadenas
  - ord
  - chr
summary: Cifra un mensaje desplazando cada letra k posiciones en el alfabeto.
hints:
  - Para una minúscula c, su posición en el alfabeto es ord(c) - ord("a"), un número de 0 a 25.
  - text: La letra cifrada es chr(ord("a") + (posición + k) % 26). Para mayúsculas, lo mismo con "A".
    after: 2
  - text: Arma el resultado en un texto nuevo, agregando cada carácter cifrado o, si no es letra, el mismo carácter.
    after: 3
tests:
  - in: |-
      3
      Hola Mundo
    out: |
      Krod Pxqgr
  - in: |-
      1
      zZ az
    out: |
      aA ba
  - in: |-
      13
      Programar en Python, version 3
    hidden: true
    out: |
      Cebtenzne ra Clguba, irefvba 3
  - in: |-
      25
      abc XYZ
    hidden: true
    out: |
      zab WXY
---

El cifrado César reemplaza cada letra por la que está `k` posiciones más adelante en el alfabeto inglés (26 letras), volviendo a empezar después de la `z`. Las mayúsculas siguen siendo mayúsculas y lo que no es letra no cambia.

Lee `k` (entre 1 y 25) en la primera línea y el mensaje en la segunda (sin tildes ni ñ). Muestra el mensaje cifrado.

Con la entrada:

```
3
Hola Mundo
```

La salida es:

```output
Krod Pxqgr
```

<!-- plantilla -->
```python
k = int(input())
mensaje = input()

```

<!-- solucion -->
```python
def cifrar(c, k):
    if "a" <= c <= "z":
        return chr(ord("a") + (ord(c) - ord("a") + k) % 26)
    if "A" <= c <= "Z":
        return chr(ord("A") + (ord(c) - ord("A") + k) % 26)
    return c


k = int(input())
mensaje = input()
cifrado = ""
for c in mensaje:
    cifrado += cifrar(c, k)
print(cifrado)
```

<!-- explicacion -->
`ord` convierte la letra en un número para poder sumarle `k`, el módulo 26 hace que la cuenta dé la vuelta y `chr` la vuelve a convertir en letra. Como los textos son inmutables, el resultado se arma en una cadena nueva. La condición `"a" <= c <= "z"` revisa que sea una letra minúscula del alfabeto inglés.

<!-- pasos -->
1. Recorre el mensaje y decide qué hacer con cada carácter.
2. Si es una letra, averigua su lugar en el alfabeto, contando desde 0.
3. Súmale k y quédate con el resto al dividir por 26, para dar la vuelta después de la z.
4. Convierte ese lugar otra vez en una letra, cuidando si era mayúscula.
5. Lo que no es letra pasa igual.

<!-- ojo -->
Los espacios y los signos no se cifran.
