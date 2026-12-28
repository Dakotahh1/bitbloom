---
title: Tabla de posiciones
difficulty: dificil
minutes: 20
tags:
  - arreglos de structs
  - ordenamiento
summary: Calcula los puntos de cada equipo de un campeonato y ordénalos en una tabla de posiciones.
hints:
  - Cada equipo suma 3 puntos por partido ganado y 1 por empatado. Calcula los puntos al leer cada equipo y guárdalos en un campo del struct.
  - text: Ordena con burbuja o selección comparando primero los puntos. Si hay empate en puntos, compara la diferencia de goles.
    after: 2
  - text: Al intercambiar, mueve el struct completo con una variable auxiliar del mismo tipo.
    after: 3
tests:
  - in: |-
      4
      Halcones 5 2 1 18 9
      Tiburones 4 4 0 15 8
      Leones 5 2 1 14 10
      Zorros 1 1 6 6 20
    out: |
      1. Halcones 17 pts (+9)
      2. Leones 17 pts (+4)
      3. Tiburones 16 pts (+7)
      4. Zorros 4 pts (-14)
  - in: |-
      2
      Norte 0 0 0 0 0
      Sur 1 0 0 2 1
    out: |
      1. Sur 3 pts (+1)
      2. Norte 0 pts (+0)
  - in: |-
      5
      Rojo 3 0 2 9 7
      Azul 2 3 0 8 5
      Verde 3 0 2 7 7
      Negro 0 1 4 2 11
      Blanco 2 3 0 10 6
    hidden: true
    out: |
      1. Blanco 9 pts (+4)
      2. Azul 9 pts (+3)
      3. Rojo 9 pts (+2)
      4. Verde 9 pts (+0)
      5. Negro 1 pts (-9)
---

En un campeonato, cada equipo gana 3 puntos por partido ganado, 1 por empate y 0 por derrota. La tabla de posiciones se ordena por puntos de mayor a menor; si dos equipos tienen los mismos puntos, va primero el de mejor diferencia de goles (goles a favor menos goles en contra). No habrá empates en ambos criterios.

Lee la cantidad de equipos `n` (máximo 20) y luego, para cada equipo, su nombre (una palabra), partidos ganados, empatados y perdidos, goles a favor y goles en contra. Muestra la tabla ordenada.

Con la entrada:

```
4
Halcones 5 2 1 18 9
Tiburones 4 4 0 15 8
Leones 5 2 1 14 10
Zorros 1 1 6 6 20
```

La salida es:

```output
1. Halcones 17 pts (+9)
2. Leones 17 pts (+4)
3. Tiburones 16 pts (+7)
4. Zorros 4 pts (-14)
```

Halcones y Leones empatan en puntos, pero Halcones tiene mejor diferencia de goles. La diferencia se muestra siempre con su signo.

<!-- plantilla -->
```c
#include <stdio.h>

typedef struct {
    char nombre[21];
    int puntos;
    int diferencia;
} Equipo;

int main(void) {
    Equipo tabla[20];
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

typedef struct {
    char nombre[21];
    int puntos;
    int diferencia;
} Equipo;

int vaAntes(Equipo a, Equipo b) {
    if (a.puntos != b.puntos) {
        return a.puntos > b.puntos;
    }
    return a.diferencia > b.diferencia;
}

int main(void) {
    Equipo tabla[20];
    int n, g, e, p, gf, gc;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%20s %d %d %d %d %d", tabla[i].nombre, &g, &e, &p, &gf, &gc);
        tabla[i].puntos = 3 * g + e;
        tabla[i].diferencia = gf - gc;
    }

    for (int pasada = 0; pasada < n - 1; pasada++) {
        for (int i = 0; i < n - 1 - pasada; i++) {
            if (vaAntes(tabla[i + 1], tabla[i])) {
                Equipo aux = tabla[i];
                tabla[i] = tabla[i + 1];
                tabla[i + 1] = aux;
            }
        }
    }

    for (int i = 0; i < n; i++) {
        printf("%d. %s %d pts (%+d)\n", i + 1, tabla[i].nombre, tabla[i].puntos, tabla[i].diferencia);
    }
    return 0;
}
```

<!-- explicacion -->
La función `vaAntes` concentra el criterio de orden: primero los puntos y, solo si empatan, la diferencia de goles. Así el algoritmo de burbuja queda igual que siempre, cambiando únicamente la comparación. El formato `%+d` muestra el signo también en los números positivos, como en las tablas deportivas.

<!-- pasos -->
1. Al leer cada equipo, calcula sus puntos y su diferencia, y guarda solo eso y el nombre.
2. Escribe una función que diga si un equipo va antes que otro: primero por puntos y, si empatan, por diferencia.
3. Ordena el arreglo con esa función, intercambiando los equipos completos.
4. Muestra la tabla con el número de cada lugar y la diferencia con su signo.

<!-- ojo -->
La diferencia se muestra siempre con su signo, también cuando no es negativa.
