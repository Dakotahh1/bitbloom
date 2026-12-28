---
title: El botón de atrás
difficulty: media
minutes: 12
tags:
  - append
  - pop
  - pilas
summary: Simula el historial de un navegador, donde el botón de atrás vuelve a la última página visitada.
hints:
  - Guarda en una lista las páginas que vas dejando atrás. Al visitar una nueva, la actual pasa al final de esa lista.
  - text: Para volver, pop() saca la última página guardada, que es justo la anterior.
    after: 2
  - text: 'Al empezar no hay página actual: usa un texto vacío para eso y no lo guardes en el historial.'
    after: 3
tests:
  - in: |-
      visitar inicio.cl
      visitar noticias.cl
      visitar deportes.cl
      atras
      atras
      atras
      visitar clima.cl
      salir
    out: |
      Estás en inicio.cl
      Estás en noticias.cl
      Estás en deportes.cl
      Estás en noticias.cl
      Estás en inicio.cl
      No hay páginas anteriores
      Estás en clima.cl
  - in: |-
      atras
      visitar a.cl
      atras
      salir
    out: |
      No hay páginas anteriores
      Estás en a.cl
      No hay páginas anteriores
  - in: |-
      visitar a.cl
      visitar b.cl
      visitar c.cl
      atras
      visitar d.cl
      atras
      atras
      atras
      salir
    hidden: true
    out: |
      Estás en a.cl
      Estás en b.cl
      Estás en c.cl
      Estás en b.cl
      Estás en d.cl
      Estás en b.cl
      Estás en a.cl
      No hay páginas anteriores
---

Un navegador recuerda las páginas por las que pasaste para que el botón de atrás te devuelva a la anterior. Lee órdenes, una por línea, hasta `salir`:

- `visitar pagina`: abre esa página.
- `atras`: vuelve a la página anterior. Si no hay, muestra `No hay páginas anteriores`.

Después de cada orden que cambia de página, muestra `Estás en` y la página.

Con la entrada:

```
visitar inicio.cl
visitar noticias.cl
visitar deportes.cl
atras
atras
atras
visitar clima.cl
salir
```

La salida es:

```output
Estás en inicio.cl
Estás en noticias.cl
Estás en deportes.cl
Estás en noticias.cl
Estás en inicio.cl
No hay páginas anteriores
Estás en clima.cl
```

<!-- plantilla -->
```python
historial = []
actual = ""
linea = input()
```

<!-- solucion -->
```python
historial = []
actual = ""
linea = input()
while linea != "salir":
    partes = linea.split()
    if partes[0] == "visitar":
        if actual != "":
            historial.append(actual)
        actual = partes[1]
        print(f"Estás en {actual}")
    elif partes[0] == "atras":
        if len(historial) == 0:
            print("No hay páginas anteriores")
        else:
            actual = historial.pop()
            print(f"Estás en {actual}")
    linea = input()
```

<!-- explicacion -->
El historial funciona como una **pila**: la última página que entra es la primera que sale. `append` guarda la página que se deja y `pop()` sin argumentos recupera la más reciente. Al visitar `clima.cl` desde `inicio.cl`, la página `inicio.cl` queda guardada y el botón de atrás volvería a ella.

<!-- pasos -->
1. Guarda la página actual en una variable y las anteriores en una lista.
2. Al visitar, la actual pasa al final de la lista, si había una, y la nueva ocupa su lugar.
3. Al volver atrás, saca la última de la lista: esa es la actual.
4. Si la lista está vacía, muestra el aviso y quédate donde estabas.

<!-- ojo -->
La primera página que se visita no deja ninguna anterior.
