---
title: La mochila
minutes: 14
---

Tienes una mochila que aguanta cierto peso y `n` objetos, cada uno con su peso y su valor. El **problema de la mochila** consiste en elegir qué objetos llevar para que el valor sea el mayor posible sin pasarse del peso.

Cada objeto se lleva o no se lleva, así que hay 2^n formas de elegir: con 20 objetos, más de un millón, y con 40, más de un billón. Revisarlas todas no es práctico, pero la vuelta atrás puede descartar muchas sin mirarlas.

```pip
idea: Lo que crece así no se arregla con un computador más rápido. Hay que descartar grupos completos de elecciones sin mirarlos.
question: Con 20 objetos hay más de un millón de formas de elegir. ¿Y con 21?
options:
  - Unas pocas más
  - El doble
  - "21 veces más"
answer: 1
explain: "Cada forma anterior se divide en dos: con el objeto nuevo y sin él."
```

## Dos podas

La función `probar(i, ...)` decide qué hacer con el objeto `i`: primero prueba llevarlo, si cabe, y después prueba no llevarlo. Esto ya poda todas las elecciones que se pasan del peso. La segunda poda usa una **cota**: si el valor que se lleva, más el de **todos** los objetos que faltan, no supera la mejor solución encontrada, esa rama no puede mejorar nada y se abandona.

```c run
#include <stdio.h>

#define N 20

unsigned int semilla = 2;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int peso[N], valor[N];
int restante[N + 1];   /* restante[i]: suma de los valores desde el objeto i */
int capacidad;
int mejor;
long long llamadas;

void probar(int i, int pesoActual, int valorActual, int conCota) {
    llamadas++;
    if (valorActual > mejor) {
        mejor = valorActual;
    }
    if (i == N) {
        return;
    }
    if (conCota && valorActual + restante[i] <= mejor) {
        return;
    }
    if (pesoActual + peso[i] <= capacidad) {
        probar(i + 1, pesoActual + peso[i], valorActual + valor[i], conCota);
    }
    probar(i + 1, pesoActual, valorActual, conCota);
}

int main(void) {
    int total = 0;
    for (int i = 0; i < N; i++) {
        peso[i] = siguiente() % 20 + 1;
        valor[i] = siguiente() % 50 + 1;
        total += peso[i];
    }
    capacidad = total / 2;
    restante[N] = 0;
    for (int i = N - 1; i >= 0; i--) {
        restante[i] = restante[i + 1] + valor[i];
    }

    for (int conCota = 0; conCota <= 1; conCota++) {
        mejor = 0;
        llamadas = 0;
        probar(0, 0, 0, conCota);
        printf("%s: valor %d, %lld llamadas\n", conCota ? "Con cota" : "Sin cota", mejor, llamadas);
    }
    return 0;
}
```

```output
Sin cota: valor 377, 1188628 llamadas
Con cota: valor 377, 8054 llamadas
```

Las dos versiones encuentran el mismo valor, pero con la cota hacen unas 150 veces menos llamadas. La cota es generosa, porque supone que todo lo que falta cabría, y aun así descarta casi todo el árbol. Una cota más ajustada poda todavía más.

```pip
idea: Una cota puede prometer de más, pero nunca de menos. Si prometiera menos de lo posible, podrías descartar la mejor solución.
```

> [!NOTE]
> Cuando la capacidad es un número pequeño, hay otra técnica, la **programación dinámica**, que calcula el mejor valor para cada capacidad posible de 0 a W, objeto por objeto, en O(n · W). No la necesitas para este curso, pero vale la pena conocer su nombre.

```quiz
question: ¿Cuándo se puede abandonar una rama usando la cota?
options:
  - Cuando el peso de la mochila pasa la mitad de la capacidad.
  - Cuando el valor actual más el de todos los objetos que faltan no supera la mejor solución encontrada.
  - Cuando el objeto actual es el más pesado.
  - Nunca, hay que revisar todas las formas.
answer: 1
explain: Aunque se llevaran todos los objetos que faltan, la rama no superaría lo que ya se tiene. Ninguna elección dentro de ella puede mejorar el resultado.
```

```quiz
question: Con la poda del peso, pero sin la cota, ¿en qué caso el programa revisaría las 2^n formas?
options:
  - Cuando todos los objetos caben juntos en la mochila.
  - Cuando ningún objeto cabe.
  - Cuando todos los objetos valen lo mismo.
  - Nunca.
answer: 0
explain: Si todos caben juntos, ninguna elección se pasa del peso y la poda nunca actúa. La cota, en cambio, sigue podando, porque después de encontrar la solución que lleva todo, ninguna otra rama la supera.
```
