---
title: Entradas del parque
difficulty: facil
minutes: 15
tags:
  - super
  - constructores
summary: Encadena los constructores de tres clases, cada una más específica que la anterior.
hints:
  - EntradaRapida extiende a Entrada, y EntradaConFoto extiende a EntradaRapida. Cada constructor le pasa a super lo que la clase de arriba necesita.
  - text: En getPrecio, pide el precio a la superclase con super.getPrecio() y súmale lo tuyo. No necesitas saber cómo lo calculó.
    after: 2
  - text: 'toString funciona igual: super.toString() y después lo que agrega esta clase.'
    after: 3
tests:
  - in: |-
      simple Lunes 9000
      rapida Sabado 12000 3
      foto Domingo 12000 2 Familia
    out: |
      Entrada para Lunes: $9000
      Entrada para Sabado, pase rápido x3: $16500
      Entrada para Domingo, pase rápido x2, foto "Familia": $18000
  - in: |-
      foto Martes 5000 0 Amigos
      simple Martes 5000
    out: |
      Entrada para Martes, pase rápido x0, foto "Amigos": $8000
      Entrada para Martes: $5000
  - in: |-
      rapida Jueves 0 1
      rapida Viernes 7500 10
      foto Sabado 100 1 X
    hidden: true
    out: |
      Entrada para Jueves, pase rápido x1: $1500
      Entrada para Viernes, pase rápido x10: $22500
      Entrada para Sabado, pase rápido x1, foto "X": $4600
---

Un parque vende entradas comunes, entradas con pases para saltarse la fila, y entradas con pases y una foto impresa. Cada una es la anterior con algo más:

```uml
class Entrada
  - dia: String
  - precio: int
  + Entrada(dia: String, precio: int)
  + getPrecio(): int
  + toString(): String

class EntradaRapida
  - pases: int
  + EntradaRapida(dia: String, precio: int, pases: int)
  + getPrecio(): int
  + toString(): String

class EntradaConFoto
  - texto: String
  + EntradaConFoto(dia: String, precio: int,
      pases: int, texto: String)
  + getPrecio(): int
  + toString(): String

Entrada <|-- EntradaRapida
EntradaRapida <|-- EntradaConFoto
```

- Cada pase rápido agrega $1500 al precio de la entrada, y la foto, $3000 más.
- `toString` devuelve `Entrada para Lunes`. La rápida le agrega `, pase rápido x3`, y la que trae foto, además, `, foto "Familia"`.

`Entrada` y `Main` ya están escritas. Escribe las otras dos sin repetir nada de lo que hace su superclase. Con esta entrada:

```text
simple Lunes 9000
rapida Sabado 12000 3
foto Domingo 12000 2 Familia
```

la salida es:

```output
Entrada para Lunes: $9000
Entrada para Sabado, pase rápido x3: $16500
Entrada para Domingo, pase rápido x2, foto "Familia": $18000
```

<!-- plantilla -->
```java
import java.io.*;

class Entrada {
    private String dia;
    private int precio;

    public Entrada(String dia, int precio) {
        this.dia = dia;
        this.precio = precio;
    }

    public int getPrecio() {
        return precio;
    }

    @Override
    public String toString() {
        return "Entrada para " + dia;
    }
}

class EntradaRapida {

}

class EntradaConFoto {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            int precio = Integer.parseInt(p[2]);
            if (p[0].equals("simple")) {
                Entrada e = new Entrada(p[1], precio);
                System.out.println(e + ": $" + e.getPrecio());
            } else if (p[0].equals("rapida")) {
                EntradaRapida e = new EntradaRapida(p[1], precio, Integer.parseInt(p[3]));
                System.out.println(e + ": $" + e.getPrecio());
            } else {
                EntradaConFoto e = new EntradaConFoto(p[1], precio, Integer.parseInt(p[3]), p[4]);
                System.out.println(e + ": $" + e.getPrecio());
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Entrada {
    private String dia;
    private int precio;

    public Entrada(String dia, int precio) {
        this.dia = dia;
        this.precio = precio;
    }

    public int getPrecio() {
        return precio;
    }

    @Override
    public String toString() {
        return "Entrada para " + dia;
    }
}

class EntradaRapida extends Entrada {
    private int pases;

    public EntradaRapida(String dia, int precio, int pases) {
        super(dia, precio);
        this.pases = pases;
    }

    @Override
    public int getPrecio() {
        return super.getPrecio() + 1500 * pases;
    }

    @Override
    public String toString() {
        return super.toString() + ", pase rápido x" + pases;
    }
}

class EntradaConFoto extends EntradaRapida {
    private String texto;

    public EntradaConFoto(String dia, int precio, int pases, String texto) {
        super(dia, precio, pases);
        this.texto = texto;
    }

    @Override
    public int getPrecio() {
        return super.getPrecio() + 3000;
    }

    @Override
    public String toString() {
        return super.toString() + ", foto \"" + texto + "\"";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            int precio = Integer.parseInt(p[2]);
            if (p[0].equals("simple")) {
                Entrada e = new Entrada(p[1], precio);
                System.out.println(e + ": $" + e.getPrecio());
            } else if (p[0].equals("rapida")) {
                EntradaRapida e = new EntradaRapida(p[1], precio, Integer.parseInt(p[3]));
                System.out.println(e + ": $" + e.getPrecio());
            } else {
                EntradaConFoto e = new EntradaConFoto(p[1], precio, Integer.parseInt(p[3]), p[4]);
                System.out.println(e + ": $" + e.getPrecio());
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`super` siempre apunta a la clase de **inmediatamente** arriba. En `EntradaConFoto`, `super.getPrecio()` ya incluye los pases, porque es el de `EntradaRapida`, que a su vez le pregunta a `Entrada`. Cada clase conoce solo lo suyo, y si el parque cambia el precio de un pase, se corrige en un solo lugar.

<!-- pasos -->
1. La rápida es una entrada con un atributo más: los pases.
2. Su precio es el de su superclase más lo que cuestan los pases, y su texto, el de su superclase más lo suyo.
3. La que trae foto extiende a la rápida, no a la entrada común.
4. Repite la idea: toma el precio y el texto de la rápida, y agrégales lo de la foto.

<!-- ojo -->
El precio y el texto de la entrada son privados. Pídelos con los métodos heredados.
