---
title: Sistema de envíos
difficulty: dificil
minutes: 20
tags:
  - abstract
  - enum
  - insertar en orden
summary: Envíos de tres tipos con tarifas por zona, ordenados por costo.
hints:
  - Zona es un enum con su tarifa base. Envio es abstracta, con código, peso y zona, y un método abstracto costo().
  - text: 'El costo normal es base + 1000 por kilo. Lo comparten los tres tipos: escríbelo como un método protected en Envio y úsalo en las subclases.'
    after: 2
  - text: Para los totales por zona, recorre Zona.values() y suma los envíos de cada una, mostrando también las que tienen $0.
    after: 3
tests:
  - in: |-
      normal E1 3 CENTRO
      express E2 1 NORTE
      fragil E3 2 SUR
      normal E4 10 NORTE
    out: |
      E4 normal a NORTE: $15000
      E2 express a NORTE: $12000
      E3 frágil a SUR: $9000
      E1 normal a CENTRO: $6000
      NORTE: $27000
      CENTRO: $6000
      SUR: $9000
  - in: fragil F1 0 CENTRO
    out: |
      F1 frágil a CENTRO: $5500
      NORTE: $0
      CENTRO: $5500
      SUR: $0
  - in: |-
      express B 2 SUR
      normal A 7 SUR
      fragil C 1 NORTE
    hidden: true
    out: |
      B express a SUR: $13000
      A normal a SUR: $11500
      C frágil a NORTE: $8500
      NORTE: $8500
      CENTRO: $0
      SUR: $24500
---

Una empresa envía paquetes a tres zonas, con estas tarifas base: `NORTE`, $5000; `CENTRO`, $3000, y `SUR`, $4500. El costo de un envío depende de su tipo, con el peso en kilos enteros:

- normal: la tarifa base más $1000 por kilo;
- express: el doble de lo que costaría normal;
- frágil: lo que costaría normal más $2500 de seguro.

Escribe un `enum Zona`, una clase abstracta `Envio` y una subclase por tipo.

El diagrama de clases es:

```text
                     +------------------+
                     | <<enum>>         |
                     | Zona             |
                     +------------------+
                     | NORTE            |
                     | CENTRO           |
                     | SUR              |
                     +------------------+
                     | - base: int      |
                     +------------------+
                     | + getBase(): int |
                     +------------------+
                              | 1
                              |
                              | *
               +------------------------------+
               | Envio {abstracta}            |
               +------------------------------+
               | - codigo: String             |
               | - peso: int                  |
               | - zona: Zona                 |
               +------------------------------+
               | + getCodigo(): String        |
               | + getZona(): Zona            |
               | # costoNormal(): int         |
               | + costo(): int {abstracto}   |
               | + tipo(): String {abstracto} |
               | + toString(): String         |
               +------------------------------+
                               ^
                               |
         +---------------------+---------------------+
         |                     |                     |
+------------------+  +------------------+  +------------------+
| Normal           |  | Express          |  | Fragil           |
+------------------+  +------------------+  +------------------+
| + costo(): int   |  | + costo(): int   |  | + costo(): int   |
| + tipo(): String |  | + tipo(): String |  | + tipo(): String |
+------------------+  +------------------+  +------------------+
```

Lee envíos hasta que se acabe la entrada, cada uno como `tipo código peso zona`. Muéstralos del más caro al más barato, y si cuestan lo mismo, por código; después, el total de cada zona en el orden en que se declararon.

Con esta entrada:

```text
normal E1 3 CENTRO
express E2 1 NORTE
fragil E3 2 SUR
normal E4 10 NORTE
```

la salida es:

```output
E4 normal a NORTE: $15000
E2 express a NORTE: $12000
E3 frágil a SUR: $9000
E1 normal a CENTRO: $6000
NORTE: $27000
CENTRO: $6000
SUR: $9000
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

enum Zona {
    NORTE(5000), CENTRO(3000), SUR(4500);

    private final int base;

    Zona(int base) {
        this.base = base;
    }

    public int getBase() {
        return base;
    }
}

abstract class Envio {
    private String codigo;
    private int peso;
    private Zona zona;

    public Envio(String codigo, int peso, Zona zona) {
        this.codigo = codigo;
        this.peso = peso;
        this.zona = zona;
    }

    public String getCodigo() {
        return codigo;
    }

    public Zona getZona() {
        return zona;
    }

    protected int costoNormal() {
        return zona.getBase() + 1000 * peso;
    }

    public abstract int costo();

    public abstract String tipo();

    @Override
    public String toString() {
        return codigo + " " + tipo() + " a " + zona + ": $" + costo();
    }
}

class Normal extends Envio {
    public Normal(String codigo, int peso, Zona zona) {
        super(codigo, peso, zona);
    }

    @Override
    public int costo() {
        return costoNormal();
    }

    @Override
    public String tipo() {
        return "normal";
    }
}

class Express extends Envio {
    public Express(String codigo, int peso, Zona zona) {
        super(codigo, peso, zona);
    }

    @Override
    public int costo() {
        return costoNormal() * 2;
    }

    @Override
    public String tipo() {
        return "express";
    }
}

class Fragil extends Envio {
    public Fragil(String codigo, int peso, Zona zona) {
        super(codigo, peso, zona);
    }

    @Override
    public int costo() {
        return costoNormal() + 2500;
    }

    @Override
    public String tipo() {
        return "frágil";
    }
}

public class Main {
    static boolean vaAntes(Envio a, Envio b) {
        if (a.costo() != b.costo()) {
            return a.costo() > b.costo();
        }
        return a.getCodigo().compareTo(b.getCodigo()) < 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Envio> envios = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            String codigo = sc.next();
            int peso = sc.nextInt();
            Zona zona = Zona.valueOf(sc.next());
            Envio nuevo;
            if (tipo.equals("normal")) {
                nuevo = new Normal(codigo, peso, zona);
            } else if (tipo.equals("express")) {
                nuevo = new Express(codigo, peso, zona);
            } else {
                nuevo = new Fragil(codigo, peso, zona);
            }
            int i = 0;
            while (i < envios.size() && vaAntes(envios.get(i), nuevo)) {
                i++;
            }
            envios.add(i, nuevo);
        }
        for (Envio e : envios) {
            System.out.println(e);
        }
        for (Zona z : Zona.values()) {
            int total = 0;
            for (Envio e : envios) {
                if (e.getZona() == z) {
                    total += e.costo();
                }
            }
            System.out.println(z + ": $" + total);
        }
    }
}
```

<!-- explicacion -->
Las tres ideas del módulo trabajan juntas: el enum guarda las tarifas, la clase abstracta escribe lo común y deja `costo()` pendiente, y cada subclase lo completa reutilizando `costoNormal()`. Cada envío entra a la lista en su lugar: se avanza mientras el de la lista vaya antes que el nuevo, y ahí se inserta. `vaAntes` compara costos llamando a un método abstracto, sin saber qué tipo de envío es cada uno. Comparar zonas con `==` es seguro porque cada valor de un enum existe una sola vez.
