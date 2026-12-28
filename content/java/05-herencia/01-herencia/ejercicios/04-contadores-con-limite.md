---
title: Contadores con límite
difficulty: facil
minutes: 15
tags:
  - private
  - super
summary: Cambia cómo cuenta un contador sin poder tocar su atributo privado.
hints:
  - valor es private de Contador, así que en las subclases se lee con getValor() y se cambia con super.sumar() y reiniciar().
  - text: En el contador con tope, llama a super.sumar() solo si getValor() todavía no llega al tope.
    after: 2
  - text: 'El circular suma siempre, y después revisa: si llegó al largo, reinicia y cuenta una vuelta.'
    after: 3
tests:
  - in: |-
      tope 3 5
      tope 9 4
      circular 4 10
      circular 12 12
    out: |
      Tope 3: 3, lleno
      Tope 9: 4
      Circular 4: 2, vueltas: 2
      Circular 12: 0, vueltas: 1
  - in: |-
      circular 60 59
      tope 1 1
    out: |
      Circular 60: 59, vueltas: 0
      Tope 1: 1, lleno
  - in: |-
      tope 5 0
      circular 1 7
      circular 7 1
      tope 100 1000
    hidden: true
    out: |
      Tope 5: 0
      Circular 1: 0, vueltas: 7
      Circular 7: 1, vueltas: 0
      Tope 100: 100, lleno
---

`Contador` suma de a uno y no tiene límite:

```uml
class Contador
  - valor: int
  + sumar()
  + reiniciar()
  + getValor(): int

class ContadorConTope
  - tope: int
  + ContadorConTope(tope: int)
  + sumar()
  + estaLleno(): boolean

class ContadorCircular
  - largo: int
  - vueltas: int
  + ContadorCircular(largo: int)
  + sumar()
  + getVueltas(): int

Contador <|-- ContadorConTope
Contador <|-- ContadorCircular
```

Escribe las dos subclases, sin modificar `Contador`:

- `ContadorConTope` cuenta hasta el tope. De ahí en adelante, `sumar` no hace nada. `estaLleno` indica si ya llegó.
- `ContadorCircular` funciona como los segundos de un reloj: con largo 4 cuenta 0, 1, 2, 3 y vuelve a 0. `getVueltas` dice cuántas veces volvió.

`Main` ya está escrito. Cada línea crea un contador y lo suma varias veces: `tope 3 5` es un contador con tope 3 que se suma 5 veces. Con esta entrada:

```text
tope 3 5
tope 9 4
circular 4 10
circular 12 12
```

la salida es:

```output
Tope 3: 3, lleno
Tope 9: 4
Circular 4: 2, vueltas: 2
Circular 12: 0, vueltas: 1
```

<!-- plantilla -->
```java
import java.io.*;

class Contador {
    private int valor;

    public void sumar() {
        valor++;
    }

    public void reiniciar() {
        valor = 0;
    }

    public int getValor() {
        return valor;
    }
}

class ContadorConTope extends Contador {

}

class ContadorCircular extends Contador {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            int limite = Integer.parseInt(p[1]);
            int veces = Integer.parseInt(p[2]);
            if (p[0].equals("tope")) {
                ContadorConTope c = new ContadorConTope(limite);
                for (int i = 0; i < veces; i++) {
                    c.sumar();
                }
                System.out.println("Tope " + limite + ": " + c.getValor() + (c.estaLleno() ? ", lleno" : ""));
            } else {
                ContadorCircular c = new ContadorCircular(limite);
                for (int i = 0; i < veces; i++) {
                    c.sumar();
                }
                System.out.println("Circular " + limite + ": " + c.getValor() + ", vueltas: " + c.getVueltas());
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Contador {
    private int valor;

    public void sumar() {
        valor++;
    }

    public void reiniciar() {
        valor = 0;
    }

    public int getValor() {
        return valor;
    }
}

class ContadorConTope extends Contador {
    private int tope;

    public ContadorConTope(int tope) {
        this.tope = tope;
    }

    @Override
    public void sumar() {
        if (!estaLleno()) {
            super.sumar();
        }
    }

    public boolean estaLleno() {
        return getValor() == tope;
    }
}

class ContadorCircular extends Contador {
    private int largo;
    private int vueltas;

    public ContadorCircular(int largo) {
        this.largo = largo;
    }

    @Override
    public void sumar() {
        super.sumar();
        if (getValor() == largo) {
            reiniciar();
            vueltas++;
        }
    }

    public int getVueltas() {
        return vueltas;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            int limite = Integer.parseInt(p[1]);
            int veces = Integer.parseInt(p[2]);
            if (p[0].equals("tope")) {
                ContadorConTope c = new ContadorConTope(limite);
                for (int i = 0; i < veces; i++) {
                    c.sumar();
                }
                System.out.println("Tope " + limite + ": " + c.getValor() + (c.estaLleno() ? ", lleno" : ""));
            } else {
                ContadorCircular c = new ContadorCircular(limite);
                for (int i = 0; i < veces; i++) {
                    c.sumar();
                }
                System.out.println("Circular " + limite + ": " + c.getValor() + ", vueltas: " + c.getVueltas());
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Ninguna subclase toca `valor`, y ninguna lo necesita: `getValor`, `super.sumar` y `reiniciar` alcanzan. Los métodos heredados se llaman como propios, sin `super`; solo hace falta escribirlo en `super.sumar()`, porque `sumar()` a secas sería la versión de la subclase y se llamaría a sí misma sin parar. Los constructores tampoco dicen `super()`: Java lo agrega.

<!-- pasos -->
1. Cada subclase guarda su número, que llega en el constructor.
2. El que tiene tope está lleno cuando su valor llega al tope.
3. Al sumar, si no está lleno, deja que sume su superclase.
4. El circular suma primero y mira después: si llegó al largo, reinicia y cuenta una vuelta.

<!-- ojo -->
Con largo 4 nunca se ve un 4: después del 3 viene el 0.
