---
title: Otros árboles balanceados
minutes: 12
---

El AVL no es la única forma de mantener un árbol balanceado. Esta lección es de lectura: muestra tres familias que vas a encontrar en bibliotecas, bases de datos y sistemas de archivos, sin entrar en su implementación.

## Árboles rojo-negro

Cada nodo tiene un color, rojo o negro, y el árbol cumple tres reglas:

1. La raíz es negra.
2. Un nodo rojo no tiene hijos rojos.
3. Todos los caminos desde un nodo hasta un `NULL` pasan por la misma cantidad de nodos negros.

```text
            13 (N)
          /        \
      8 (R)        17 (R)
     /     \       /     \
  1 (N)   11 (N) 15 (N)  25 (N)
```

Las reglas 2 y 3 juntas impiden que un camino sea más del doble de largo que otro, así que la altura es a lo más 2 log₂(n + 1). Es un balance menos estricto que el del AVL, y a cambio se arregla con menos trabajo: al insertar basta recolorear algunos nodos y hacer a lo más dos rotaciones.

Por eso muchas bibliotecas estándar implementan sus mapas ordenados con árboles rojo-negro. Por ejemplo, `TreeMap` de Java. Un AVL busca un poco más rápido, porque es más bajo, y un rojo-negro inserta y elimina un poco más rápido.

```pip
idea: No hay un árbol mejor que todos. Mientras más estricto es el balance, más rápido se busca y más trabajo cuesta modificar.
```

```quiz
question: ¿Qué asegura que un árbol rojo-negro tenga altura O(log n)?
options:
  - Que la raíz sea negra.
  - Que todos los nodos tengan el mismo color.
  - Que ningún rojo tenga hijos rojos y todos los caminos tengan los mismos negros, así que ningún camino es más del doble de largo que otro.
  - Que se rote en cada inserción.
answer: 2
explain: El camino más corto posible tiene solo nodos negros, y el más largo alterna negros y rojos. Como la cantidad de negros es la misma, el largo no puede pasar del doble.
```

## Árboles splay

Un árbol splay no guarda alturas ni colores. Cada vez que se accede a un nodo, lo sube hasta la raíz con una serie de rotaciones. Así, las claves que se usan seguido quedan cerca de la raíz y las siguientes búsquedas de ellas son muy rápidas.

Una operación suelta puede costar O(n), porque el árbol puede quedar desbalanceado. Pero cualquier secuencia de m operaciones cuesta en total O(m log n): el costo **amortizado** de cada una es O(log n), la misma idea del arreglo que duplica su capacidad. Sirven bien cuando unas pocas claves concentran la mayoría de los accesos, como en un caché.

```quiz
question: ¿Qué hace un árbol splay cada vez que accede a una clave?
options:
  - La mueve a una hoja.
  - La sube hasta la raíz con rotaciones.
  - Recolorea el camino.
  - Reconstruye el árbol completo.
answer: 1
explain: Subir la clave a la raíz hace que los accesos repetidos sean baratos, y las rotaciones del camino van acortando el árbol con el uso.
```

## Árboles B y B+

Un árbol B tiene nodos con **muchas claves** ordenadas, a veces cientos, y un hijo entre cada par de claves. Todas las hojas están a la misma profundidad.

```text
                    [ 20 | 40 ]
               /         |         \
   [ 5 | 10 | 15 ]  [ 25 | 30 ]  [ 45 | 50 | 60 ]
```

Están pensados para datos guardados en disco, donde leer un bloque cuesta muchísimo más que comparar claves en memoria. Como cada nodo ocupa un bloque y tiene muchos hijos, el árbol es muy bajo: con mil millones de claves y 500 claves por nodo, basta con unos 4 niveles, o sea, unas 4 lecturas de disco por búsqueda.

En un **árbol B+**, los datos están solo en las hojas, los nodos internos solo guían la búsqueda, y las hojas están enlazadas en una lista. Así, recorrer un rango es llegar a la primera hoja y avanzar por la lista. Los índices de casi todas las bases de datos y muchos sistemas de archivos son árboles B+.

```pip
idea: Antes de elegir una estructura, pregúntate qué es lo caro. En memoria son los pasos, y en disco, las lecturas.
```

```quiz
question: ¿Por qué las bases de datos usan árboles B+ en vez de árboles binarios?
options:
  - Porque los árboles binarios no pueden guardar números.
  - Porque cada nodo con muchas claves cabe en un bloque de disco, y el árbol queda tan bajo que una búsqueda lee muy pocos bloques.
  - Porque los árboles B+ no necesitan comparar claves.
  - Porque los árboles binarios no se pueden balancear.
answer: 1
explain: En disco lo caro es leer bloques, no comparar. Un árbol binario balanceado de mil millones de claves tiene unos 30 niveles, y uno B+ con nodos grandes, unos 4.
```

## Resumen

| Árbol       | Garantía                         | Idea                                              |
| ----------- | -------------------------------- | ------------------------------------------------- |
| AVL         | Altura de 1,44 log₂ n a lo más   | Balance estricto con alturas y rotaciones.        |
| Rojo-negro  | Altura de 2 log₂(n + 1) a lo más | Colores y pocas rotaciones al modificar.          |
| Splay       | O(log n) amortizado              | Sube a la raíz lo que se usa.                     |
| B y B+      | Muy pocos niveles                | Nodos con muchas claves, pensados para disco.     |
