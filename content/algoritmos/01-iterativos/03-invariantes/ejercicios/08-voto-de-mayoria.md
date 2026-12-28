---
title: Mayoría absoluta
difficulty: media
minutes: 20
tags:
  - invariantes
  - un recorrido
summary: Encuentra al único posible ganador de una elección con un candidato y un contador, y verifica si tiene mayoría.
hints:
  - 'Primera pasada: si el contador está en 0, el voto actual pasa a ser el candidato con contador 1; si el voto es del candidato, suma 1; si no, resta 1.'
  - text: La primera pasada solo entrega un posible ganador. Haz una segunda pasada contando cuántos votos tiene de verdad y compáralo con n // 2.
    after: 2
tests:
  - in: 11 19 3 60
    out: |
      Votos emitidos: 8 3 6 3 3 4 3 4 3 1 3
      Candidato: 3
      Votos del candidato: 6
      Mayoría: sí
  - in: 20 2 7 10
    out: |
      Votos emitidos: 4 6 6 7 3 6 8 4 9 8 3 3 1 4 2 2 2 5 8 8
      Candidato: 2
      Votos del candidato: 3
      Mayoría: no
  - in: 200000 9 4 52
    hidden: true
    out: |
      Candidato: 4
      Votos del candidato: 114326
      Mayoría: sí
  - in: 200000 13 6 45
    hidden: true
    out: |
      Candidato: 6
      Votos del candidato: 102311
      Mayoría: sí
  - in: 1 3 2 0
    hidden: true
    out: |
      Votos emitidos: 2
      Candidato: 2
      Votos del candidato: 1
      Mayoría: sí
---

Un candidato gana con **mayoría absoluta** si tiene más de la mitad de los votos. Para encontrarlo sin contar los votos de todos, usa este recorrido con un candidato y un contador:

- Parte con el contador en 0.
- Para cada voto: si el contador está en 0, ese voto pasa a ser el candidato y el contador queda en 1. Si no, suma 1 si el voto es del candidato y resta 1 si no lo es.

El candidato que queda al final es el único que **puede** tener mayoría. Cuenta sus votos con una segunda pasada y muestra el candidato, sus votos y si tiene mayoría.

La entrada trae `n`, una semilla, un favorito y su fuerza, y la plantilla genera los votos. Con `11 19 3 60`:

```output
Votos emitidos: 8 3 6 3 3 4 3 4 3 1 3
Candidato: 3
Votos del candidato: 6
Mayoría: sí
```

Si nadie tiene mayoría, el candidato es simplemente el que dejó el recorrido, como en la entrada `20 2 7 10`:

```output
Votos emitidos: 4 6 6 7 3 6 8 4 9 8 3 3 1 4 2 2 2 5 8 8
Candidato: 2
Votos del candidato: 3
Mayoría: no
```

<!-- plantilla -->
```python
def votos(n, semilla, favorito, fuerza):
    """n votos entre los candidatos 1 a 9; el favorito recibe cerca de fuerza % de ellos."""
    x = semilla
    v = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        if (x >> 33) % 100 < fuerza:
            v.append(favorito)
        else:
            x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
            v.append(1 + (x >> 33) % 9)
    return v


n, semilla, favorito, fuerza = map(int, input().split())
v = votos(n, semilla, favorito, fuerza)
if n <= 20:
    print("Votos emitidos:", *v)
```

<!-- solucion -->
```python
def votos(n, semilla, favorito, fuerza):
    """n votos entre los candidatos 1 a 9; el favorito recibe cerca de fuerza % de ellos."""
    x = semilla
    v = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        if (x >> 33) % 100 < fuerza:
            v.append(favorito)
        else:
            x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
            v.append(1 + (x >> 33) % 9)
    return v


n, semilla, favorito, fuerza = map(int, input().split())
v = votos(n, semilla, favorito, fuerza)
if n <= 20:
    print("Votos emitidos:", *v)

candidato = None
contador = 0
for voto in v:
    if contador == 0:
        candidato = voto
        contador = 1
    elif voto == candidato:
        contador += 1
    else:
        contador -= 1

reales = 0
for voto in v:
    if voto == candidato:
        reales += 1

print("Candidato:", candidato)
print("Votos del candidato:", reales)
print("Mayoría:", "sí" if reales > n // 2 else "no")
```

<!-- explicacion -->
Piensa en cada resta como emparejar un voto del candidato con uno distinto y descartar ambos. El invariante es: **si alguien tiene mayoría en toda la lista, la sigue teniendo entre los votos no descartados**, y los no descartados son el contador copias del candidato. Descartar un par de votos distintos le quita a lo más un voto al ganador y uno a los demás, así que su mayoría sobrevive.

Al final, si alguien tenía mayoría, solo puede ser el candidato. Pero el recorrido no lo garantiza: si nadie tenía mayoría, el candidato es cualquiera, y por eso hace falta la segunda pasada. Todo en O(n) y con dos variables, sin un diccionario con los votos de cada uno.

<!-- pasos -->
1. Haz una primera pasada con un candidato y un contador, con las reglas del enunciado.
2. El que queda es el único que puede tener mayoría, pero todavía no es seguro que la tenga.
3. Haz una segunda pasada y cuenta sus votos.
4. Tiene mayoría si son más de la mitad del total.

<!-- ojo -->
Con justo la mitad de los votos no hay mayoría absoluta.

<!-- pregunta -->
```quiz
question: Los votos son 2 2 3 3 3. ¿Qué candidato deja el recorrido?
options:
  - "2"
  - "3"
answer: 1
explain: Con el cuarto voto el contador vuelve a 0, así que el quinto pasa a ser el candidato.
```
