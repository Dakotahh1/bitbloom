---
title: Completos por capas
difficulty: media
minutes: 25
tags:
  - abierto-cerrado
  - interface
summary: Arma pedidos envolviendo un objeto con otro.
hints:
  - Los agregados y los cambios también son un Completo, y guardan en un atributo el completo que envuelven.
  - text: Cada capa le pregunta a la de adentro su precio y su texto, y les agrega lo suyo. Nadie recorre las capas con un ciclo.
    after: 2
  - text: Gigante cobra el precio de adentro más la mitad. Lo que se agregue después queda por fuera, así que no se agranda.
    after: 3
tests:
  - in: |-
      vienesa palta tomate
      vienesa palta tomate gigante mayo
      vegetal mayo promo20
      vienesa gigante gigante
    out: |
      vienesa, palta, tomate: $2800
      vienesa, palta, tomate, gigante, mayo: $4400
      vegetal, mayo, 20% menos: $1520
      vienesa, gigante, gigante: $3375
  - in: |-
      vienesa
      vegetal
    out: |
      vienesa: $1500
      vegetal: $1700
  - in: |-
      vienesa palta palta palta
      vienesa promo50 palta
      vienesa palta promo50
      vegetal chucrut gigante promo10 mayo gigante
    hidden: true
    out: |
      vienesa, palta, palta, palta: $4200
      vienesa, 50% menos, palta: $1650
      vienesa, palta, 50% menos: $1200
      vegetal, chucrut, gigante, 10% menos, mayo, gigante: $4755
---

Un local de completos cobra según cómo se arma cada uno, y el orden importa. En vez de una clase con un `if` por ingrediente, cada agregado es una capa que envuelve a lo que ya había, y el resultado sigue siendo un `Completo`:

```uml
interface Completo
  + precio(): int
  + toString(): String

class Base
class Agregado
class Gigante
class Promo

Completo <|.. Base
Completo <|.. Agregado
Completo <|.. Gigante
Completo <|.. Promo
```

| Se crea con | Precio |
| --- | --- |
| `new Base(nombre, precio)` | el suyo: es el pan con lo principal |
| `new Agregado(completo, nombre, precio)` | el de lo que envuelve más el suyo |
| `new Gigante(completo)` | el de lo que envuelve y la mitad más |
| `new Promo(completo, porcentaje)` | el de lo que envuelve menos ese porcentaje |

El texto es el de lo que envuelve, una coma y el nombre de la capa. Los aumentos y descuentos se calculan con enteros, sin decimales.

`Main` ya está escrito: cada línea es un pedido, y cada palabra después de la primera agrega una capa. Con esta entrada:

```text
vienesa palta tomate
vienesa palta tomate gigante mayo
vegetal mayo promo20
vienesa gigante gigante
```

la salida es:

```output
vienesa, palta, tomate: $2800
vienesa, palta, tomate, gigante, mayo: $4400
vegetal, mayo, 20% menos: $1520
vienesa, gigante, gigante: $3375
```

En el segundo pedido, `gigante` agranda la vienesa, la palta y el tomate. La mayonesa se agregó después, y se cobra normal.

<!-- plantilla -->
```java
import java.io.*;

interface Completo {
    int precio();
}

class Base {

}

class Agregado {

}

class Gigante {

}

class Promo {

}

public class Main {
    static Completo agregar(Completo c, String palabra) {
        if (palabra.startsWith("promo")) {
            return new Promo(c, Integer.parseInt(palabra.substring(5)));
        }
        switch (palabra) {
            case "gigante":
                return new Gigante(c);
            case "palta":
                return new Agregado(c, "palta", 900);
            case "tomate":
                return new Agregado(c, "tomate", 400);
            case "chucrut":
                return new Agregado(c, "chucrut", 500);
            default:
                return new Agregado(c, "mayo", 200);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            Completo c = new Base(p[0], p[0].equals("vegetal") ? 1700 : 1500);
            for (int i = 1; i < p.length; i++) {
                c = agregar(c, p[i]);
            }
            System.out.println(c + ": $" + c.precio());
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

interface Completo {
    int precio();
}

class Base implements Completo {
    private String nombre;
    private int precio;

    public Base(String nombre, int precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public int precio() {
        return precio;
    }

    @Override
    public String toString() {
        return nombre;
    }
}

class Agregado implements Completo {
    private Completo completo;
    private String nombre;
    private int precio;

    public Agregado(Completo completo, String nombre, int precio) {
        this.completo = completo;
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public int precio() {
        return completo.precio() + precio;
    }

    @Override
    public String toString() {
        return completo + ", " + nombre;
    }
}

class Gigante implements Completo {
    private Completo completo;

    public Gigante(Completo completo) {
        this.completo = completo;
    }

    @Override
    public int precio() {
        return completo.precio() + completo.precio() / 2;
    }

    @Override
    public String toString() {
        return completo + ", gigante";
    }
}

class Promo implements Completo {
    private Completo completo;
    private int porcentaje;

    public Promo(Completo completo, int porcentaje) {
        this.completo = completo;
        this.porcentaje = porcentaje;
    }

    @Override
    public int precio() {
        return completo.precio() - completo.precio() * porcentaje / 100;
    }

    @Override
    public String toString() {
        return completo + ", " + porcentaje + "% menos";
    }
}

public class Main {
    static Completo agregar(Completo c, String palabra) {
        if (palabra.startsWith("promo")) {
            return new Promo(c, Integer.parseInt(palabra.substring(5)));
        }
        switch (palabra) {
            case "gigante":
                return new Gigante(c);
            case "palta":
                return new Agregado(c, "palta", 900);
            case "tomate":
                return new Agregado(c, "tomate", 400);
            case "chucrut":
                return new Agregado(c, "chucrut", 500);
            default:
                return new Agregado(c, "mayo", 200);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            Completo c = new Base(p[0], p[0].equals("vegetal") ? 1700 : 1500);
            for (int i = 1; i < p.length; i++) {
                c = agregar(c, p[i]);
            }
            System.out.println(c + ": $" + c.precio());
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
La pregunta `precio()` entra por la capa de afuera y baja hasta la `Base`, y la respuesta vuelve cambiando en cada paso. Con herencia habría que tener una clase para cada combinación: `CompletoConPaltaGigante`, `CompletoGiganteConPalta`… Envolviendo, cuatro clases las cubren todas, y un cobro por entrega a domicilio sería la quinta. A este esquema se le llama **decorador**.

<!-- pasos -->
1. Las cuatro clases cumplen la misma interfaz: saben su precio y su texto.
2. La base responde con lo que guarda.
3. Las otras tres guardan el completo que envuelven, sea cual sea.
4. Para dar su precio, primero le preguntan el suyo a ese completo.
5. Para su texto, parten con el de ese completo y agregan una coma y su nombre.

<!-- ojo -->
Las cuentas se hacen con enteros, así que los decimales se pierden.

<!-- pregunta -->
```quiz
question: Una base cuesta $1000. Le agregan gigante y después palta, que vale $900. ¿Cuánto cuesta?
options:
  - "$2400"
  - "$2850"
  - "$1900"
answer: 0
explain: Gigante agranda solo la base, a $1500. La palta llegó después y se cobra normal.
```
