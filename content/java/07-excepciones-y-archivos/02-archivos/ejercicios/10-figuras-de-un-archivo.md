---
title: Figuras desde un archivo
difficulty: dificil
minutes: 25
tags:
  - herencia
  - excepciones propias
  - archivos
summary: Crea figuras desde un archivo, explica cada línea que no sirve y ordena las válidas por área.
hints:
  - Un método crear(linea) que devuelve una Figura o lanza FiguraException deja el main muy corto. Las revisiones van en el orden del enunciado.
  - text: Para saber si una medida es un número, convierte con Double.parseDouble dentro de un try y cambia el NumberFormatException por tu excepción.
    after: 2
  - text: El try de cada línea va dentro del ciclo que lee el archivo. Así una línea mala no detiene a las que siguen.
    after: 3
tests:
  - files:
      figuras.txt: |
        circulo 1
        rectangulo 3 4
        triangulo 3 4 5
        hexagono 2
        triangulo 1 2 10
        rectangulo 2
        circulo -3
        rectangulo 2.5 x
        triangulo 2 2 2
    expectedFiles:
      areas.txt: |
        Rectángulo: área 12.00, perímetro 14.00
        Triángulo: área 6.00, perímetro 12.00
        Círculo: área 3.14, perímetro 6.28
        Triángulo: área 1.73, perímetro 6.00
    out: |
      Línea 4: figura desconocida: hexagono
      Línea 5: los lados no forman un triángulo
      Línea 6: rectangulo necesita 2 medidas
      Línea 7: las medidas deben ser positivas
      Línea 8: "x" no es un número
      Rectángulo: área 12.00, perímetro 14.00
      Triángulo: área 6.00, perímetro 12.00
      Círculo: área 3.14, perímetro 6.28
      Triángulo: área 1.73, perímetro 6.00
      Área total: 22.87
  - files:
      figuras.txt: |
        rectangulo 2.5 4
    expectedFiles:
      areas.txt: |
        Rectángulo: área 10.00, perímetro 13.00
    out: |
      Rectángulo: área 10.00, perímetro 13.00
      Área total: 10.00
  - files:
      figuras.txt: |
        triangulo 1 1 2
        circulo 0.5
        circulo 2 2
        rectangulo 1 0
        rectangulo 10 0.5
    expectedFiles:
      areas.txt: |
        Rectángulo: área 5.00, perímetro 21.00
        Círculo: área 0.79, perímetro 3.14
    hidden: true
    out: |
      Línea 1: los lados no forman un triángulo
      Línea 3: circulo necesita 1 medida
      Línea 4: las medidas deben ser positivas
      Rectángulo: área 5.00, perímetro 21.00
      Círculo: área 0.79, perímetro 3.14
      Área total: 5.79
---

El archivo `figuras.txt` tiene una figura por línea: `circulo radio`, `rectangulo ancho alto` o `triangulo a b c`, con las medidas como números decimales. Escribe una clase abstracta `Figura`, una subclase por figura, una excepción propia `FiguraException` y un método que cree la figura de una línea o lance la excepción, revisando en este orden:

1. que la figura exista: `figura desconocida: ` y el nombre;
2. que tenga sus medidas: `circulo necesita 1 medida`, `rectangulo necesita 2 medidas` o `triangulo necesita 3 medidas`;
3. que cada medida, de izquierda a derecha, sea un número: `"x" no es un número`, con la medida entre comillas;
4. que todas sean positivas: `las medidas deben ser positivas`;
5. en un triángulo, que cada lado sea menor que la suma de los otros dos: `los lados no forman un triángulo`.

El diagrama de clases es:

```uml
abstract class Figura
  - nombre: String
  + area(): double {abstracto}
  + perimetro(): double {abstracto}
  + toString(): String

class Circulo
  - r: double
  + area(): double
  + perimetro(): double

class Rectangulo
  - ancho: double
  - alto: double
  + area(): double
  + perimetro(): double

class Triangulo
  - a: double
  - b: double
  - c: double
  + area(): double
  + perimetro(): double

Figura <|-- Circulo
Figura <|-- Rectangulo
Figura <|-- Triangulo

```

```uml
class Exception
class FiguraException
Exception <|-- FiguraException
```

Por cada línea que falle, muestra `Línea N: ` y el motivo. Después, muestra las figuras válidas de la de mayor a la de menor área, como `Nombre: área A, perímetro P`, con dos decimales y los nombres `Círculo`, `Rectángulo` y `Triángulo`, y escribe esas mismas líneas en `areas.txt`. Al final, muestra el área total con dos decimales. El área del triángulo se calcula con la fórmula de Herón.

Con este archivo:

```txt file=figuras.txt
circulo 1
rectangulo 3 4
triangulo 3 4 5
hexagono 2
triangulo 1 2 10
rectangulo 2
circulo -3
rectangulo 2.5 x
triangulo 2 2 2
```

la salida es:

