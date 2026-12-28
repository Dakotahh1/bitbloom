---
title: Cajas gruesas y cajas finas
difficulty: media
minutes: 28
tags:
  - búsqueda local
  - empaquetamiento
  - función objetivo
summary: Mejora un empaquetamiento por primer ajuste con dos funciones objetivo y comprueba cuál guía mejor la búsqueda.
hints:
  - Representa cada caja con una lista de objetos y guarda su carga y la caja de cada objeto. Las cajas vacías se quedan en la lista, pero ya no reciben objetos.
  - text: 'Escribe una sola búsqueda que reciba una función de mejora `mejora(i, a, b)`: para la gruesa vale 1 si la caja `a` tiene un solo objeto y 0 si no; para la fina, 2s · (carga(b) + s − carga(a)).'
    after: 2
  - text: 'Parte las dos búsquedas desde copias del primer ajuste: si modificas las listas en la primera, la segunda ya no parte del mismo lugar.'
    after: 3
tests:
  - in: |-
      9 20
      5 9 12 10 9 9 4 12 4
    out: |
      Primer ajuste: 5 cajas
      Búsqueda gruesa: 5 cajas
      Búsqueda fina: 4 cajas
      Cota inferior: 4
      Caja 1: objetos 2 6 8, carga 20
      Caja 2: objetos 3 4, carga 19
      Caja 3: objetos 1 5, carga 18
      Caja 4: objetos 0 7, carga 17
  - in: |-
      3 10
      3 3 3
    out: |
      Primer ajuste: 1 cajas
      Búsqueda gruesa: 1 cajas
      Búsqueda fina: 1 cajas
      Cota inferior: 1
      Caja 0: objetos 0 1 2, carga 9
  - in: 80 100 2
    hidden: true
    out: |
      Primer ajuste: 38 cajas
      Búsqueda gruesa: 38 cajas
      Búsqueda fina: 36 cajas
      Cota inferior: 35
  - in: 60 50 7
    hidden: true
    out: |
      Primer ajuste: 25 cajas
      Búsqueda gruesa: 25 cajas
      Búsqueda fina: 24 cajas
      Cota inferior: 23
  - in: 80 100 8
    hidden: true
    out: |
      Primer ajuste: 34 cajas
      Búsqueda gruesa: 34 cajas
      Búsqueda fina: 33 cajas
      Cota inferior: 32
  - in: |-
      10 20
      10 12 5 10 7 13 3 10 10 12
    hidden: true
    out: |
      Primer ajuste: 6 cajas
      Búsqueda gruesa: 6 cajas
      Búsqueda fina: 5 cajas
      Cota inferior: 5
      Caja 0: objetos 2 6 9, carga 20
      Caja 1: objetos 1, carga 12
      Caja 2: objetos 3 7, carga 20
      Caja 3: objetos 4 5, carga 20
      Caja 4: objetos 0 8, carga 20
---

Hay que guardar `n` objetos, numerados desde 0, en cajas de capacidad `C`. Parte con la heurística del **primer ajuste**: cada objeto, en orden, va a la primera caja donde cabe y, si no cabe en ninguna, a una caja nueva; las cajas quedan numeradas desde 0 en el orden en que se abren.

Después, mejora esa solución con dos búsquedas locales, cada una desde el resultado del primer ajuste. En ambas, un movimiento cambia un objeto a otra caja que no esté vacía y donde quepa.

- **Gruesa:** la función objetivo es la cantidad de cajas, así que un movimiento solo mejora si saca el único objeto de una caja.
- **Fina:** se maximiza la suma de los cuadrados de las cargas. Mover un objeto de tamaño `s` de la caja `a` a la `b` la cambia en 2s · (carga(b) + s − carga(a)).

Ambas usan mejor mejora: el movimiento que más mejora; si empatan, el del objeto de menor número y, después, el de la caja de menor número. Muestra la cantidad de cajas de cada solución y la cota inferior, la suma de los tamaños dividida por `C` y redondeada hacia arriba. Si `n` es a lo más 20, muestra también las cajas que no quedaron vacías después de la búsqueda fina, con sus objetos en orden creciente.

La entrada trae `n` y `C`, y la segunda línea, los tamaños; si la primera línea trae además una semilla, la plantilla genera los tamaños. Con la entrada:

```
9 20
5 9 12 10 9 9 4 12 4
```

La salida es:

```output
Primer ajuste: 5 cajas
Búsqueda gruesa: 5 cajas
Búsqueda fina: 4 cajas
Cota inferior: 4
Caja 1: objetos 2 6 8, carga 20
Caja 2: objetos 3 4, carga 19
Caja 3: objetos 1 5, carga 18
Caja 4: objetos 0 7, carga 17
```

