---
title: Probar de nuevo
difficulty: media
minutes: 20
tags:
  - búsqueda local
  - reinicios
  - n reinas
summary: Repite la búsqueda local de las reinas desde muchas posiciones iniciales y quédate con la mejor.
hints:
  - Reutiliza la búsqueda del ejercicio anterior como una función que reciba las filas y devuelva los conflictos finales.
  - text: Recorre los intentos de 1 a R guardando la cantidad de soluciones, el primer intento con solución y sus filas, y el menor número de conflictos con el primer intento que lo logró.
    after: 2
tests:
  - in: 8 10 1
    out: |
      Intento 1: solución
      Intento 2: 1 conflicto
      Intento 3: 1 conflicto
      Intento 4: 1 conflicto
      Intento 5: 2 conflictos
      Intento 6: 1 conflicto
      Intento 7: solución
      Intento 8: 1 conflicto
      Intento 9: solución
      Intento 10: 1 conflicto
      Soluciones: 3 de 10
      Primera solución: intento 1
      Filas: 5 2 4 7 0 3 1 6
  - in: 6 6 3
    out: |
      Intento 1: 1 conflicto
      Intento 2: 1 conflicto
      Intento 3: 1 conflicto
      Intento 4: 1 conflicto
      Intento 5: 1 conflicto
      Intento 6: 1 conflicto
      Soluciones: 0 de 6
      Menos conflictos: 1, en el intento 1
  - in: 8 60 3
    hidden: true
    out: |
      Soluciones: 10 de 60
      Primera solución: intento 5
      Filas: 2 6 1 7 5 3 0 4
  - in: 20 15 7
    hidden: true
    out: |
      Soluciones: 0 de 15
      Menos conflictos: 1, en el intento 3
  - in: 3 5 1
    hidden: true
    out: |
      Intento 1: 1 conflicto
      Intento 2: 1 conflicto
      Intento 3: 1 conflicto
      Intento 4: 1 conflicto
      Intento 5: 1 conflicto
      Soluciones: 0 de 5
      Menos conflictos: 1, en el intento 1
  - in: 40 6 11
    hidden: true
    out: |
      Intento 1: 6 conflictos
      Intento 2: 3 conflictos
      Intento 3: 2 conflictos
      Intento 4: 5 conflictos
      Intento 5: 2 conflictos
      Intento 6: 2 conflictos
      Soluciones: 0 de 6
      Menos conflictos: 2, en el intento 3
---

La búsqueda local del ejercicio anterior se queda muchas veces en un óptimo local. Repítela desde `R` posiciones iniciales distintas y quédate con la mejor: en el intento `k`, numerado desde 1, la plantilla genera las filas iniciales con la semilla `semilla + k − 1`. Usa las mismas reglas: mejor mejora, con empates a favor de la columna menor y, después, de la fila menor.

La entrada trae `n`, `R` y la semilla. Si `R` es a lo más 10, muestra el resultado de cada intento. Después muestra cuántos intentos encontraron una solución y, si alguno lo hizo, el primero y, si `n` es a lo más 30, sus filas finales; si ninguno lo hizo, el menor número de conflictos y el primer intento que lo logró. Con la entrada `8 10 1`:

```output
Intento 1: solución
Intento 2: 1 conflicto
Intento 3: 1 conflicto
Intento 4: 1 conflicto
Intento 5: 2 conflictos
Intento 6: 1 conflicto
Intento 7: solución
Intento 8: 1 conflicto
Intento 9: solución
Intento 10: 1 conflicto
Soluciones: 3 de 10
Primera solución: intento 1
Filas: 5 2 4 7 0 3 1 6
```

Con la entrada `6 6 3`, ningún intento encuentra una solución:

```output
Intento 1: 1 conflicto
Intento 2: 1 conflicto
Intento 3: 1 conflicto
Intento 4: 1 conflicto
Intento 5: 1 conflicto
Intento 6: 1 conflicto
Soluciones: 0 de 6
Menos conflictos: 1, en el intento 1
```

<!-- plantilla -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


n, R, semilla = map(int, input().split())


def filas_iniciales(intento):
    """Filas iniciales del intento, numerado desde 1."""
    return generar(n, semilla + intento - 1, n)
