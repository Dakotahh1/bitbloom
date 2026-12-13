---
title: Texto comprimido
difficulty: media
minutes: 25
tags:
  - cadenas
  - while
  - isdigit
summary: Reconstruye un texto guardado con cada letra seguida de cuántas veces se repite.
tests:
  - in: |-
      a3bc2d4
    out: |
      aaabccdddd
      Largo: 10
  - in: |-
      z12
    out: |
      zzzzzzzzzzzz
      Largo: 12
  - in: |-
      x
    out: |
      x
      Largo: 1
  - in: |-
      Mis2is2ip2i
    hidden: true
    out: |
      Mississippi
      Largo: 11
  - in: |-
      ab10c1
    hidden: true
    out: |
      abbbbbbbbbbc
      Largo: 12
  - in: |-
      Pa2n3e
    hidden: true
    out: |
      Paannne
      Largo: 7
---

Para ahorrar espacio, un programa guarda los textos con letras repetidas de forma comprimida: cada letra va seguida de cuántas veces se repite, y si aparece una sola vez, va sin número. Por ejemplo, `aaabccdddd` se guarda como `a3bc2d4`.

Lee un texto comprimido, que tiene solo letras y dígitos, y muestra el texto original y su largo. Las cantidades pueden tener más de un dígito, como en `z12`.

Con la entrada:

```
a3bc2d4
```

La salida es:

```output
aaabccdddd
Largo: 10
```

<!-- plantilla -->
```python
texto = input()

```

<!-- solucion -->
```python
texto = input()
resultado = ""
i = 0
while i < len(texto):
    letra = texto[i]
    i += 1
    numero = ""
    while i < len(texto) and texto[i].isdigit():
        numero += texto[i]
        i += 1
    if numero == "":
        veces = 1
    else:
        veces = int(numero)
    resultado += letra * veces
print(resultado)
print(f"Largo: {len(resultado)}")
```

<!-- explicacion -->
El texto se recorre con un `while` porque a veces hay que avanzar más de un carácter: después de cada letra se juntan en `numero` todos los dígitos que la siguen. Si no hay ninguno, la letra va una vez. `letra * veces` repite la letra, igual que `"ja" * 3`.
