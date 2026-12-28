---
title: Búsqueda binaria
minutes: 15
---

Si la lista está ordenada, buscar no requiere revisar todo. Basta comparar con el elemento del medio: si x es menor, no puede estar en la mitad derecha, y si es mayor, no puede estar en la izquierda. Cada comparación descarta la mitad de lo que queda.

La idea es simple, pero la búsqueda binaria es famosa por lo fácil que es programarla mal. El invariante es lo que permite escribirla sin errores.

## La versión con intervalo cerrado

```python run
def busqueda_binaria(a, x):
    lo, hi = 0, len(a) - 1
    # Invariante: si x está en a, está en a[lo..hi]
    while lo <= hi:
        medio = (lo + hi) // 2
        if a[medio] == x:
            return medio
        if a[medio] < x:
            lo = medio + 1
        else:
            hi = medio - 1
    return -1

a = [3, 8, 15, 21, 30, 42, 57, 64]
print(busqueda_binaria(a, 42), busqueda_binaria(a, 3), busqueda_binaria(a, 20))
```

```output
5 0 -1
```

- **Inicialización:** `a[0..n−1]` es la lista completa, así que si x está, está ahí.
- **Mantención:** si `a[medio] < x`, como la lista está ordenada, todo `a[lo..medio]` es menor que x y se puede descartar: `lo = medio + 1` conserva el invariante. El caso `a[medio] > x` es simétrico.
- **Terminación:** el ciclo termina cuando encuentra x o cuando `lo > hi`. En ese caso `a[lo..hi]` está vacío, y el invariante dice que x no está en la lista.

El ciclo termina siempre porque el tamaño del intervalo, `hi − lo + 1`, baja en cada vuelta: por eso es importante el `+ 1` y el `− 1`. Si escribieras `lo = medio`, con `lo = 4` y `hi = 5` el medio sería 4 y el intervalo nunca cambiaría.

```pip
idea: Prueba tu búsqueda con listas de uno y de dos elementos. Ahí aparecen casi todos los errores.
question: La lista es 3 8 15 21 30 y buscas el 21. ¿Con cuáles se compara?
options:
  - "15 y 21"
  - "3, 8, 15 y 21"
  - "30 y 21"
answer: 0
explain: El medio es 15. Como es menor, queda 21 y 30, y el nuevo medio es 21.
```

## Cuánto tarda

Cada vuelta deja a lo más la mitad del intervalo, así que después de k vueltas quedan a lo más n / 2ᵏ elementos. Con k > log₂ n no queda ninguno:

```python run
def vueltas(n, x):
    a = list(range(n))
    lo, hi, v = 0, n - 1, 0
    while lo <= hi:
        v += 1
        medio = (lo + hi) // 2
        if a[medio] == x:
            break
        if a[medio] < x:
            lo = medio + 1
        else:
            hi = medio - 1
    return v

print(vueltas(1_000_000, -1), vueltas(1_000_000, 499_999))
```

```output
19 1
```

Con un millón de elementos, a lo más 20 vueltas. La búsqueda binaria es **O(log n)** y **Ω(1)**: en el mejor caso, el primer medio ya es x.

## La primera posición que cumple algo

Una variante muy útil no busca un valor exacto, sino la primera posición donde `a[i] >= x`. Esa posición también dice cuántos elementos son menores que x, y funciona aunque haya repetidos:

```python run
def primera_mayor_o_igual(a, x):
    lo, hi = 0, len(a)
    # Invariante: todo a[0..lo-1] es < x y todo a[hi..n-1] es >= x
    while lo < hi:
        medio = (lo + hi) // 2
        if a[medio] < x:
            lo = medio + 1
        else:
            hi = medio
    return lo

a = [2, 4, 4, 4, 7, 9]
print(primera_mayor_o_igual(a, 4), primera_mayor_o_igual(a, 5), primera_mayor_o_igual(a, 10))
```

```output
1 4 6
```

Aquí el intervalo es semiabierto, `hi` parte en n y la actualización es `hi = medio`, sin `− 1`, porque `a[medio]` cumple la condición y podría ser la respuesta. Lo que importa no es memorizar qué versión lleva qué signo, sino escribir el invariante y elegir cada actualización para conservarlo.

```pip
idea: Antes de escribir la búsqueda, decide si `hi` está incluido en el intervalo. Todo lo demás sale de esa decisión.
```

```quiz
question: "En la versión con intervalo cerrado, ¿qué pasa si se cambia `lo = medio + 1` por `lo = medio`?"
options:
  - Nada, el resultado es el mismo
  - Puede quedar en un ciclo infinito cuando lo y hi son vecinos
  - Encuentra x más rápido
answer: 1
explain: Con lo = 4 y hi = 5, medio vale 4. Si a[4] < x, lo vuelve a valer 4 y el intervalo no cambia nunca.
```
