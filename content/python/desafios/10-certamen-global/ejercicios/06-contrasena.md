---
title: Contraseña segura
difficulty: media
minutes: 12
tags:
  - cadenas
  - isupper
  - isdigit
summary: Revisa una contraseña contra seis reglas y muestra las que no cumple.
tests:
  - in: |-
      Valpo2026!
    out: |
      Segura
  - in: |-
      hola mundo
    out: |
      Insegura
      2. Tiene al menos una mayúscula
      4. Tiene al menos un dígito
      5. Tiene al menos un símbolo
      6. No tiene espacios
  - in: |-
      Ab1!
    hidden: true
    out: |
      Insegura
      1. Tiene al menos 8 caracteres
  - in: |-
      CONTRASEÑA123#
    hidden: true
    out: |
      Insegura
      3. Tiene al menos una minúscula
  - in: |-
      abcdefgh
    hidden: true
    out: |
      Insegura
      2. Tiene al menos una mayúscula
      4. Tiene al menos un dígito
      5. Tiene al menos un símbolo
  - in: |-
      Clave Segura 9?
    hidden: true
    out: |
      Insegura
      6. No tiene espacios
  - in: |-
      ñandú_2026X
    hidden: true
    out: |
      Segura
---

Una contraseña es segura si cumple estas reglas:

1. Tiene al menos 8 caracteres.
2. Tiene al menos una mayúscula.
3. Tiene al menos una minúscula.
4. Tiene al menos un dígito.
5. Tiene al menos un símbolo, es decir, un carácter que no es letra, dígito ni espacio.
6. No tiene espacios.

Lee una contraseña y muestra `Segura` si cumple todo. Si no, muestra `Insegura` y, en una línea cada una, las reglas que no cumple, con su número y su texto sin el punto final.

Con la entrada:

```
Valpo2026!
```

La salida es:

```output
Segura
```

Y con la entrada:

```
hola mundo
```

La salida es:

```output
Insegura
2. Tiene al menos una mayúscula
4. Tiene al menos un dígito
5. Tiene al menos un símbolo
6. No tiene espacios
```

<!-- plantilla -->
```python
clave = input()

```

<!-- solucion -->
```python
clave = input()
mayuscula = False
minuscula = False
digito = False
simbolo = False
espacio = False
for c in clave:
    if c.isupper():
        mayuscula = True
    elif c.islower():
        minuscula = True
    elif c.isdigit():
        digito = True
    elif c == " ":
        espacio = True
    elif not c.isalpha():
        simbolo = True

fallas = []
if len(clave) < 8:
    fallas.append("1. Tiene al menos 8 caracteres")
if not mayuscula:
    fallas.append("2. Tiene al menos una mayúscula")
if not minuscula:
    fallas.append("3. Tiene al menos una minúscula")
if not digito:
    fallas.append("4. Tiene al menos un dígito")
if not simbolo:
    fallas.append("5. Tiene al menos un símbolo")
if espacio:
    fallas.append("6. No tiene espacios")

if len(fallas) == 0:
    print("Segura")
else:
    print("Insegura")
    for falla in fallas:
        print(falla)
```

<!-- explicacion -->
Un solo recorrido marca qué tipos de carácter aparecen. Las reglas se revisan después, en orden, y las que fallan se guardan en una lista: si queda vacía, la contraseña es segura. Un espacio no cuenta como símbolo, por eso se revisa antes de la última rama.
