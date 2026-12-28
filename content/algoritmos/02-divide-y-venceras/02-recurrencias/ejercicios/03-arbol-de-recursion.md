---
title: Nivel por nivel
difficulty: media
minutes: 18
tags:
  - árbol de recursión
  - recurrencias
summary: Arma el árbol de recursión de una recurrencia, nivel por nivel, y decide qué parte del árbol domina.
hints:
  - En el nivel i hay aⁱ llamadas, cada una de tamaño n / bⁱ, y cada una cuesta (n / bⁱ)ᵈ. Los niveles siguen mientras el tamaño sea mayor que 1.
  - text: 'Cuando el tamaño llega a 1 están las hojas: cada una cuesta T(1) = 1, así que el nivel de las hojas cuesta tantas unidades como hojas haya.'
    after: 2
  - text: 'Para decidir qué domina, compara a con bᵈ: si a es menor, el costo baja de nivel en nivel; si son iguales, todos cuestan lo mismo; si a es mayor, sube hasta las hojas.'
    after: 3
tests:
  - in: 2 2 1 16
    out: |
      Nivel 0: llamadas 1, tamaño 16, costo 16
      Nivel 1: llamadas 2, tamaño 8, costo 16
      Nivel 2: llamadas 4, tamaño 4, costo 16
      Nivel 3: llamadas 8, tamaño 2, costo 16
      Hojas: 16, costo 16
      Total: 80
      Todos los niveles pesan igual
  - in: 3 4 2 64
    out: |
      Nivel 0: llamadas 1, tamaño 64, costo 4096
      Nivel 1: llamadas 3, tamaño 16, costo 768
      Nivel 2: llamadas 9, tamaño 4, costo 144
      Hojas: 27, costo 27
      Total: 5035
      Domina la raíz
  - in: 8 2 1 8
    hidden: true
    out: |
      Nivel 0: llamadas 1, tamaño 8, costo 8
      Nivel 1: llamadas 8, tamaño 4, costo 32
      Nivel 2: llamadas 64, tamaño 2, costo 128
      Hojas: 512, costo 512
      Total: 680
      Dominan las hojas
  - in: 1 3 0 81
    hidden: true
    out: |
      Nivel 0: llamadas 1, tamaño 81, costo 1
      Nivel 1: llamadas 1, tamaño 27, costo 1
      Nivel 2: llamadas 1, tamaño 9, costo 1
      Nivel 3: llamadas 1, tamaño 3, costo 1
      Hojas: 1, costo 1
      Total: 5
      Todos los niveles pesan igual
  - in: 5 2 3 1
    hidden: true
    out: |
      Hojas: 1, costo 1
      Total: 1
      Domina la raíz
---

Para T(n) = a · T(n/b) + nᵈ con T(1) = 1, donde `n` es una potencia de `b`, arma el árbol de recursión. Lee `a`, `b`, `d` y `n`. Para cada nivel con tamaño mayor que 1, muestra cuántas llamadas tiene, el tamaño de cada una y el costo del nivel. Después muestra las hojas, el costo total y qué parte del árbol domina:

- `Domina la raíz`, si a < bᵈ;
- `Todos los niveles pesan igual`, si a = bᵈ;
- `Dominan las hojas`, si a > bᵈ.

Con la entrada `2 2 1 16`, que es MergeSort con 16 datos:

```output
Nivel 0: llamadas 1, tamaño 16, costo 16
Nivel 1: llamadas 2, tamaño 8, costo 16
Nivel 2: llamadas 4, tamaño 4, costo 16
Nivel 3: llamadas 8, tamaño 2, costo 16
Hojas: 16, costo 16
Total: 80
Todos los niveles pesan igual
```

Con `3 4 2 64`:

```output
Nivel 0: llamadas 1, tamaño 64, costo 4096
Nivel 1: llamadas 3, tamaño 16, costo 768
Nivel 2: llamadas 9, tamaño 4, costo 144
Hojas: 27, costo 27
Total: 5035
Domina la raíz
```

<!-- plantilla -->
```python
a, b, d, n = map(int, input().split())
```

<!-- solucion -->
```python
a, b, d, n = map(int, input().split())

total = 0
nivel = 0
llamadas = 1
tamano = n
while tamano > 1:
    costo = llamadas * tamano ** d
    print(f"Nivel {nivel}: llamadas {llamadas}, tamaño {tamano}, costo {costo}")
    total += costo
    nivel += 1
    llamadas *= a
    tamano //= b
print(f"Hojas: {llamadas}, costo {llamadas}")
total += llamadas
print("Total:", total)

if a < b ** d:
    print("Domina la raíz")
elif a == b ** d:
    print("Todos los niveles pesan igual")
else:
    print("Dominan las hojas")
```

<!-- explicacion -->
El costo del nivel i es aⁱ · (n/bⁱ)ᵈ = nᵈ · (a/bᵈ)ⁱ: cada nivel multiplica el anterior por a/bᵈ. Si esa razón es menor que 1, los costos bajan y el total es una constante por el costo de la raíz; si es 1, todos los niveles cuestan nᵈ y el total es nᵈ por la altura; si es mayor que 1, los costos suben y las hojas, que son n^(log_b a), se llevan la mayor parte.

Eso es exactamente el teorema maestro. Con 3T(n/4) + n² la raíz cuesta 4096 y el total es 5035: todo el resto del árbol suma menos de un cuarto de la raíz.

<!-- pasos -->
1. Parte en el nivel 0, con una llamada de tamaño n.
2. El costo del nivel es la cantidad de llamadas por el tamaño elevado a d.
3. Para pasar al siguiente, multiplica las llamadas por a y divide el tamaño por b.
4. Repite mientras el tamaño sea mayor que 1. Lo que queda son las hojas, que cuestan 1 cada una.
5. Suma todo, y compara a con b elevado a d.

<!-- ojo -->
Las hojas también suman al total.

<!-- pregunta -->
```quiz
question: Con a = 3, b = 2, d = 1 y n = 8, ¿cuánto cuesta el nivel 1?
options:
  - "4"
  - "8"
  - "12"
answer: 2
explain: Son 3 llamadas de tamaño 4.
```
