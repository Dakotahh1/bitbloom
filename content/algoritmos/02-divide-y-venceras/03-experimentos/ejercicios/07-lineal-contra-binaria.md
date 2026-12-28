---
title: ¿Cuándo gana la búsqueda lineal?
difficulty: media
minutes: 18
tags:
  - experimentos
  - búsqueda
summary: Cuenta los elementos que revisan la búsqueda lineal y la binaria según dónde está el valor buscado.
hints:
  - Arma la lista 2, 4, …, 2n y las cuatro listas de valores buscados tal como dice el enunciado.
  - text: 'La búsqueda lineal en una lista ordenada puede detenerse apenas encuentra un elemento mayor o igual que x: ahí ya sabe si x está o no.'
    after: 2
  - text: Para la binaria, cuenta una revisión por cada vuelta del ciclo de la versión con intervalo cerrado.
    after: 3
tests:
  - in: 1000 10
    out: |
      inicio: lineal 5.50, binaria 9.20
      medio: lineal 500.50, binaria 8.40
      final: lineal 995.50, binaria 9.20
      ausente: lineal 451.00, binaria 9.80
  - in: 16 4
    out: |
      inicio: lineal 2.50, binaria 3.25
      medio: lineal 8.50, binaria 3.00
      final: lineal 14.50, binaria 4.00
      ausente: lineal 7.00, binaria 4.00
  - in: 100000 50
    hidden: true
    out: |
      inicio: lineal 25.50, binaria 15.72
      medio: lineal 50000.50, binaria 15.52
      final: lineal 99975.50, binaria 15.74
      ausente: lineal 49001.00, binaria 16.58
  - in: 1 1
    hidden: true
    out: |
      inicio: lineal 1.00, binaria 1.00
      medio: lineal 1.00, binaria 1.00
      final: lineal 1.00, binaria 1.00
      ausente: lineal 1.00, binaria 1.00
---

La lista es 2, 4, 6, …, 2n. Se buscan cuatro grupos de `k` valores:

- `inicio`: los primeros `k` elementos de la lista;
- `medio`: `k` elementos seguidos desde la posición `n // 2 - k // 2` (contando desde 0);
- `final`: los últimos `k` elementos;
- `ausente`: los valores 2 · (i · n // k) + 1 para i entre 0 y k − 1, que son impares y no están.

Para cada grupo, muestra el promedio de elementos revisados por búsqueda, con dos decimales, para:

- la **búsqueda lineal**, que revisa desde el principio y se detiene en el primer elemento mayor o igual que el buscado (o al final de la lista);
- la **búsqueda binaria** con intervalo cerrado, que revisa un elemento por vuelta.

Lee `n` y `k`. Con la entrada `1000 10`:

```output
inicio: lineal 5.50, binaria 9.20
medio: lineal 500.50, binaria 8.40
final: lineal 995.50, binaria 9.20
ausente: lineal 451.00, binaria 9.80
```

<!-- plantilla -->
```python
n, k = map(int, input().split())
lista = [2 * (i + 1) for i in range(n)]
```

<!-- solucion -->
```python
def lineal(a, x):
    revisados = 0
    for valor in a:
        revisados += 1
        if valor >= x:
            break
    return revisados


def binaria(a, x):
    lo, hi, revisados = 0, len(a) - 1, 0
    while lo <= hi:
        revisados += 1
        medio = (lo + hi) // 2
        if a[medio] == x:
            break
        if a[medio] < x:
            lo = medio + 1
        else:
            hi = medio - 1
    return revisados


n, k = map(int, input().split())
lista = [2 * (i + 1) for i in range(n)]

grupos = {
    "inicio": lista[:k],
    "medio": lista[n // 2 - k // 2:n // 2 - k // 2 + k],
    "final": lista[n - k:],
    "ausente": [2 * (i * n // k) + 1 for i in range(k)],
}
for nombre, buscados in grupos.items():
    lin = sum(lineal(lista, x) for x in buscados) / k
    bin_ = sum(binaria(lista, x) for x in buscados) / k
    print(f"{nombre}: lineal {lin:.2f}, binaria {bin_:.2f}")
```

<!-- explicacion -->
La búsqueda binaria revisa siempre unos log₂ n elementos, esté donde esté el valor. La lineal depende por completo de la posición: al principio gana con holgura, y al final o con valores ausentes repartidos revisa del orden de n.

Por eso la posición del valor buscado es un caso de borde obligatorio en cualquier experimento de búsqueda. Si en la práctica casi siempre se buscan los primeros elementos, como en una lista de recientes, la búsqueda lineal puede ser la mejor opción aunque su peor caso sea peor.

<!-- pasos -->
1. Arma la lista y los cuatro grupos de valores, con las fórmulas del enunciado.
2. Haz que la búsqueda lineal y la binaria devuelvan cuántos elementos revisaron.
3. Para cada grupo, suma lo revisado en todas las búsquedas y divide por k.
4. Muestra los dos promedios con dos decimales.

<!-- ojo -->
La búsqueda lineal aprovecha el orden: si el valor no está, no siempre llega al final.

<!-- pregunta -->
```quiz
question: La lista es 2 4 6 8 10 y se busca el 5. ¿Cuántos elementos revisa la búsqueda lineal?
options:
  - "2"
  - "3"
  - "5"
answer: 1
explain: Se detiene en el 6, el primero que es mayor o igual que 5.
```
