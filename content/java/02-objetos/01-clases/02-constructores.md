---
title: Constructores
minutes: 15
---

Crear un objeto y después asignar sus atributos uno por uno es largo, y es fácil olvidar alguno. Un **constructor** recibe los datos al momento de crear el objeto:

```java run
class Alumno {
    String nombre;
    int edad;

    Alumno(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    String presentarse() {
        return "Soy " + nombre + " y tengo " + edad + " años";
    }
}

public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno("Martina", 19);
        Alumno b = new Alumno("Tomás", 22);
        System.out.println(a.presentarse());
        System.out.println(b.presentarse());
    }
}
```

```output
Soy Martina y tengo 19 años
Soy Tomás y tengo 22 años
```

- Un constructor se llama igual que la clase y no tiene tipo de retorno, ni siquiera `void`.
- Se ejecuta una vez, cuando haces `new`, y los valores entre paréntesis son sus parámetros.

## this

Dentro del constructor, `nombre` es el parámetro, porque se llama igual que el atributo y lo tapa. `this` es el objeto que se está construyendo, así que `this.nombre` es su atributo. La línea `this.nombre = nombre;` se lee "mi nombre es el nombre que me pasaron".

```pip
idea: En `this.nombre = nombre`, a la izquierda está el atributo del objeto y a la derecha el dato que llegó.
question: ¿Qué pasa si escribes nombre = nombre; sin el this?
options:
  - No compila
  - El atributo queda en null
  - Funciona igual
answer: 1
explain: El parámetro se guarda en sí mismo y nadie toca el atributo.
```

Puedes ponerles otros nombres a los parámetros y evitar el `this`, pero la costumbre en Java es usar el mismo nombre y escribir `this`. Vas a ver esa forma en casi todo el código que leas.

## El constructor vacío

Si una clase no tiene ningún constructor, Java le da uno vacío, y por eso `new Rectangulo()` funcionaba en la lección anterior. Pero apenas escribes uno, ese constructor vacío desaparece: con la clase `Alumno` de arriba, `new Alumno()` no compila.

## Varios constructores

Como los métodos, los constructores se pueden sobrecargar. Uno puede llamar a otro con `this(...)`, que tiene que ser su primera línea:

```java run
class Producto {
    String nombre;
    int precio;
    int stock;

    Producto(String nombre, int precio, int stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    Producto(String nombre, int precio) {
        this(nombre, precio, 0);
    }

    int valorEnBodega() {
        return precio * stock;
    }
}

public class Main {
    public static void main(String[] args) {
        Producto p = new Producto("Cuaderno", 1990, 30);
        Producto q = new Producto("Agenda", 4990);
        System.out.println(p.nombre + ": $" + p.valorEnBodega());
        System.out.println(q.nombre + ": $" + q.valorEnBodega());
    }
}
```

```output
Cuaderno: $59700
Agenda: $0
```

Así la lógica de inicializar vive en un solo constructor y los otros solo completan los datos que faltan.

```pip
idea: Escribe completo un solo constructor. Los demás lo llaman con `this(...)` y completan lo que falta.
```

## Un constructor que revisa

Un constructor es un buen lugar para dejar el objeto en un estado razonable desde el principio:

```java run
class Termometro {
    double celsius;

    Termometro(double celsius) {
        if (celsius < -273.15) {
            celsius = -273.15;
        }
        this.celsius = celsius;
    }
}

public class Main {
    public static void main(String[] args) {
        Termometro t = new Termometro(-500);
        System.out.println(t.celsius);
    }
}
```

```output
-273.15
```

Nadie puede crear un termómetro bajo el cero absoluto. Más adelante vas a ver una forma mejor de rechazar un dato inválido: lanzar una excepción.

```quiz
question: Una clase Mascota tiene solo el constructor Mascota(String nombre). ¿Qué pasa con new Mascota()?
options:
  - Crea una mascota con nombre null
  - Crea una mascota con nombre vacío
  - No compila
  - Compila, pero el programa se detiene al ejecutarlo
answer: 2
explain: Java solo agrega el constructor vacío cuando la clase no tiene ninguno. Como Mascota ya tiene uno, no existe un constructor sin parámetros y javac lo rechaza.
```
