---
title: Referencias y null
minutes: 15
---

Una variable de tipo primitivo, como un `int`, guarda el número. Una variable de tipo objeto no guarda el objeto: guarda una **referencia**, una flecha que apunta a él. Casi todo lo que sorprende de los objetos en Java se explica con esa flecha.

## Dos variables, un objeto

```java run
class Punto {
    int x;
    int y;

    Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}

public class Main {
    public static void main(String[] args) {
        Punto a = new Punto(1, 2);
        Punto b = a;
        b.x = 10;
        System.out.println(a.x);

        Punto c = new Punto(10, 2);
        System.out.println(a == b);
        System.out.println(a == c);
    }
}
```

```output
10
true
false
```

`Punto b = a;` no copia el punto: copia la flecha. Las dos variables apuntan al mismo objeto, así que cambiarlo por `b` también lo cambia para `a`.

`==` compara flechas, no contenidos. `a == c` es `false` aunque los dos puntos tengan las mismas coordenadas, porque son objetos distintos. Es lo mismo que viste con los `String`. Para comparar contenidos, la clase necesita un método que lo haga:

```java
boolean igualA(Punto otro) {
    return x == otro.x && y == otro.y;
}
```

```pip
idea: Una variable de objeto guarda una flecha, no el objeto. Con `b = a` las dos flechas llegan al mismo lugar.
question: Después de Punto c = a; c.x = 0; ¿qué pasa con a.x?
options:
  - También vale 0
  - Sigue igual
  - Queda en null
answer: 0
explain: "c y a apuntan al mismo punto: solo hay uno."
```

## Objetos como parámetros

Un método que recibe un objeto recibe una copia de la flecha. Con ella puede cambiar el objeto, y el cambio se ve afuera. Lo que no puede es hacer que la variable de afuera apunte a otro objeto:

```java run
class Punto {
    int x;
    int y;

    Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}

public class Main {
    static void mover(Punto p) {
        p.x++;
    }

    static void reemplazar(Punto p) {
        p = new Punto(0, 0);
    }

    public static void main(String[] args) {
        Punto a = new Punto(5, 5);
        mover(a);
        reemplazar(a);
        System.out.println(a.x + ", " + a.y);
    }
}
```

```output
6, 5
```

`mover` siguió la flecha y cambió el punto. `reemplazar` solo cambió su propia copia de la flecha, y `a` siguió apuntando al punto de siempre.

## null

`null` es una referencia que no apunta a nada. Es el valor inicial de los atributos de tipo objeto y de las posiciones de un arreglo de objetos:

```java run
class Punto {
    int x;
    int y;

    Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}

public class Main {
    public static void main(String[] args) {
        Punto[] ruta = new Punto[3];
        ruta[0] = new Punto(0, 0);
        ruta[1] = new Punto(3, 4);
        for (Punto p : ruta) {
            if (p == null) {
                System.out.println("vacío");
            } else {
                System.out.println(p.x + ", " + p.y);
            }
        }
    }
}
```

```output
0, 0
3, 4
vacío
```

`new Punto[3]` crea un arreglo con tres flechas en `null`, no tres puntos. Cada punto se crea aparte con `new`. Si intentas usar un objeto a través de una referencia `null`, por ejemplo `ruta[2].x`, el programa se detiene con un `NullPointerException`, el error más común de Java. Antes de usar una referencia que podría estar vacía, pregunta `if (p != null)`.

Un método que busca algo y no lo encuentra suele devolver `null`, y quien lo llama revisa:

```java
static Punto buscarEnX(Punto[] puntos, int x) {
    for (Punto p : puntos) {
        if (p != null && p.x == x) {
            return p;
        }
    }
    return null;
}
```

El orden de la condición importa: `&&` deja de evaluar apenas la primera parte es falsa, así que `p.x` nunca se lee cuando `p` es `null`.

```pip
idea: Pedirle algo a `null` detiene el programa. Pregunta primero si es `null` y recién después usa el objeto.
question: Si p es null, ¿qué pasa con if (p.x == 3 && p != null)?
options:
  - Da false y sigue
  - El programa se detiene
  - Da true
answer: 1
explain: Lo primero que se evalúa es p.x, y no hay ningún punto al que pedírselo.
```

## Nadie libera la memoria

En C, lo que pedías con `malloc` lo devolvías con `free`. En Java no existe `free`: cuando ninguna variable apunta a un objeto, el **recolector de basura** de la máquina virtual lo borra solo. Lo único que tienes que hacer es dejar de apuntarlo.

```quiz
question: Producto[] carro = new Producto[5]; ¿Cuántos objetos Producto existen después de esa línea?
options:
  - "5"
  - "0"
  - "1"
  - Depende del constructor de Producto
answer: 1
explain: new Producto[5] crea un arreglo con cinco referencias en null. Ningún producto existe hasta que hagas new Producto(...) para cada posición.
```
