---
title: extends y super
minutes: 20
---

Una empresa tiene empleados con nombre y sueldo base, y gerentes que además reciben un bono. Si escribes dos clases separadas, el nombre, el sueldo y sus métodos quedan repetidos, y cada corrección hay que hacerla dos veces. Con **herencia**, `Gerente` se define a partir de `Empleado` y solo agrega lo que tiene de distinto:

```java run
class Empleado {
    private String nombre;
    private int sueldoBase;

    public Empleado(String nombre, int sueldoBase) {
        this.nombre = nombre;
        this.sueldoBase = sueldoBase;
    }

    public String getNombre() {
        return nombre;
    }

    public int sueldo() {
        return sueldoBase;
    }
}

class Gerente extends Empleado {
    private int bono;

    public Gerente(String nombre, int sueldoBase, int bono) {
        super(nombre, sueldoBase);
        this.bono = bono;
    }

    @Override
    public int sueldo() {
        return super.sueldo() + bono;
    }
}

public class Main {
    public static void main(String[] args) {
        Empleado e = new Empleado("Luis", 900000);
        Gerente g = new Gerente("Ana", 1500000, 400000);
        System.out.println(e.getNombre() + ": " + e.sueldo());
        System.out.println(g.getNombre() + ": " + g.sueldo());
    }
}
```

```output
Luis: 900000
Ana: 1900000
```

- `Gerente extends Empleado` dice que un gerente **es un** empleado, con todo lo que eso trae: tiene nombre, sueldo base y el método `getNombre`, sin escribirlos de nuevo. `Empleado` es la **superclase**, o clase padre, y `Gerente` la **subclase**, o clase hija.
- El constructor de `Gerente` llama primero al de `Empleado` con `super(...)`, que tiene que ser su primera línea. La parte heredada la arma su propia clase.
- `Gerente` **sobrescribe** `sueldo`: escribe su propia versión, con la misma firma. Dentro, `super.sueldo()` llama a la versión de `Empleado` para no repetir el cálculo.

Una subclase, entonces, hace dos cosas con lo que recibe: **agrega** miembros nuevos, como `bono`, y **cambia** algunos de los heredados, como `sueldo`. Lo que no menciona queda igual.

## @Override

`@Override` le pide al compilador que revise que el método de verdad sobrescribe uno de la superclase. Si escribes `public int Sueldo()`, con mayúscula, sin `@Override` Java crea un método nuevo y el de la superclase se sigue usando en silencio; con `@Override`, el programa no compila y te muestra el error.

## Jerarquías

Una subclase puede tener sus propias subclases, y así se forma una **jerarquía**. En un diagrama de clases, la herencia se dibuja con una flecha de punta triangular hueca, desde la subclase hacia la superclase:

```uml
class Empleado
  - nombre: String
  - sueldoBase: int
  + sueldo(): int

class Gerente
  - bono: int
  + sueldo(): int

class Practicante
  - tutor: String

class GerenteRegional
  - region: String

Empleado <|-- Gerente
Empleado <|-- Practicante
Gerente <|-- GerenteRegional
```

Cada clase tiene todo lo que está sobre ella: un `GerenteRegional` tiene región, bono, nombre y sueldo base, y su sueldo es el que calcula `Gerente`. En la caja de cada una se escribe solo lo que agrega o cambia.

Java permite **una sola** superclase por clase. Eso se llama herencia simple, y evita dudas como cuál de dos métodos iguales se hereda. Una clase marcada `final`, como `String`, no se puede extender.

## ¿Herencia o un atributo?

Usa herencia cuando la frase "un X **es un** Y" tenga sentido siempre: un gerente es un empleado, una guitarra es un instrumento. Si lo que dices es "un X **tiene un** Y", como un curso que tiene alumnos, la relación es una asociación, con un atributo.

Que dos clases tengan atributos parecidos no basta. Un barco y una persona tienen nombre, pero ninguno es un tipo del otro, y no hay una frase razonable para la superclase.

```quiz
question: "¿En cuál de estos casos corresponde usar herencia?"
options:
  - Un auto y su motor
  - Un pedido y el cliente que lo hizo
  - Un piano y un instrumento musical
  - Una biblioteca y sus libros
answer: 2
explain: Un piano es un instrumento musical, siempre. Un auto tiene un motor, un pedido tiene un cliente y una biblioteca tiene libros, y todo eso se programa con atributos.
```

```quiz
question: GerenteRegional extiende a Gerente y no escribe sueldo(). ¿Qué pasa con new GerenteRegional(...).sueldo()?
options:
  - Usa la versión de Gerente, con el bono
  - Usa la versión de Empleado, sin el bono
  - No compila
  - Devuelve 0
answer: 0
explain: Java busca el método desde la clase del objeto hacia arriba y usa el primero que encuentra. GerenteRegional no tiene uno, y el siguiente es el de Gerente.
```
