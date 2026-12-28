---
title: Sobrecarga
minutes: 15
---

A veces tienes datos distintos para crear el mismo tipo de objeto, o para pedirle lo mismo. Con la **sobrecarga**, una clase puede tener varios constructores, y varios métodos con el mismo nombre, siempre que cambien sus parámetros. Ya la usaste con métodos `static`; en tus propias clases es donde más sirve.

## Un constructor para cada situación

Una duración se puede dar en segundos, en minutos y segundos, o como el texto `3:20`:

```java run
class Duracion {
    private int segundos;

    public Duracion(int segundos) {
        this.segundos = segundos;
    }

    public Duracion(int minutos, int segundos) {
        this(minutos * 60 + segundos);
    }

    public Duracion(String texto) {
        this(Integer.parseInt(texto.split(":")[0]), Integer.parseInt(texto.split(":")[1]));
    }

    public Duracion() {
        this(0);
    }

    @Override
    public String toString() {
        return String.format("%d:%02d", segundos / 60, segundos % 60);
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Duracion(200));
        System.out.println(new Duracion(3, 20));
        System.out.println(new Duracion("3:20"));
        System.out.println(new Duracion());
    }
}
```

```output
3:20
3:20
3:20
0:00
```

Quien usa la clase elige según lo que tenga a mano. Por dentro, todos terminan en el primer constructor gracias a `this(...)`, así que la forma de guardar el dato se decide en un solo lugar.

## La firma

El compilador distingue dos métodos por su **firma**: el nombre, más la cantidad, el tipo y el orden de los parámetros. Si una clase ya tiene `void avisar(String texto, int veces)`, esto pasa al agregar otro:

| Método nuevo | ¿Se puede? |
| --- | --- |
| `void avisar(String texto)` | Sí, cambia la cantidad |
| `void avisar(int veces, String texto)` | Sí, cambia el orden de los tipos |
| `void avisar(String mensaje, int n)` | No, solo cambian los nombres |
| `boolean avisar(String texto, int veces)` | No, solo cambia lo que devuelve |

Lo que devuelve un método no es parte de la firma. Tiene sentido: en `avisar("hola", 2);` nadie usa el resultado, y Java no tendría cómo saber cuál de los dos quieres. Cuando dos firmas son iguales, el programa no compila y el mensaje dice `is already defined`.

```pip
idea: "Java distingue dos métodos por lo que reciben: cuántos datos, de qué tipo y en qué orden. Nada más cuenta."
question: ¿Pueden estar en la misma clase void sumar(int n) y void sumar(double n)?
options:
  - Sí, cambia el tipo
  - No, los dos reciben un solo dato
  - Solo si uno devuelve algo
answer: 0
explain: La cantidad es la misma, pero el tipo es distinto, y con eso basta.
```

## Qué versión se elige

Si no hay una versión exacta para lo que pasas, Java promueve el argumento a la más cercana, con la misma regla de menor a mayor de las conversiones:

```java run
class Balanza {
    public void pesar(int gramos) {
        System.out.println("entero: " + gramos);
    }

    public void pesar(double gramos) {
        System.out.println("decimal: " + gramos);
    }
}

public class Main {
    public static void main(String[] args) {
        Balanza b = new Balanza();
        b.pesar(250);
        b.pesar(250.5);
        byte poco = 7;
        b.pesar(poco);
        b.pesar(3000000000L);
    }
}
```

```output
entero: 250
decimal: 250.5
entero: 7
decimal: 3.0E9
```

El `byte` va a la versión con `int`, que es la más cercana. El `long` no cabe en un `int`, así que sigue hasta `double`. Si no queda ninguna versión posible, como en `b.pesar("mucho")`, no compila: `no suitable method found`.

## Cuándo usarla

Sobrecarga cuando todas las versiones hacen **lo mismo** con datos distintos. Quien llama a `agregar(Libro l)` o a `agregar(String titulo, int paginas)` espera que el libro quede agregado, y no se sorprende con ninguna. Si una versión hace otra cosa, merece otro nombre.

```pip
idea: Mismo nombre, mismo trabajo. Si una versión hace otra cosa, ponle otro nombre.
```

Y como con los constructores, conviene que una llame a la otra:

```java
public void agregar(Libro l) {
    libros[cantidad] = l;
    cantidad++;
}

public void agregar(String titulo, int paginas) {
    agregar(new Libro(titulo, paginas));
}
```

```quiz
question: Una clase tiene void mover(int x, int y). ¿Cuál de estos métodos se puede agregar?
options:
  - void mover(int a, int b)
  - boolean mover(int x, int y)
  - void mover(double x, double y)
  - int mover(int dx, int dy)
answer: 2
explain: Es el único con otra firma, porque cambian los tipos de los parámetros. En los demás solo cambian los nombres o lo que devuelve el método, y eso no distingue a uno de otro.
```

```quiz
question: Una clase tiene mostrar(long n) y mostrar(double n). ¿Cuál se llama con mostrar(5)?
options:
  - La de long
  - La de double
  - Ninguna, porque no hay versión para int y no compila
  - Las dos, en orden
answer: 0
explain: 5 es un int y no hay versión exacta, así que se promueve. En el camino byte, short, int, long, float, double, lo primero que encuentra después de int es long.
```