```output
Línea 4: figura desconocida: hexagono
Línea 5: los lados no forman un triángulo
Línea 6: rectangulo necesita 2 medidas
Línea 7: las medidas deben ser positivas
Línea 8: "x" no es un número
Rectángulo: área 12.00, perímetro 14.00
Triángulo: área 6.00, perímetro 12.00
Círculo: área 3.14, perímetro 6.28
Triángulo: área 1.73, perímetro 6.00
Área total: 22.87
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Scanner;

class FiguraException extends Exception {
    public FiguraException(String mensaje) {
        super(mensaje);
    }
}

abstract class Figura {
    private String nombre;

    public Figura(String nombre) {
        this.nombre = nombre;
    }

    public abstract double area();

    public abstract double perimetro();

    @Override
    public String toString() {
        return String.format("%s: área %.2f, perímetro %.2f", nombre, area(), perimetro());
    }
}

class Circulo extends Figura {
    private double r;

    public Circulo(double r) {
        super("Círculo");
        this.r = r;
    }

    @Override
    public double area() {
        return Math.PI * r * r;
    }

    @Override
    public double perimetro() {
        return 2 * Math.PI * r;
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

class Triangulo extends Figura {
    private double a;
    private double b;
    private double c;

    public Triangulo(double a, double b, double c) {
        super("Triángulo");
        this.a = a;
        this.b = b;
        this.c = c;
    }

    @Override
    public double area() {
        double s = perimetro() / 2;
        return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    }

    @Override
    public double perimetro() {
        return a + b + c;
    }
}

public class Main {
    static double numero(String texto) throws FiguraException {
        try {
            return Double.parseDouble(texto);
        } catch (NumberFormatException e) {
            throw new FiguraException("\"" + texto + "\" no es un número");
        }
    }

    static Figura crear(String linea) throws FiguraException {
        String[] p = linea.trim().split("\\s+");
        int pide;
        String palabra;
        if (p[0].equals("circulo")) {
            pide = 1;
            palabra = "medida";
        } else if (p[0].equals("rectangulo")) {
            pide = 2;
            palabra = "medidas";
        } else if (p[0].equals("triangulo")) {
            pide = 3;
            palabra = "medidas";
        } else {
            throw new FiguraException("figura desconocida: " + p[0]);
        }
        if (p.length != pide + 1) {
            throw new FiguraException(p[0] + " necesita " + pide + " " + palabra);
        }
        double[] m = new double[pide];
        for (int i = 0; i < pide; i++) {
            m[i] = numero(p[i + 1]);
        }
        for (double x : m) {
            if (x <= 0) {
                throw new FiguraException("las medidas deben ser positivas");
            }
        }
        if (pide == 1) {
            return new Circulo(m[0]);
        }
        if (pide == 2) {
            return new Rectangulo(m[0], m[1]);
        }
        if (m[0] >= m[1] + m[2] || m[1] >= m[0] + m[2] || m[2] >= m[0] + m[1]) {
            throw new FiguraException("los lados no forman un triángulo");
        }
        return new Triangulo(m[0], m[1], m[2]);
    }

    public static void main(String[] args) {
        ArrayList<Figura> figuras = new ArrayList<>();
        try (Scanner archivo = new Scanner(new File("figuras.txt"))) {
            int numero = 0;
            while (archivo.hasNextLine()) {
                String linea = archivo.nextLine();
                numero++;
                try {
                    figuras.add(crear(linea));
                } catch (FiguraException e) {
                    System.out.println("Línea " + numero + ": " + e.getMessage());
                }
            }
        } catch (FileNotFoundException e) {
            System.out.println("No existe figuras.txt");
            return;
        }
        figuras.sort(Comparator.comparing(Figura::area).reversed());
        double total = 0;
        try (PrintWriter salida = new PrintWriter("areas.txt")) {
            for (Figura f : figuras) {
                System.out.println(f);
                salida.println(f);
                total += f.area();
            }
        } catch (FileNotFoundException e) {
            System.out.println("No pude escribir areas.txt");
        }
        System.out.printf("Área total: %.2f%n", total);
    }
}
```

<!-- explicacion -->
`crear` es una fábrica: recibe texto y entrega una `Figura`, sin que `main` sepa cuál. Todas las revisiones están en ella, y cada una lanza su propio mensaje; `numero` traduce el `NumberFormatException` en una `FiguraException`. Después de eso, el polimorfismo hace el resto: ordenar por área, mostrar y escribir funcionan igual para las tres figuras.

<!-- pasos -->
1. Escribe la clase abstracta con su texto, y las tres figuras con su área y su perímetro.
2. Un método recibe la línea, la corta en partes y revisa los cinco problemas en orden.
3. Cuántas medidas van depende de la figura: una, dos o tres.
4. Convierte cada medida. Si no es un número, lanza tu excepción.
5. Si nada falla, crea la figura que corresponde.
6. El programa junta las válidas, las ordena por área y las escribe en la pantalla y en el archivo.

<!-- ojo -->
El número de línea cuenta todas, también las que están buenas.

<!-- pregunta -->
```quiz
question: ¿Qué motivo se muestra para «circulo x 3»?
options:
  - '"x" no es un número'
  - circulo necesita 1 medida
  - las medidas deben ser positivas
answer: 1
explain: La cantidad de medidas se revisa antes que los números.
```
