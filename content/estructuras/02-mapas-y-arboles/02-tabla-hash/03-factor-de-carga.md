---
title: Factor de carga y crecimiento
minutes: 14
---

El **factor de carga** de una tabla es la fracción de casillas ocupadas: `tamano / capacidad`. Mientras más llena está, más largos son los caminos del sondeo lineal, porque las claves se amontonan en **racimos** de casillas ocupadas seguidas, y cada clave que cae en un racimo lo hace crecer.

## Cuánto cuesta una tabla llena

Este programa llena una tabla de 10007 casillas hasta distintos niveles y mide cuántas casillas revisa cada inserción en promedio:

```c run
#include <stdio.h>

#define CAPACIDAD 10007

unsigned int semilla = 7;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int tabla[CAPACIDAD];    /* -1 es una casilla vacía */

int main(void) {
    double cargas[] = {0.5, 0.7, 0.9, 0.99};
    for (int c = 0; c < 4; c++) {
        for (int i = 0; i < CAPACIDAD; i++) {
            tabla[i] = -1;
        }
        int n = (int) (cargas[c] * CAPACIDAD);
        long pasos = 0;
        for (int k = 0; k < n; k++) {
            int x = siguiente();
            int i = x % CAPACIDAD;
            pasos++;
            while (tabla[i] != -1) {
                i = (i + 1) % CAPACIDAD;
                pasos++;
            }
            tabla[i] = x;
        }
        printf("Ocupada al %2.0f %%: %5.1f pasos por insercion\n", cargas[c] * 100, (double) pasos / n);
    }
    return 0;
}
```

```output
Ocupada al 50 %:   1.5 pasos por insercion
Ocupada al 70 %:   2.1 pasos por insercion
Ocupada al 90 %:   5.2 pasos por insercion
Ocupada al 99 %:  31.4 pasos por insercion
```

Hasta el 70 % el costo casi no cambia; después se dispara. Por eso una tabla con sondeo lineal **crece** antes de llenarse: cuando el factor de carga pasa de 0,7, por ejemplo.

```pip
idea: "Una tabla hash cambia memoria por velocidad: las casillas vacías no sobran, son las que la hacen rápida."
question: Una tabla tiene 100 casillas y 30 pares. ¿Cuál es su factor de carga?
options:
  - "0,3"
  - "0,7"
  - "3,3"
answer: 0
explain: "Son los pares divididos por las casillas: 30 / 100."
```

## Crecer

Crecer es reservar un arreglo más grande, con una capacidad prima de más o menos el doble, y volver a insertar cada par en él. No se puede copiar cada casilla a la misma posición, porque la casilla de una clave es `hash % capacidad`, y la capacidad cambió.

```c
void crecer(Tabla *T) {
    Par **viejas = T->casillas;
    int capacidadVieja = T->capacidad;
    T->capacidad = siguientePrimo(2 * capacidadVieja);
    T->casillas = calloc(T->capacidad, sizeof(Par *));
    for (int i = 0; i < capacidadVieja; i++) {
        if (viejas[i] != NULL && viejas[i] != &BORRADO) {
            ubicar(T, viejas[i]);    /* sondeo lineal en la tabla nueva */
        }
    }
    free(viejas);
}
```

Los pares no se copian: se mueven sus punteros. Las marcas no pasan a la tabla nueva, así que crecer también limpia los borrados. Por lo mismo, las marcas cuentan para decidir cuándo crecer: alargan los caminos igual que las casillas ocupadas.

Crecer cuesta O(n), pero pasa pocas veces. Igual que con el arreglo que se duplica, si se reparte ese costo entre todas las inserciones, cada una cuesta O(1) en promedio.

```quiz
question: Al crecer, ¿por qué no se copia cada casilla vieja a la misma posición en el arreglo nuevo?
options:
  - Porque el arreglo nuevo tiene otro tipo.
  - Porque la casilla de cada clave depende de la capacidad, que cambió.
  - Porque las claves cambian al crecer.
  - Sí se puede, y es lo más rápido.
answer: 1
explain: La casilla es hash % capacidad. Con otra capacidad, la misma clave cae en otra casilla, y una búsqueda posterior la buscaría ahí. Por eso cada par se vuelve a insertar.
```

## Encadenamiento

Hay otra forma de manejar las colisiones: que cada casilla tenga una **lista enlazada** con todos los pares que caen en ella. Insertar es agregar al inicio de la lista de su casilla, y buscar es recorrer solo esa lista.

```text
casilla 3:  perro
casilla 7:  pez
casilla 11: puma -> gato
casilla 12: raton
```

Con encadenamiento, borrar es sacar un nodo de una lista, sin marcas, y el factor de carga puede pasar de 1. A cambio, cada par necesita un nodo aparte y las listas no aprovechan tan bien la memoria cercana como el sondeo lineal.

```pip
idea: Las dos formas resuelven el mismo problema. El sondeo busca otra casilla, y el encadenamiento deja que varias claves compartan la misma.
question: En una tabla con encadenamiento, 5 claves caen en la casilla 2. ¿Cuántas casillas ocupan?
options:
  - "1"
  - "5"
  - "6"
answer: 0
explain: Las cinco están en la lista de esa casilla.
```

## Resumen

| Operación  | Promedio | Peor caso |
| ---------- | -------- | --------- |
| Insertar   | O(1)     | O(n)      |
| Buscar     | O(1)     | O(n)      |
| Eliminar   | O(1)     | O(n)      |

El peor caso ocurre si muchas claves caen en la misma casilla, algo que una buena función hash con una capacidad prima hace muy improbable. Una tabla hash no mantiene ningún orden: para recorrer las claves ordenadas o pedir las que están entre dos valores, se necesita otra estructura, y eso es lo que viene en el tema de árboles.

`map_create` de la biblioteca es justamente esto: sondeo lineal, borrado con marca y una capacidad prima que crece cuando la ocupación pasa del 70 %.

```quiz
question: ¿Por qué las casillas marcadas como borradas cuentan para decidir cuándo crecer?
options:
  - Porque ocupan memoria igual que un par.
  - Porque alargan las búsquedas igual que las casillas ocupadas.
  - Porque no se pueden reutilizar.
  - No cuentan; solo cuentan los pares.
answer: 1
explain: Una búsqueda no se detiene en una marca, así que una tabla con muchas marcas tiene caminos largos aunque tenga pocos pares. Al crecer, las marcas desaparecen.
```
