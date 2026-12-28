---
title: Colores por código
difficulty: facil
minutes: 10
tags:
  - sobrecarga de constructores
  - this(...)
  - Integer.parseInt
summary: Cuatro formas de crear un color, que terminan todas en el mismo constructor.
hints:
  - Escribe primero el constructor de tres enteros, que es el que guarda los atributos. Los otros tres solo lo llaman con this(...).
  - text: 'Para dejar un número entre 0 y 255: Math.max(0, Math.min(255, n)).'
    after: 2
  - text: 'Integer.parseInt acepta la base como segundo parámetro. En "#ff8800", el rojo es Integer.parseInt(codigo.substring(1, 3), 16).'
    after: 3
tests:
  - in: |-
      negro
      gris 128
      rgb 255 136 0
      codigo #1E90FF
      fin
    out: |
      #000000
      #808080
      #ff8800
      #1e90ff
  - in: |-
      rgb 300 -5 20
      gris 999
      fin
    out: |
      #ff0014
      #ffffff
  - in: |-
      codigo #ffffff
      codigo #0A0b0C
      gris 0
      gris -1
      negro
      rgb 1 2 3
      fin
    hidden: true
    out: |
      #ffffff
      #0a0b0c
      #000000
      #000000
      #000000
      #010203
---

En la pantalla, un color es una mezcla de rojo, verde y azul, cada uno de 0 a 255. También se escribe con un código como `#ff8800`: dos cifras en base 16 por cada componente.

El `main` y el `toString` ya están escritos. Completa la clase `Color` con cuatro constructores:

- `Color(int rojo, int verde, int azul)` guarda los tres componentes. Si uno se sale del rango, queda en 0 o en 255, lo que esté más cerca;
- `Color(int gris)` usa el mismo valor para los tres;
- `Color()` crea el color negro;
- `Color(String codigo)` recibe un código, con letras mayúsculas o minúsculas.

Con esta entrada:

```text
negro
gris 128
rgb 255 136 0
codigo #1E90FF
fin
```

la salida es:

```output
#000000
#808080
#ff8800
#1e90ff
```

<!-- plantilla -->
```java
import java.io.*;

class Color {
    private int rojo;
    private int verde;
    private int azul;

    // Escribe aquí los cuatro constructores.

    @Override
    public String toString() {
        return String.format("#%02x%02x%02x", rojo, verde, azul);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            Color c;
            switch (p[0]) {
                case "negro":
                    c = new Color();
                    break;
                case "gris":
                    c = new Color(Integer.parseInt(p[1]));
                    break;
                case "rgb":
                    c = new Color(Integer.parseInt(p[1]), Integer.parseInt(p[2]), Integer.parseInt(p[3]));
                    break;
                default:
                    c = new Color(p[1]);
            }
            System.out.println(c);
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Color {
    private int rojo;
    private int verde;
    private int azul;

    public Color(int rojo, int verde, int azul) {
        this.rojo = ajustar(rojo);
        this.verde = ajustar(verde);
        this.azul = ajustar(azul);
    }

    public Color(int gris) {
        this(gris, gris, gris);
    }

    public Color() {
        this(0);
    }

    public Color(String codigo) {
        this(Integer.parseInt(codigo.substring(1, 3), 16),
            Integer.parseInt(codigo.substring(3, 5), 16),
            Integer.parseInt(codigo.substring(5, 7), 16));
    }

    private static int ajustar(int n) {
        return Math.max(0, Math.min(255, n));
    }

    @Override
    public String toString() {
        return String.format("#%02x%02x%02x", rojo, verde, azul);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            Color c;
            switch (p[0]) {
                case "negro":
                    c = new Color();
                    break;
                case "gris":
                    c = new Color(Integer.parseInt(p[1]));
                    break;
                case "rgb":
                    c = new Color(Integer.parseInt(p[1]), Integer.parseInt(p[2]), Integer.parseInt(p[3]));
                    break;
                default:
                    c = new Color(p[1]);
            }
            System.out.println(c);
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Los cuatro constructores tienen firmas distintas: tres enteros, uno, ninguno y un texto. Como todos pasan por el primero, la regla de 0 a 255 se escribe una vez y vale para cualquier forma de crear el color. `this(...)` va en la primera línea, y por eso las conversiones del código están dentro de sus paréntesis. `ajustar` es `static` porque no usa ningún atributo, y `private` porque solo le sirve a esta clase.

<!-- pasos -->
1. Escribe completo el de los tres componentes: ajusta cada uno al rango y guárdalo.
2. El del gris llama al anterior con el mismo valor tres veces. El vacío llama al del gris con un cero.
3. El del código se salta el signo y toma las cifras de a dos.
4. Cada par se convierte desde base 16: el método que pasa textos a enteros acepta la base como segundo dato.

<!-- ojo -->
El ajuste al rango también vale para el gris.

<!-- pregunta -->
```quiz
question: Llega rgb 300 -5 20. ¿Con qué componentes queda el color?
options:
  - "300, -5 y 20"
  - "255, 0 y 20"
  - No se crea
answer: 1
explain: Cada uno que se sale del rango queda en el extremo más cercano.
```
