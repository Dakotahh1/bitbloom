---
title: Clases abstractas
minutes: 15
---

Un círculo y un rectángulo son figuras, y toda figura tiene un área. Pero ¿cuál es el área de "una figura" a secas? No existe: solo existen figuras concretas. Una clase así, que representa una idea general y no se puede crear por sí sola, se marca **abstracta**:

```java run
abstract class Figura {
    private String nombre;

    public Figura(String nombre) {
        this.nombre = nombre;
    }

    public abstract double area();

    public abstract double perimetro();

    public String describir() {
        return String.format("%s: área %.2f, perímetro %.2f", nombre, area(), perimetro());
    }
}

class Circulo extends Figura {
    private double radio;

    public Circulo(double radio) {
        super("Círculo");
        this.radio = radio;
    }

    @Override
    public double area() {
        return Math.PI * radio * radio;
    }

    @Override
    public double perimetro() {
        return 2 * Math.PI * radio;
    }
}

class Rectangulo extends Figura {
    private double ancho;
    private double alto;

    public Rectangulo(double ancho, double alto) {
        super("Rectángulo");
        this.ancho = ancho;
        this.alto = alto;
    }

    @Override
    public double area() {
        return ancho * alto;
    }

    @Override
    public double perimetro() {
        return 2 * (ancho + alto);
    }
}

public class Main {
    public static void main(String[] args) {
        Figura[] figuras = {new Circulo(1), new Rectangulo(3, 4)};
        for (Figura f : figuras) {
            System.out.println(f.describir());
        }
    }
}
```

```output
Círculo: área 3.14, perímetro 6.28
Rectángulo: área 12.00, perímetro 14.00
```

- `public abstract double area();` es un **método abstracto**: dice que toda figura tiene un área, pero no cómo se calcula. No tiene cuerpo, y termina en punto y coma.
- Una clase con un método abstracto tiene que ser `abstract`, y `new Figura("x")` no compila.
- Cada subclase concreta tiene que implementar todos los métodos abstractos. Si a `Circulo` le falta `perimetro`, javac dice que `Circulo` no es abstracta y no sobrescribe ese método.

## Lo que sí tiene una clase abstracta

Una clase abstracta no es solo una lista de métodos pendientes. Puede tener atributos, constructores y métodos completos, que las subclases heredan. `describir` es el ejemplo más útil: está escrito una vez en `Figura` y usa `area()` y `perimetro()`, aunque todavía no existan. Cuando se ejecuta, cada figura aporta los suyos.

Ese patrón es muy común: la clase abstracta escribe el procedimiento general y deja huecos que cada subclase llena.

## En un diagrama

En un diagrama de clases, una clase abstracta lleva `{abstracta}` junto a su nombre, y cada método abstracto lleva `{abstracto}` al final. Las subclases se unen a ella con la misma flecha de la herencia:

```text
       +-----------------------------------+
       | Figura {abstracta}                |
       +-----------------------------------+
       | - nombre: String                  |
       +-----------------------------------+
       | + area(): double {abstracto}      |
       | + perimetro(): double {abstracto} |
       | + describir(): String             |
       +-----------------------------------+
                         ^
                         |
            +------------+-------------+
            |                          |
+-----------------------+  +-----------------------+
| Circulo               |  | Rectangulo            |
+-----------------------+  +-----------------------+
| - radio: double       |  | - ancho: double       |
+-----------------------+  | - alto: double        |
| + area(): double      |  +-----------------------+
| + perimetro(): double |  | + area(): double      |
+-----------------------+  | + perimetro(): double |
                           +-----------------------+
```

Las subclases repiten `area` y `perimetro` porque los escriben ellas. `describir` aparece solo en `Figura`, porque lo heredan tal cual.

## ¿Cuándo hacer una clase abstracta?

Cuando la superclase es una idea que no tiene sentido crear sola, y quieres obligar a cada subclase a definir ciertos métodos. En el módulo anterior, un `Empleado` común sí existía; una `Figura` cualquiera, no.

```quiz
question: Una clase abstracta Animal tiene el método abstracto sonido(). Perro extends Animal pero no escribe sonido(). ¿Qué pasa?
options:
  - Perro usa un sonido vacío
  - Perro no compila, salvo que también sea abstracta
  - Compila, y el programa se detiene al llamar a sonido()
  - Perro hereda el sonido de Animal
answer: 1
explain: Una clase concreta tiene que implementar todos los métodos abstractos que hereda. Si no, javac la rechaza. La única salida es declararla abstract también, y entonces no se pueden crear perros.
```