```

<!-- solucion -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


n, R, semilla = map(int, input().split())


def filas_iniciales(intento):
    """Filas iniciales del intento, numerado desde 1."""
    return generar(n, semilla + intento - 1, n)


def buscar(filas):
    """Mejor mejora desde filas, que se modifica. Devuelve los conflictos finales y los movimientos."""
    n = len(filas)
    en_fila = [0] * n
    en_diag = [0] * (2 * n - 1)      # índice: fila - columna + n - 1
    en_anti = [0] * (2 * n - 1)      # índice: fila + columna
    for c, f in enumerate(filas):
        en_fila[f] += 1
        en_diag[f - c + n - 1] += 1
        en_anti[f + c] += 1
    conflictos = sum(x * (x - 1) // 2 for x in en_fila + en_diag + en_anti)
    movimientos = 0
    while True:
        mejor = (0, -1, -1)
        for c in range(n):
            v = filas[c]
            sale = en_fila[v] + en_diag[v - c + n - 1] + en_anti[v + c] - 3
            for f in range(n):
                if f != v:
                    cambio = en_fila[f] + en_diag[f - c + n - 1] + en_anti[f + c] - sale
                    if cambio < mejor[0]:
                        mejor = (cambio, c, f)
        cambio, c, f = mejor
        if c == -1:
            return conflictos, movimientos
        v = filas[c]
        en_fila[v] -= 1
        en_diag[v - c + n - 1] -= 1
        en_anti[v + c] -= 1
        en_fila[f] += 1
        en_diag[f - c + n - 1] += 1
        en_anti[f + c] += 1
        filas[c] = f
        conflictos += cambio
        movimientos += 1


def contar(x, palabra):
    return f"{x} {palabra}" + ("" if x == 1 else "s")


soluciones = 0
primera = None
menos = None
for intento in range(1, R + 1):
    filas = filas_iniciales(intento)
    conflictos, _ = buscar(filas)
    if R <= 10:
        print(f"Intento {intento}:", "solución" if conflictos == 0 else contar(conflictos, "conflicto"))
    if conflictos == 0:
        soluciones += 1
        if primera is None:
            primera = (intento, filas)
    if menos is None or conflictos < menos[0]:
        menos = (conflictos, intento)

print(f"Soluciones: {soluciones} de {R}")
if primera is not None:
    print("Primera solución: intento", primera[0])
    if n <= 30:
        print("Filas:", *primera[1])
else:
    print(f"Menos conflictos: {menos[0]}, en el intento {menos[1]}")
```

<!-- explicacion -->
Cada intento es independiente y cuesta lo mismo que una búsqueda local, así que R intentos cuestan R veces eso. Si un intento encuentra una solución con probabilidad p, la probabilidad de que fallen los R es (1 − p)ᴿ, que baja muy rápido: con p = 0,1, fallan los 30 intentos menos de 5 veces de cada 100.

Con 8 reinas, aproximadamente una de cada seis búsquedas encuentra una solución: 10 de 60 en una de las pruebas. Con 20 o 40 reinas, la mejor mejora estricta casi nunca lo logra, porque se detiene en mesetas donde ningún movimiento baja los conflictos pero varios los mantienen. Ahí ayuda permitir esos movimientos laterales, o combinar los reinicios con otras técnicas de la lección, como el recocido.

<!-- pasos -->
1. Deja la búsqueda del ejercicio de las reinas como una función que devuelva los conflictos finales.
2. En cada intento, pide las filas iniciales a la plantilla y aplícale la búsqueda.
3. Cuenta los intentos que terminan sin conflictos, y guarda el primero.
4. Guarda también el menor número de conflictos y en qué intento salió por primera vez.
5. Las últimas líneas dependen de si alguno encontró una solución.

<!-- ojo -->
Encontrar una solución no termina el programa: hay que contar en cuántos intentos aparece.

<!-- pregunta -->
```quiz
question: La semilla de la entrada es 10. ¿Con cuál se generan las filas del intento 3?
options:
  - "3"
  - "12"
  - "13"
answer: 1
explain: Es semilla + k - 1. El primer intento usa justo la 10.
```
