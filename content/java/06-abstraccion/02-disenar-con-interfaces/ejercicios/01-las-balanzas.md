---
title: Las balanzas
difficulty: facil
minutes: 15
tags:
  - interface
  - adaptador
summary: Adapta dos balanzas de distinta marca para que la feria las use igual.
hints:
  - 'Primero escribe la interfaz: un solo método, int gramos().'
  - text: Cada adaptador guarda su balanza en un atributo, la recibe en el constructor, y en gramos() hace la conversión. Ninguno extiende a la balanza.
    after: 2
  - text: 'De kilos a gramos usa Math.round, que redondea bien: (int) Math.round(balanza.leerKilos() * 1000).'
    after: 3
tests:
  - in: |-
      andes 1.25 2000
      pampa 80 3500
      andes 0.3 1990
    out: |
      1250 g: $2500
      800 g: $2800
      300 g: $597
  - in: |-
      pampa 1 5000
      andes 2.0 990
    out: |
      10 g: $50
      2000 g: $1980
  - in: |-
      andes 1.005 1000
      andes 0.0 700
      pampa 0 700
      pampa 123 1000
      andes 4.35 100
    hidden: true
    out: |
      1005 g: $1005
      0 g: $0
      0 g: $0
      1230 g: $1230
      4350 g: $435
---

En una feria hay balanzas de dos marcas. `BalanzaAndes` entrega kilos con decimales. `BalanzaPampa` entrega decenas de gramos, así que 80 son 800 gramos, y mide 0 si no se calibró antes. Ninguna de las dos se puede modificar.

`Feria` ya está escrita, y no sabe de marcas: solo necesita algo que diga los gramos. Escribe lo que falta para que funcione:

```uml
class Feria
  + cobrar(b: Balanza, precioPorKilo: int): int

interface Balanza
  + gramos(): int

class AdaptadorAndes
  - balanza: BalanzaAndes

class AdaptadorPampa
  - balanza: BalanzaPampa

Feria ..> Balanza : usa
Balanza <|.. AdaptadorAndes
Balanza <|.. AdaptadorPampa
fila: Feria
fila: Balanza
fila: AdaptadorAndes AdaptadorPampa
```

Cada adaptador recibe en el constructor la balanza que va a usar.

Cada línea de la entrada trae la marca, lo que marca la balanza y el precio por kilo. Con esta entrada:

```text
andes 1.25 2000
pampa 80 3500
andes 0.3 1990
```

la salida es:

```output
1250 g: $2500
800 g: $2800
300 g: $597
```

<!-- plantilla -->
```java
import java.io.*;

/** Viene del fabricante: no la modifiques. */
class BalanzaAndes {
    private double carga;

    public BalanzaAndes(double carga) {
        this.carga = carga;
    }

    public double leerKilos() {
        return carga;
    }
}

/** Viene del fabricante: no la modifiques. Mide en decenas de gramos, y hay que calibrarla antes. */
class BalanzaPampa {
    private int carga;
    private boolean calibrada;

    public BalanzaPampa(int carga) {
        this.carga = carga;
    }

    public void calibrar() {
        calibrada = true;
    }

    public int medir() {
        return calibrada ? carga : 0;
    }
}

class Feria {
    public int cobrar(Balanza b, int precioPorKilo) {
        return b.gramos() * precioPorKilo / 1000;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Feria feria = new Feria();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            Balanza b;
            if (p[0].equals("andes")) {
                b = new AdaptadorAndes(new BalanzaAndes(Double.parseDouble(p[1])));
            } else {
                b = new AdaptadorPampa(new BalanzaPampa(Integer.parseInt(p[1])));
            }
            System.out.println(b.gramos() + " g: $" + feria.cobrar(b, Integer.parseInt(p[2])));
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

/** Viene del fabricante: no la modifiques. */
class BalanzaAndes {
    private double carga;

    public BalanzaAndes(double carga) {
        this.carga = carga;
    }

    public double leerKilos() {
        return carga;
    }
}

/** Viene del fabricante: no la modifiques. Mide en decenas de gramos, y hay que calibrarla antes. */
class BalanzaPampa {
    private int carga;
    private boolean calibrada;

    public BalanzaPampa(int carga) {
        this.carga = carga;
    }

    public void calibrar() {
        calibrada = true;
    }

    public int medir() {
        return calibrada ? carga : 0;
    }
}

interface Balanza {
    int gramos();
}

class AdaptadorAndes implements Balanza {
    private BalanzaAndes balanza;

    public AdaptadorAndes(BalanzaAndes balanza) {
        this.balanza = balanza;
    }

    @Override
    public int gramos() {
        return (int) Math.round(balanza.leerKilos() * 1000);
    }
}

class AdaptadorPampa implements Balanza {
    private BalanzaPampa balanza;

    public AdaptadorPampa(BalanzaPampa balanza) {
        this.balanza = balanza;
    }

    @Override
    public int gramos() {
        balanza.calibrar();
        return balanza.medir() * 10;
    }
}

class Feria {
    public int cobrar(Balanza b, int precioPorKilo) {
        return b.gramos() * precioPorKilo / 1000;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Feria feria = new Feria();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            Balanza b;
            if (p[0].equals("andes")) {
                b = new AdaptadorAndes(new BalanzaAndes(Double.parseDouble(p[1])));
            } else {
                b = new AdaptadorPampa(new BalanzaPampa(Integer.parseInt(p[1])));
            }
            System.out.println(b.gramos() + " g: $" + feria.cobrar(b, Integer.parseInt(p[2])));
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Las diferencias entre las marcas, como la unidad y la calibración, quedaron encerradas en su adaptador. `Feria` nunca las ve, y una tercera marca no la obliga a cambiar. Convertir con `(int)` sin redondear daría problemas: 1.005 por 1000 es 1004.9999 en un `double`, y se cortaría en 1004.

<!-- pasos -->
1. La interfaz pide lo único que usa la feria: los gramos.
2. Cada adaptador guarda su balanza, que llega en el constructor.
3. El de Andes lee los kilos y los pasa a gramos, redondeando antes de convertir a entero.
4. El de Pampa calibra, mide y pasa las decenas a gramos.

<!-- ojo -->
La balanza Pampa mide 0 si nadie la calibró, y la feria no sabe calibrar.
