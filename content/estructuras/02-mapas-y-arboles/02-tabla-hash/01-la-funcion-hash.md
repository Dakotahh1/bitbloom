---
title: La función hash
minutes: 13
---

El mapa del tema anterior encuentra una clave en tiempo constante, sin recorrer nada. Por dentro hay un arreglo, la **tabla**, y una función que dice en qué casilla va cada clave: la **función hash**. Si cada clave cayera en una casilla distinta, buscar sería ir directo a esa casilla.

```text
           hash("perro") % 13 = 3
                     |
                     v
casilla:  0    1    2    3      4    5   ...  12
        [   ][   ][   ][perro][   ][   ] ... [   ]
```

## De texto a número

Una función hash convierte una clave en un número entero. Para texto, una que funciona bien parte de un número fijo y, por cada carácter, multiplica lo que lleva por 33 y le suma el carácter:

```c run
#include <stdio.h>

unsigned int hash(const char *clave) {
    unsigned int h = 5381;
    for (int i = 0; clave[i] != '\0'; i++) {
        h = h * 33 + (unsigned char) clave[i];
    }
    return h;
}

int main(void) {
    char *palabras[] = {"perro", "gato", "raton", "loro", "pez", "puma"};
    int capacidad = 13;
    for (int i = 0; i < 6; i++) {
        unsigned int h = hash(palabras[i]);
        printf("%-5s  hash %10u  casilla %2u\n", palabras[i], h, h % capacidad);
    }
    return 0;
}
```

```output
perro  hash  270733037  casilla  3
gato   hash 2090284688  casilla 11
raton  hash  272963209  casilla 12
loro   hash 2090479553  casilla  6
pez    hash  193502420  casilla  7
puma   hash 2090629656  casilla 11
```

El resto de la división por la capacidad, `h % capacidad`, convierte el hash en una casilla válida, de 0 a `capacidad - 1`.

Dos detalles del código:

- `h` es `unsigned int`. Las multiplicaciones se pasan del rango muy rápido, y en un entero sin signo eso está permitido: el valor simplemente da la vuelta. En un `int` con signo, pasarse del rango es un error.
- Cada carácter se convierte a `unsigned char`, porque las letras con tilde pueden ser negativas como `char`.

```pip
idea: "La función hash no busca nada: solo dice por dónde empezar a mirar."
question: El hash de una clave es 27 y la tabla tiene 10 casillas. ¿En cuál se empieza?
options:
  - En la 2
  - En la 7
  - En la 27
answer: 1
explain: "27 % 10 es 7."
```

```quiz
question: ¿Qué es lo único que una función hash no puede dejar de cumplir?
options:
  - Dar casillas distintas a claves distintas.
  - Dar siempre el mismo número para la misma clave.
  - Dar números menores que la capacidad.
  - Ser más rápida que una búsqueda binaria.
answer: 1
explain: Si la misma clave diera números distintos, se guardaría en una casilla y se buscaría en otra. Que claves distintas caigan en la misma casilla es inevitable y se maneja aparte, y el % se encarga del rango.
```

## Colisiones

En la salida, `gato` y `puma` caen en la casilla 11: es una **colisión**. No se pueden evitar, porque hay muchísimas más claves posibles que casillas. Lo que se busca es que la función reparta las claves de manera pareja, sin amontonarlas.

Hay funciones que reparten mal. Por ejemplo:

| Función                     | Problema                                                                  |
| --------------------------- | ------------------------------------------------------------------------- |
| La primera letra            | Todas las palabras que empiezan igual chocan, y hay solo unas 27 casillas posibles. |
| La suma de los caracteres   | `amor`, `roma` y `mora` chocan siempre, y las sumas se juntan en un rango chico. |
| Multiplicar por 33 y sumar  | Cada carácter cambia el resultado según su posición. Reparte bien.        |

También importa la capacidad. Si las claves son números y la capacidad es 100, las que son múltiplos de 10 solo pueden caer en 10 casillas: 0, 10, 20 y así. Con una capacidad **prima**, como 101, esos patrones se reparten por toda la tabla. Por eso las tablas suelen tener 13, 17 o 101 casillas, y no 10 o 100.

```pip
idea: "Una colisión no es un error, es parte del trato: algunas claves chocan, y a cambio casi todas se encuentran al primer intento."
```

```quiz
question: Una tabla usa como hash la suma de los códigos de los caracteres. ¿Qué claves chocan siempre?
options:
  - Las que tienen el mismo largo.
  - Las que empiezan con la misma letra.
  - Las que tienen las mismas letras en otro orden, como amor y roma.
  - Ninguna, la suma reparte bien.
answer: 2
explain: La suma no depende del orden, así que amor y roma suman lo mismo. Multiplicar por 33 en cada paso hace que la posición de cada carácter cuente.
```

## Lo que viene

Con la función hash, cada clave tiene una casilla. Falta decidir qué hacer cuando esa casilla ya está ocupada. En la próxima lección verás el **sondeo lineal**, que es lo que usa `map.h` por dentro.
