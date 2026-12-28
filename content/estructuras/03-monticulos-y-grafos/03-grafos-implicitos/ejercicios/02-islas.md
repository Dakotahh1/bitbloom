---
title: Islas
difficulty: facil
minutes: 15
tags:
  - grafos implícitos
  - DFS
  - grillas
summary: Cuenta las islas de un mapa con DFS y encuentra la más grande.
hints:
  - Recorre el mapa. Cada vez que encuentres tierra, empieza una isla nueva y recórrela completa.
  - text: Para marcar las casillas visitadas, conviértelas en agua. Así, hundir(f, c) retorna 0 si la casilla no es tierra, y si lo es, la hunde y suma 1 más lo que hunden sus cuatro vecinas.
    after: 2
tests:
  - in: |-
      5 8
      ##..#...
      #...##..
      ..#..#.#
      .###...#
      .....###
    out: |
      Islas: 4
      Tamano de la mas grande: 5
  - in: |-
      2 3
      ...
      ...
    out: |
      Islas: 0
  - in: |-
      12 18
      ##...##.##..#.#.##
      .#########.####..#
      ..#.##....##.##.#.
      .##.###.#..####.#.
      ####...#####.##...
      ##....#.#.##..##..
      #..#####.#..##..#.
      ##.#.#..#..###...#
      ..##..####.#.....#
      ######.#.#..##.###
      ##.#.#....#...##..
      ####.##.####.#.###
    hidden: true
    out: |
      Islas: 13
      Tamano de la mas grande: 32
  - in: |-
      40 40
      #...###.#...#..#...##.#.#.###.####.##...
      ..#..#.##..#.#..#####..#.##....#..###.##
      #..#.#.#...##..#....#.####...##...#.####
      #.##...##.#.##.##......#..#.#....####.##
      .####....#.#..###...#..#...#.......#.##.
      #.#######....#...#..#.#.###.##.##.......
      #.###..#..#.##.....#..###.....#.#.......
      #..##.####.##.#.#..#...#..#..##.#.####..
      ...#........##.#.#..#..#..##.#.#.##..#..
      ###...##...##..##.###.#..###...####.#...
      ...#..#..####......###.##.##..##..#.#.#.
      #.#..#..#.##...#.###...###..#.....##.#..
      ####.#####..#..########.#.#...##.###..#.
      #..#..#...#.#.###.##.#..#....#....###...
      ..##....##...#.##..##.#......####.#..#.#
      .#..##...#####.#.#....##.#...##..#..#.#.
      ...#....#...#.###.##...##..#..####..#.#.
      ..#.#...##.##....##..#...#....#...##.###
      ...#.#.#..#.###..#...###...#..########.#
      #..##..#.#...#.####.#.....#.....#..#.###
      .##..#..#...##...#..##....#......#.##...
      .....#####....#.#.#....##.###.#..##.###.
      ...#.###..#.#.#.#...#....##.######..##.#
      ....####.##.####.###.#...###.#.##..#.###
      .......#.........####..#.##..#....###...
      .##.#.###....#.##...#...#.##...#.##..#.#
      .##..#...#.##..#..##....##.#..#...####..
      ..#.......#.###.#..#.#...#.###.#....##.#
      ..##..#.##..#...#...#...#.......#...####
      ..###.##.#..#..##..#.....#.#..##..#.###.
      #.#.#.##..###...###..#...##.#####..#####
      .###.#.#..##.#.#.#.##.##..#....######..#
      #..#.##.##...###.#..####.#...#..#..#....
      ##..#...#.#.#..#.##..#...#.#..####.#.#.#
      #####.##...#..#.###..##..#.#.#....###...
      #..#...###...#....#.#.#........##......#
      ##..##....#..#...###.#..#####..#..##.#.#
      ###.#..##...####..###....#####...####.#.
      #...####.####.##...#...#..#..##.....#.#.
      ...##.#..#..#..###.#.#.#.#..#####.....##
    hidden: true
    out: |
      Islas: 154
      Tamano de la mas grande: 50
  - in: |-
      40 40
      #.##.#######.##.#####..#..#.##.####.#.##
      .##.#####...####.#####.#######.#####..##
      #########.####.#####.###.##..###..##.###
      ###.####.#.##..###.#######..#####.##.#.#
      #.######.##.#.############.####.#.######
      ##################..####..#..##.########
      #.############..#########.##..#..##.#.##
      .##...##.#.#####....#.#######.#########.
      #.#.#.######..#.####.#.#.#.#######..####
      #.##...##########.##..##..######.#.#####
      ##.#.##.##.###...##.#.########..#.##.###
      .#...#.#...#####..#####.#.#.####.##.##.#
      .######..#..####.###.##..######.#.######
      ####...######..##.####.#######.########.
      .#..####.###..#.#.#.######...#.##.#.###.
      ##########.##.#####..#....#####....#####
      ....#.###..###.#.##.#######.###.######..
      .####.#.##...#.####.###.#.##.#.#.#####..
      ##.####.#####...#.##..####..#.##.##..##.
      ##..##...###..###.#.#.##.##.#.####.###..
      .#.#..#.#.##.##...#.####.#.###.####.....
      #########..##.###..######.######.#..##..
      ##.#####.###.##.#.#..####.#####.##.##..#
      .....#####..####.##.#.##..##############
      ##.###.####.########..###.####..#.#.#.#.
      #.###.###.####.######.##.###.#########..
      ###.####.#####.###.#.########.#######.##
      .################.......####.....#######
      ####.########..#...##..##.##.#.########.
      .#...##.#.########.#.###.####.#.##.#..#.
      ##.#############.####.#######.#......##.
      .####.#..##.##.#....###.###############.
      .#..######.#.###.##...##.###.##########.
      .################..###.####.#######..##.
      .#..##..########....#######.####.#######
      .#.#..###.####..##.##.########.#####.###
      ####.###.##.###.###.####.##...####...###
      ################.#.#.#.#..##.#####..#.#.
      ..#####.##.###..##..#.##...####.....#..#
      #.######.###...################.###.#.##
    hidden: true
    out: |
      Islas: 15
      Tamano de la mas grande: 1103
