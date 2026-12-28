---
title: De struct a clase
minutes: 15
---

En C, un `struct` junta varios datos bajo un nombre, y las funciones que trabajan con esos datos van por separado. Una **clase** de Java junta las dos cosas: los datos, que se llaman **atributos**, y las operaciones sobre ellos, que son sus **métodos**.

```java run
class Rectangulo {
    double ancho;
    double alto;

    double area() {
        return ancho * alto;
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangulo r = new Rectangulo();
        r.ancho = 3;
        r.alto = 2.5;
        System.out.println(r.area());

        Rectangulo otro = new Rectangulo();
        otro.ancho = 10;
        otro.alto = 1;
        System.out.println(otro.area());
    }
}
```

```output
7.5
10.0
```

## Clase y objeto

La clase es el molde: dice qué datos tiene un rectángulo y qué se puede hacer con él. Cada rectángulo concreto es un **objeto**, también llamado **instancia** de la clase, y se crea con `new`. Aquí hay dos objetos, `r` y `otro`, y cada uno guarda su propio `ancho` y su propio `alto`.

```pip
idea: La clase es el molde y los objetos son lo que sale de él. Cada objeto tiene sus propios datos.
question: Escribes dos veces new Rectangulo(). ¿Cuántos anchos hay en total?
options:
  - Uno, el de la clase
  - Dos, uno por objeto
  - Ninguno todavía
answer: 1
explain: Cada objeto trae su propio ancho, aunque los dos salgan del mismo molde.
```

Con el punto llegas a lo que tiene un objeto: `r.ancho` es el ancho de `r`, y `r.area()` le pide a `r` que calcule su área. Por eso `area` no recibe parámetros: usa el ancho y el alto del objeto que lo llamó. En C habrías escrito una función `area(struct Rectangulo r)`; en Java el método viaja con los datos.

Fíjate en que `area` no lleva `static`. Un método sin `static` es un método **de cada objeto**: para llamarlo necesitas un objeto. Los métodos `static` del módulo anterior pertenecían a la clase y se llamaban sin crear nada.

```pip
idea: Un método sin `static` se le pide a un objeto, y trabaja con los datos de ese objeto.
question: ¿Qué ancho usa otro.area()?
options:
  - El de r
  - El de otro
  - El último que se asignó
answer: 1
explain: Usa los datos del objeto que está antes del punto.
```

> [!NOTE]
> En Bitbloom escribes todo en `Main.java`, y las clases sin `public` pueden ir en el mismo archivo. En NetBeans o IntelliJ lo normal es una clase por archivo, con su mismo nombre: `Rectangulo.java`.

## Métodos que cambian el objeto

Un método puede cambiar los atributos de su objeto, y el cambio queda guardado en él:

```java run
class Contador {
    int valor;

    void sumar() {
        valor++;
    }

    void reiniciar() {
        valor = 0;
    }
}

public class Main {
    public static void main(String[] args) {
        Contador visitas = new Contador();
        visitas.sumar();
        visitas.sumar();
        visitas.sumar();
        System.out.println(visitas.valor);
        visitas.reiniciar();
        visitas.sumar();
        System.out.println(visitas.valor);
    }
}
```

```output
3
1
```

`valor` parte en 0 sin que nadie lo asigne: los atributos reciben un valor inicial, como las posiciones de un arreglo nuevo. Es `0` para números, `false` para `boolean` y `null` para objetos, como un `String`. Las variables locales de un método, en cambio, no tienen valor inicial y hay que asignarlas antes de usarlas.

## Por qué vale la pena

Con un `struct` y funciones sueltas también se puede programar todo esto. La ventaja de la clase es el orden: todo lo que se puede hacer con un rectángulo está en un solo lugar, y quien usa la clase solo necesita conocer sus métodos, no cómo están hechos por dentro. En el próximo tema vas a ver cómo proteger los atributos para que nadie los cambie desde afuera.

```quiz
question: Tienes Contador a = new Contador(); Contador b = new Contador(); a.sumar(); a.sumar(); b.sumar(); ¿Cuánto vale a.valor?
options:
  - "1"
  - "2"
  - "3"
  - "0"
answer: 1
explain: Cada objeto tiene su propio valor. a sumó dos veces y b una, pero b no afecta a a.
```
