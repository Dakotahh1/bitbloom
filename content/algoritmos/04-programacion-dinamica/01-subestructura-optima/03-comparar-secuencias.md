---
title: Comparar secuencias
minutes: 16
---

Dos problemas sobre textos aparecen en todas partes: en los programas que muestran las diferencias entre dos versiones de un archivo, en los correctores ortográficos y en la comparación de secuencias de ADN. Los dos se resuelven con recurrencias sobre **prefijos**: los primeros i caracteres de una palabra y los primeros j de la otra.

## La subsecuencia común más larga

Una **subsecuencia** se obtiene borrando algunos caracteres sin cambiar el orden de los demás: «ARO» es subsecuencia de «ALGORITMO», aunque sus letras no estén juntas. La **subsecuencia común más larga** de dos palabras, o LCS por *longest common subsequence*, es la más larga que es subsecuencia de ambas.

Sea L(i, j) el largo de la LCS entre los primeros i caracteres de x y los primeros j de y. La decisión mira los últimos caracteres de esos prefijos:

- si son iguales, se pueden emparejar entre sí, y L(i, j) = L(i − 1, j − 1) + 1;
- si son distintos, no pueden ser los dos el final de la subsecuencia común, así que al menos uno sobra: L(i, j) = máx { L(i − 1, j), L(i, j − 1) };
- si un prefijo está vacío, L vale 0.

```python run
def lcs(x, y, i, j):
    """Largo de la subsecuencia común más larga entre x[:i] e y[:j]."""
    if i == 0 or j == 0:
        return 0
    if x[i - 1] == y[j - 1]:
        return lcs(x, y, i - 1, j - 1) + 1
    return max(lcs(x, y, i - 1, j), lcs(x, y, i, j - 1))

for x, y in [("ALGORITMO", "LOGARITMO"), ("PERRO", "GATO"), ("CASA", "COSA")]:
    print(x, y, lcs(x, y, len(x), len(y)))
```

```output
ALGORITMO LOGARITMO 7
PERRO GATO 1
CASA COSA 3
```

Emparejar dos caracteres iguales al final nunca empeora la solución: si la LCS óptima no los empareja, se puede cambiar su último emparejamiento por este sin perder largo. Ese es otro argumento de cortar y pegar.

```pip
idea: Una subsecuencia se puede saltar letras, pero no cambiarlas de orden.
question: ¿Cuál es una subsecuencia de «PLANETA»?
options:
  - TAPA
  - LATA
  - NALA
answer: 1
explain: La L, la A, la T y la última A aparecen en ese orden.
```

## La distancia de edición

¿Cuántas operaciones hacen falta, como mínimo, para convertir una palabra en otra? Las operaciones son insertar un carácter, borrar uno o cambiar uno por otro, y cada una cuesta 1. Ese mínimo es la **distancia de edición**, o distancia de Levenshtein.

Sea D(i, j) la distancia entre los primeros i caracteres de x y los primeros j de y:

- si un prefijo está vacío, hay que insertar o borrar todo el otro: D(0, j) = j y D(i, 0) = i;
- si los últimos caracteres son iguales, no cuestan nada: D(i, j) = D(i − 1, j − 1);
- si son distintos, la última operación es una de tres, y D(i, j) = 1 + mín { D(i − 1, j), D(i, j − 1), D(i − 1, j − 1) }: borrar el último de x, insertar al final el último de y, o cambiar uno por otro.

```python run
def edicion(x, y, i, j):
    """Mínimo de operaciones para convertir x[:i] en y[:j]."""
    if i == 0:
        return j
    if j == 0:
        return i
    if x[i - 1] == y[j - 1]:
        return edicion(x, y, i - 1, j - 1)
    return 1 + min(edicion(x, y, i - 1, j),        # borrar
                   edicion(x, y, i, j - 1),        # insertar
                   edicion(x, y, i - 1, j - 1))    # cambiar

for x, y in [("casa", "calle"), ("gato", "pato"), ("lunes", "martes")]:
    print(x, y, edicion(x, y, len(x), len(y)))
```

```output
casa calle 3
gato pato 1
lunes martes 4
```

De «casa» a «calle» hay tres operaciones: cambiar la s por l, cambiar la a por l e insertar una e al final.

```pip
idea: Mira siempre el final de los dos prefijos. Si coincide, no cuesta nada. Si no, pagas una operación y sigues con algo más corto.
```

## El mismo patrón

Las dos recurrencias tienen la misma forma: el estado es un par de prefijos (i, j), cada paso achica al menos uno de los dos y los casos base son los prefijos vacíos. Escritas así, como recursión directa, son exponenciales; pero solo hay (|x| + 1) · (|y| + 1) estados distintos, y el próximo tema aprovecha eso para resolverlas en tiempo O(|x| · |y|).

```quiz
question: Si los últimos caracteres de x e y son distintos, ¿por qué la LCS solo mira L(i − 1, j) y L(i, j − 1)?
options:
  - Porque los caracteres distintos nunca están en ninguna subsecuencia común
  - Porque esos dos caracteres no pueden ser a la vez el final de la subsecuencia común, así que al menos uno de ellos sobra y se puede quitar sin perder nada
  - Porque es más rápido que mirar L(i − 1, j − 1)
answer: 1
explain: El final de una subsecuencia común empareja un carácter de x con uno igual de y. Como los últimos caracteres son distintos, al menos uno de ellos no participa al final, y la LCS es la misma si se borra ese carácter.
```
