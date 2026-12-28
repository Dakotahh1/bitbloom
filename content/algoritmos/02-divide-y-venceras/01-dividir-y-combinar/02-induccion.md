---
title: Correctitud por inducción
minutes: 14
---

Para los algoritmos iterativos usaste invariantes. Para los recursivos, la herramienta natural es la **inducción**, porque un algoritmo recursivo ya está escrito como una demostración por inducción: resuelve los casos pequeños directo y los grandes a partir de casos más pequeños.

## La demostración en tres partes

Para demostrar que un algoritmo recursivo es correcto para toda entrada de tamaño n:

1. **Caso base:** el algoritmo es correcto para los tamaños que resuelve sin recursión.
2. **Hipótesis inductiva:** supón que es correcto para todas las entradas de tamaño menor que n.
3. **Paso inductivo:** demuestra que, con esa suposición, es correcto para las de tamaño n.

La hipótesis es justamente «confiar en la recursión». Solo vale si las llamadas recursivas reciben entradas **estrictamente más pequeñas**: si no, la cadena de razonamiento no tiene dónde apoyarse, y el algoritmo tampoco termina.

```pip
idea: Antes de escribir una llamada recursiva, revisa que reciba algo más chico. Si no, nunca llega al caso base.
question: Una función se llama a sí misma con n // 2, y su caso base es n = 1. ¿Con qué n no termina?
options:
  - Con 0
  - Con 7
  - Con 1000
answer: 0
explain: "0 // 2 es 0: el problema no se achica, y nunca llega a 1."
```

## Ejemplo: Quicksort con listas

Esta versión de Quicksort elige como pivote el primer elemento, separa el resto en menores y mayores o iguales, ordena cada grupo y los junta:

```python run
def quicksort(a):
    if len(a) <= 1:
        return a
    pivote = a[0]
    menores = [x for x in a[1:] if x < pivote]
    mayores = [x for x in a[1:] if x >= pivote]
    return quicksort(menores) + [pivote] + quicksort(mayores)

print(quicksort([33, 10, 55, 71, 29, 10, 3]))
```

```output
[3, 10, 10, 29, 33, 55, 71]
```

Demostremos que devuelve la lista ordenada.

- **Caso base:** con 0 o 1 elementos, devuelve la lista tal cual, y una lista de ese tamaño ya está ordenada.
- **Hipótesis:** quicksort ordena correctamente cualquier lista de menos de n elementos.
- **Paso inductivo:** sea `a` una lista de n ≥ 2 elementos. Cada elemento de `a[1:]` va exactamente a uno de los dos grupos, así que juntos tienen n − 1 elementos y cada uno tiene menos de n. Por la hipótesis, las dos llamadas devuelven sus grupos ordenados. Además, todo elemento de `menores` es menor que el pivote, y todo elemento de `mayores` es mayor o igual. Entonces la concatenación está ordenada y contiene los mismos elementos que `a`.

Fíjate en el detalle que hace funcionar el paso inductivo: el pivote no va en ningún grupo. Si se agregara a `mayores`, una lista como [5, 5] produciría otra vez [5, 5], la llamada recursiva sería igual de grande y el algoritmo no terminaría nunca.

## Las piezas también se demuestran

La demostración de Quicksort usó que la separación en menores y mayores es correcta, y la de MergeSort usaría que `merge` mezcla bien. Cuando esas piezas son ciclos, se demuestran con un invariante. Para `merge`, por ejemplo: al comienzo de cada vuelta, `resultado` tiene los i + j elementos más pequeños de las dos listas, ordenados.

Así se combinan las dos herramientas del curso: inducción para la estructura recursiva e invariantes para los ciclos que hay dentro.

```pip
idea: "La demostración se lee igual que el código: el caso base es el `if` del comienzo, y la hipótesis son las llamadas recursivas."
```

```quiz
question: En la demostración de Quicksort, ¿por qué se puede aplicar la hipótesis inductiva a menores y mayores?
options:
  - Porque están ordenadas
  - Porque cada una tiene menos de n elementos, ya que el pivote no está en ninguna
  - Porque son la mitad de la lista
answer: 1
explain: La hipótesis solo habla de listas de menos de n elementos. No hace falta que sean mitades; basta que sean estrictamente más pequeñas, y eso lo garantiza dejar fuera el pivote.
```
