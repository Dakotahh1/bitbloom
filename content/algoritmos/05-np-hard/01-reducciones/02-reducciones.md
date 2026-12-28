---
title: Reducciones
minutes: 15
---

Una **reducción** de un problema A a un problema B es una forma de resolver A usando un algoritmo para B como subrutina. Tiene tres partes:

1. **Preproceso:** transformar la entrada de A en una instancia de B.
2. **Subrutina:** resolver esa instancia con el algoritmo para B.
3. **Postproceso:** traducir la respuesta de B en la respuesta de A.

Si el preproceso y el postproceso cuestan tiempo polinomial, se escribe A ≤ B y se lee «A no es más difícil que B»: cualquier algoritmo rápido para B da uno rápido para A.

## Reducir para resolver

Muchas veces, una reducción es simplemente la forma más cómoda de resolver un problema con algo que ya existe.

```python run
def mediana(datos):
    orden = sorted(datos)                  # subrutina: ordenar
    return orden[(len(orden) - 1) // 2]    # postproceso: tomar el del medio

def hay_repetidos(datos):
    return len(set(datos)) < len(datos)    # subrutina: armar un conjunto

print(mediana([7, 2, 9, 4, 5]), hay_repetidos([3, 1, 4, 1, 5]), hay_repetidos([2, 7, 1, 8]))
```

```output
5 True False
```

La mediana se reduce a ordenar, y los repetidos, a armar un conjunto. Un ejemplo menos obvio: la **suma de subconjuntos**, que pregunta si algunos de los números suman exactamente T, se reduce a la mochila. Basta usar cada número como peso y como valor a la vez, con capacidad T: el mejor valor que cabe es T si y solo si algún subconjunto suma T.

```pip
idea: Antes de inventar un algoritmo, pregúntate a qué se parece tu problema. Muchas veces basta con cambiar los datos y usar uno que ya existe.
question: Quieres saber si dos palabras tienen las mismas letras. ¿A qué lo puedes reducir?
options:
  - A ordenar las letras de cada una y comparar
  - A buscar un camino más corto
  - A calcular la mediana de las letras
answer: 0
explain: Si al ordenarlas quedan iguales, tienen las mismas letras.
```

```python run
def mochila(pesos, valores, W):
    mejor = [0] * (W + 1)
    for p, v in zip(pesos, valores):
        for c in range(W, p - 1, -1):
            mejor[c] = max(mejor[c], v + mejor[c - p])
    return mejor[W]

def suma_de_subconjuntos(numeros, T):
    return mochila(numeros, numeros, T) == T    # preproceso y postproceso

print(suma_de_subconjuntos([41, 34, 21, 20, 8, 7, 7, 4, 3, 3], 50))
print(suma_de_subconjuntos([6, 10, 14], 25))
```

```output
True
False
```

## Reducir para demostrar dificultad

La misma idea, mirada al revés, sirve para mostrar que un problema es difícil. Si se sabe que A es difícil y se encuentra una reducción A ≤ B, entonces B también lo es: si B se pudiera resolver rápido, A también, a través de la reducción.

> [!WARNING]
> La dirección importa. Para mostrar que un problema nuevo B es difícil, hay que reducir **un problema difícil conocido a B**, no B a un problema difícil. Reducir B a algo difícil solo dice que B no es más difícil que eso, lo que no informa nada: también se puede reducir ordenar a la mochila.

Así se construyó el mapa de los problemas NP-completos: a partir de uno solo, la satisfacibilidad de fórmulas lógicas, se fueron encadenando reducciones hacia miles de problemas de grafos, horarios, empaquetamiento y planificación.

## Reducciones de búsqueda

Una reducción también puede llamar a la subrutina varias veces. Si se tiene un algoritmo que solo dice **si** existe un subconjunto que suma T, se puede encontrar uno: se recorren los números y se intenta quitar cada uno; si sin él la respuesta sigue siendo sí, se quita para siempre. Al final quedan exactamente los números de un subconjunto que suma T. Son n + 1 llamadas a la subrutina: decidir y encontrar son igual de difíciles, salvo por un factor polinomial.

```pip
idea: "Mira la subrutina como una caja negra: no importa cómo funciona por dentro, solo qué recibe y qué responde."
```

```quiz
question: Sabes que el problema A es NP-hard y quieres demostrar que tu problema B también lo es. ¿Qué reducción necesitas?
options:
  - Una reducción de B a A
  - Una reducción de A a B, porque así un algoritmo rápido para B resolvería rápido A
  - Cualquiera de las dos sirve
answer: 1
explain: Si A ≤ B, cualquier algoritmo rápido para B se convierte en uno rápido para A, lo que se cree imposible. Una reducción de B a A solo muestra que B no es más difícil que A.
```
