---
title: Lista de compras
difficulty: facil
minutes: 10
tags:
  - append
  - remove
summary: Procesa instrucciones para agregar y quitar productos de una lista de compras.
hints:
  - Lee líneas en un while hasta que llegue "fin". Separa la acción del producto con split().
  - text: Antes de quitar, revisa con in que el producto esté en la lista. Si no está, muestra el aviso.
    after: 2
tests:
  - in: |-
      agregar pan
      agregar leche
      agregar huevos
      quitar leche
      fin
    out: |
      ['pan', 'huevos']
      Productos: 2
  - in: |-
      quitar arroz
      agregar arroz
      fin
    out: |
      No está: arroz
      ['arroz']
      Productos: 1
  - in: fin
    hidden: true
    out: |
      []
      Productos: 0
  - in: |-
      agregar te
      agregar te
      quitar te
      agregar cafe
      quitar azucar
      fin
    hidden: true
    out: |
      No está: azucar
      ['te', 'cafe']
      Productos: 2
---

Lee instrucciones, una por línea, hasta que llegue la palabra `fin`. Cada instrucción es `agregar producto` o `quitar producto` (el producto es una sola palabra).

- `agregar` pone el producto al final de la lista.
- `quitar` elimina la primera aparición del producto. Si no está, muestra `No está: producto`.

Al final, muestra la lista y cuántos productos tiene.

Con la entrada:

```
agregar pan
agregar leche
agregar huevos
quitar leche
fin
```

La salida es:

```output
['pan', 'huevos']
Productos: 2
```

<!-- plantilla -->
```python
compras = []
linea = input()

```

<!-- solucion -->
```python
compras = []
linea = input()
while linea != "fin":
    partes = linea.split()
    accion = partes[0]
    producto = partes[1]
    if accion == "agregar":
        compras.append(producto)
    elif accion == "quitar":
        if producto in compras:
            compras.remove(producto)
        else:
            print(f"No está: {producto}")
    linea = input()

print(compras)
print(f"Productos: {len(compras)}")
```

<!-- explicacion -->
`split()` separa la línea por los espacios y entrega una lista, en este caso con la acción y el producto. Revisar con `in` antes de `remove` evita el `ValueError` cuando el producto no está.

<!-- pasos -->
1. Lee una línea y repite hasta que sea la palabra del final.
2. Separa la línea en la acción y el producto.
3. Si es agregar, ponlo al final de la lista.
4. Si es quitar, revisa antes si está. Si no está, muestra el aviso.
5. Al terminar, muestra la lista y cuántos quedaron.

<!-- ojo -->
Si un producto está repetido, se quita solo el primero.