Hay hasta 80 objetos.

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


def leer_objetos():
    """Lee n, C y los tamaños. Si la primera línea trae una semilla, los tamaños se generan."""
    primera = list(map(int, input().split()))
    n, C = primera[0], primera[1]
    if len(primera) == 3:
        return C, [C // 10 + x % (6 * C // 10 + 1) for x in generar(n, primera[2], 1000000)]
    return C, list(map(int, input().split()))


C, tamanos = leer_objetos()
n = len(tamanos)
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


def leer_objetos():
    """Lee n, C y los tamaños. Si la primera línea trae una semilla, los tamaños se generan."""
    primera = list(map(int, input().split()))
    n, C = primera[0], primera[1]
    if len(primera) == 3:
        return C, [C // 10 + x % (6 * C // 10 + 1) for x in generar(n, primera[2], 1000000)]
    return C, list(map(int, input().split()))


C, tamanos = leer_objetos()
n = len(tamanos)

cajas, carga = [], []
for i, s in enumerate(tamanos):
    for b in range(len(cajas)):
        if carga[b] + s <= C:
            cajas[b].append(i)
            carga[b] += s
            break
    else:
        cajas.append([i])
        carga.append(s)


def buscar(mejora):
    """Mejor mejora desde una copia del primer ajuste. Devuelve las cajas y sus cargas."""
    cj = [caja[:] for caja in cajas]
    cg = carga[:]
    donde = {i: b for b, caja in enumerate(cj) for i in caja}
    while True:
        mejor = (0, -1, -1)
        for i in range(n):
            a, s = donde[i], tamanos[i]
            for b in range(len(cj)):
                if b != a and cj[b] and cg[b] + s <= C:
                    valor = mejora(cj, cg, i, a, b)
                    if valor > mejor[0]:
                        mejor = (valor, i, b)
        if mejor[1] == -1:
            return cj, cg
        _, i, b = mejor
        a, s = donde[i], tamanos[i]
        cj[a].remove(i)
        cg[a] -= s
        cj[b].append(i)
        cg[b] += s
        donde[i] = b


def gruesa(cj, cg, i, a, b):
    return 1 if len(cj[a]) == 1 else 0


def fina(cj, cg, i, a, b):
    s = tamanos[i]
    return 2 * s * (cg[b] + s - cg[a])


def usadas(cj):
    return sum(1 for caja in cj if caja)


print("Primer ajuste:", usadas(cajas), "cajas")
print("Búsqueda gruesa:", usadas(buscar(gruesa)[0]), "cajas")
cj, cg = buscar(fina)
print("Búsqueda fina:", usadas(cj), "cajas")
print("Cota inferior:", -(-sum(tamanos) // C))
if n <= 20:
    for b, caja in enumerate(cj):
        if caja:
            print(f"Caja {b}: objetos {' '.join(map(str, sorted(caja)))}, carga {cg[b]}")
```

<!-- explicacion -->
Cada paso revisa a lo más n · k movimientos, con k cajas, y evalúa cada uno en O(1). La búsqueda fina siempre termina, porque la suma de cuadrados sube en cada movimiento y tiene un máximo.

En las pruebas, la búsqueda gruesa nunca mejora el primer ajuste: si un objeto quedó solo en una caja es porque no cupo en las anteriores, y es raro que después quepa en otra. La fina, en cambio, mueve objetos hacia las cajas más llenas aunque la cantidad de cajas no cambie, y así termina vaciando alguna. En el ejemplo pasa de 5 a 4 cajas, que es la cota inferior: la solución es óptima.

<!-- pasos -->
1. Haz el primer ajuste: cada objeto va a la primera caja donde cabe, o abre una nueva.
2. Escribe una sola búsqueda, y deja como parámetro cuánto mejora cada movimiento.
3. En cada paso prueba cada objeto en cada caja que no sea la suya, que no esté vacía y donde quepa.
4. En la gruesa, un movimiento mejora solo si el objeto estaba solo en su caja. En la fina, usa la fórmula.
5. Aplica el que más mejora y repite hasta que no haya ninguno.
6. Cuenta las cajas que no quedaron vacías.

<!-- ojo -->
Las cajas conservan su número aunque otras se vacíen. Mira cuál falta en el ejemplo.

<!-- pregunta -->
```quiz
question: La capacidad es 10 y los tamaños son 6, 5 y 4, en ese orden. ¿Qué hace el primer ajuste?
options:
  - El 6 y el 4 en una caja, y el 5 en otra
  - El 6 en una caja, y el 5 y el 4 en otra
  - Una caja para cada uno
answer: 0
explain: El 5 no cabe con el 6. El 4 va a la primera caja donde cabe, que es la del 6.
```
