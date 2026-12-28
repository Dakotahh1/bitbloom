---
title: ¿Es un correo válido?
difficulty: dificil
minutes: 18
tags:
  - cadenas
  - validación
summary: Revisa un correo electrónico contra varias reglas, en orden, e informa el primer problema que encuentre.
hints:
  - count("@") dice cuántas arrobas hay. Si hay exactamente una, split("@") separa el usuario del dominio.
  - text: Escribe una función que revise si todos los caracteres de un texto son letras, dígitos o alguno de los símbolos permitidos. Te sirve para el usuario y para el dominio.
    after: 2
  - text: Para el dominio, revisa con in, startswith y endswith que tenga un punto, que no empiece ni termine con uno y que no tenga dos seguidos.
    after: 3
tests:
  - in: ana.perez@correo.cl
    out: |
      Correo válido
  - in: ana@@correo.cl
    out: |
      Debe tener exactamente una @
  - in: '@correo.cl'
    hidden: true
    out: |
      Falta el usuario antes de la @
  - in: ana perez@correo.cl
    hidden: true
    out: |
      El usuario tiene caracteres no permitidos
  - in: ana@correo
    hidden: true
    out: |
      El dominio no es válido
  - in: ana@.correo.cl
    hidden: true
    out: |
      El dominio no es válido
  - in: ana@correo..cl
    hidden: true
    out: |
      El dominio no es válido
  - in: a_b-c.d@sub.dominio.com
    hidden: true
    out: |
      Correo válido
  - in: anacorreo.cl
    hidden: true
    out: |
      Debe tener exactamente una @
  - in: ana@corr#eo.cl
    hidden: true
    out: |
      El dominio no es válido
---

Lee un correo electrónico y revisa estas reglas en orden. Muestra el mensaje de la primera que no se cumpla o, si se cumplen todas, `Correo válido`.

| Regla | Mensaje si falla |
| --- | --- |
| tiene exactamente una `@` | `Debe tener exactamente una @` |
| hay algo antes de la `@` | `Falta el usuario antes de la @` |
| el usuario solo tiene letras, dígitos, `.`, `_` y `-` | `El usuario tiene caracteres no permitidos` |
| el dominio solo tiene letras, dígitos, `.` y `-`, tiene al menos un punto, no empieza ni termina con punto y no tiene dos puntos seguidos | `El dominio no es válido` |

Con la entrada `ana.perez@correo.cl`:

```output
Correo válido
```

<!-- plantilla -->
```python
correo = input()
```

<!-- solucion -->
```python
def caracteres_validos(texto, permitidos):
    for c in texto:
        if not (c.isalpha() or c.isdigit() or c in permitidos):
            return False
    return True


correo = input()
if correo.count("@") != 1:
    print("Debe tener exactamente una @")
else:
    usuario, dominio = correo.split("@")
    if usuario == "":
        print("Falta el usuario antes de la @")
    elif not caracteres_validos(usuario, "._-"):
        print("El usuario tiene caracteres no permitidos")
    elif (not caracteres_validos(dominio, ".-") or "." not in dominio
          or dominio.startswith(".") or dominio.endswith(".") or ".." in dominio):
        print("El dominio no es válido")
    else:
        print("Correo válido")
```

<!-- explicacion -->
Revisar las reglas en orden con `if` y `elif` hace que cada una pueda suponer que las anteriores ya se cumplen: `split("@")` entrega exactamente dos partes porque antes se comprobó que hay una sola arroba. La función `caracteres_validos` recibe los símbolos permitidos como parámetro, y así sirve para el usuario y para el dominio, que aceptan símbolos distintos. Una condición larga se puede repartir en varias líneas si va entre paréntesis.

<!-- pasos -->
1. Cuenta las arrobas. Si no hay exactamente una, muestra ese mensaje y termina.
2. Separa el usuario del dominio.
3. Revisa que el usuario no esté vacío y que todos sus caracteres estén permitidos.
4. Revisa el dominio: sus caracteres, que tenga un punto y dónde están los puntos.
5. Muestra solo el mensaje de la primera regla que falle.

<!-- ojo -->
El guion bajo se permite en el usuario, pero no en el dominio.