---

Un mapa de `F` filas y `C` columnas, con hasta 40 de cada una, tiene tierra (`#`) y agua (`.`). Una **isla** es un grupo de casillas de tierra unidas por sus lados, no en diagonal. Muestra cuántas islas hay y, si hay alguna, el tamaño de la más grande.

Con la entrada:

```
5 8
##..#...
#...##..
..#..#.#
.###...#
.....###
```

La salida es:

```output
Islas: 4
Tamano de la mas grande: 5
```

<!-- plantilla -->
```c
#include <stdio.h>

char mapa[40][42];
int F, C;

/* Hunde la isla que contiene la casilla (f, c) y retorna cuántas casillas tenía. */
int hundir(int f, int c) {
    return 0;
}

int main(void) {
    scanf("%d %d", &F, &C);
    for (int f = 0; f < F; f++) {
        scanf("%41s", mapa[f]);
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

char mapa[40][42];
int F, C;

/* Hunde la isla que contiene la casilla (f, c) y retorna cuántas casillas tenía. */
int hundir(int f, int c) {
    if (f < 0 || f >= F || c < 0 || c >= C || mapa[f][c] != '#') {
        return 0;
    }
    mapa[f][c] = '.';
    return 1 + hundir(f - 1, c) + hundir(f + 1, c) + hundir(f, c - 1) + hundir(f, c + 1);
}

int main(void) {
    scanf("%d %d", &F, &C);
    for (int f = 0; f < F; f++) {
        scanf("%41s", mapa[f]);
    }
    int islas = 0;
    int masGrande = 0;
    for (int f = 0; f < F; f++) {
        for (int c = 0; c < C; c++) {
            if (mapa[f][c] == '#') {
                int tamano = hundir(f, c);
                islas++;
                if (tamano > masGrande) {
                    masGrande = tamano;
                }
            }
        }
    }
    printf("Islas: %d\n", islas);
    if (islas > 0) {
        printf("Tamano de la mas grande: %d\n", masGrande);
    }
    return 0;
}
```

<!-- explicacion -->
Contar islas es contar las componentes conexas de un grafo implícito cuyos nodos son las casillas de tierra. Hundir cada casilla al visitarla sirve como marca, y además evita contarla otra vez desde el ciclo de `main`.

Cada casilla se hunde una vez, así que el total cuesta O(F · C). La recursión baja a lo más tantos niveles como casillas tenga una isla, unos 1600 en un mapa de 40 por 40, lo que la pila soporta. Con mapas mucho más grandes convendría un BFS con cola.

<!-- pasos -->
1. Recorre el mapa casilla por casilla.
2. Al encontrar tierra, empieza una isla nueva y húndela completa.
3. Hundir una casilla es convertirla en agua, hacer lo mismo con las cuatro de sus lados y sumar cuántas eran.
4. Si la casilla se sale del mapa o es agua, no hay nada que hundir y son cero.
5. Compara cada tamaño con el de la isla más grande.

<!-- ojo -->
Si no hay islas, se muestra una sola línea.

<!-- pregunta -->
```quiz
question: Dos casillas de tierra se tocan solo en una esquina. ¿Cuántas islas son?
options:
  - "1"
  - "2"
answer: 1
explain: Una isla se une por los lados, no en diagonal.
```
