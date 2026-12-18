---
title: Estacionamiento
difficulty: dificil
minutes: 25
tags:
  - herencia
  - excepciones propias
  - archivos
summary: Cobra por bloques de media hora según el tipo de vehículo y registra la caja.
tests:
  - in: |-
      entra AB1234 auto 08:15
      entra MOTO77 moto 08:40
      entra AB1234 auto 09:00
      entra CD9876 bus 09:05
      entra XY5555 camioneta 9:5
      sale MOTO77 09:10
      entra XY5555 camioneta 10:00
      sale AB1234 10:16
      sale ZZ0000 11:00
      sale XY5555 09:30
      estado
      sale XY5555 13:01
      estado
    out: |
      Entra AB1234
      Entra MOTO77
      Error: AB1234 ya está adentro
      Error: tipo desconocido: bus
      Error: hora inválida: 9:5
      Sale MOTO77: 30 minutos, $300
      Entra XY5555
      Sale AB1234: 121 minutos, $3000
      Error: ZZ0000 no está en el estacionamiento
      Error: XY5555 no puede salir antes de entrar
      Adentro: XY5555
      Caja: $3300
      Sale XY5555: 181 minutos, $6300
      Adentro: nadie
      Caja: $9600
  - in: estado
    out: |
      Adentro: nadie
      Caja: $0
  - in: |-
      entra A1 moto 00:00
      sale A1 00:30
      entra A1 moto 23:00
      sale A1 23:59
      entra B2 auto 24:00
      entra B2 auto 12:60
      entra C3 camioneta 07:45
    hidden: true
    out: |
      Entra A1
      Sale A1: 30 minutos, $300
      Entra A1
      Sale A1: 59 minutos, $600
      Error: hora inválida: 24:00
      Error: hora inválida: 12:60
      Entra C3
---

Un estacionamiento cobra por cada bloque de 30 minutos o fracción, con un mínimo de un bloque: $300 por bloque a las motos, $600 a los autos y $900 a las camionetas. Escribe una clase abstracta `Vehiculo`, con su patente, su hora de entrada y un método abstracto con la tarifa por bloque, una subclase por tipo y una excepción propia.

El diagrama de clases, con la clase `Estacionamiento` que guarda los vehículos que están adentro, es:

```text
               +------------------------------------------------------+
               | Estacionamiento                                      |
               +------------------------------------------------------+
               | - adentro: TreeMap<String,Vehiculo>                  |
               | - caja: int                                          |
               +------------------------------------------------------+
               | + minutos(hora: String): int {static}                |
               | + entra(patente: String, tipo: String, hora: String) |
               | + sale(patente: String, hora: String): int[]         |
               | + patentes(): ArrayList<String>                      |
               | + getCaja(): int                                     |
               +------------------------------------------------------+
                                          | 1
                                          |
                                          | *
                       +--------------------------------------+
                       | Vehiculo {abstracta}                 |
                       +--------------------------------------+
                       | - patente: String                    |
                       | - entrada: int                       |
                       +--------------------------------------+
                       | + getPatente(): String               |
                       | + getEntrada(): int                  |
                       | + tarifaPorBloque(): int {abstracto} |
                       | + cobro(minutos: int): int           |
                       +--------------------------------------+
                                           ^
                                           |
             +-----------------------------+-----------------------------+
             |                             |                             |
+--------------------------+  +--------------------------+  +--------------------------+
| Moto                     |  | Auto                     |  | Camioneta                |
+--------------------------+  +--------------------------+  +--------------------------+
| + tarifaPorBloque(): int |  | + tarifaPorBloque(): int |  | + tarifaPorBloque(): int |
+--------------------------+  +--------------------------+  +--------------------------+

        +-----------+
        | Exception |
        +-----------+
              ^
              |
+--------------------------+
| EstacionamientoException |
+--------------------------+
```

Lee órdenes hasta que se acabe la entrada, con las horas en formato `HH:MM` de un mismo día:

- `entra patente tipo hora`: muestra `Entra patente`.
- `sale patente hora`: muestra `Sale patente: N minutos, $monto`.
- `estado`: muestra `Adentro: ` y las patentes que siguen en el estacionamiento, en orden alfabético y separadas por coma y espacio, o `Adentro: nadie`. Después, muestra `Caja: $` y lo cobrado hasta el momento.

Una orden se rechaza si la hora no tiene dos dígitos, dos puntos y dos dígitos, con una hora de 00 a 23 y minutos de 00 a 59 (`hora inválida: ` y el texto); si el tipo no existe (`tipo desconocido: ` y el tipo); si al entrar la patente ya está adentro (`patente ya está adentro`); si al salir no está (`patente no está en el estacionamiento`), o si sale antes de su entrada (`patente no puede salir antes de entrar`). La hora se revisa antes que el tipo, y los rechazos se muestran después de `Error: `.

Con esta entrada:

```text
entra AB1234 auto 08:15
entra MOTO77 moto 08:40
entra AB1234 auto 09:00
entra CD9876 bus 09:05
entra XY5555 camioneta 9:5
sale MOTO77 09:10
entra XY5555 camioneta 10:00
sale AB1234 10:16
sale ZZ0000 11:00
sale XY5555 09:30
estado
sale XY5555 13:01
estado
```

la salida es:

```output
Entra AB1234
Entra MOTO77
Error: AB1234 ya está adentro
Error: tipo desconocido: bus
Error: hora inválida: 9:5
Sale MOTO77: 30 minutos, $300
Entra XY5555
Sale AB1234: 121 minutos, $3000
Error: ZZ0000 no está en el estacionamiento
Error: XY5555 no puede salir antes de entrar
Adentro: XY5555
Caja: $3300
Sale XY5555: 181 minutos, $6300
Adentro: nadie
Caja: $9600
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;
import java.util.TreeMap;

class EstacionamientoException extends Exception {
    public EstacionamientoException(String mensaje) {
        super(mensaje);
    }
}

abstract class Vehiculo {
    private String patente;
    private int entrada;

    public Vehiculo(String patente, int entrada) {
        this.patente = patente;
        this.entrada = entrada;
    }

    public String getPatente() {
        return patente;
    }

    public int getEntrada() {
        return entrada;
    }

    public abstract int tarifaPorBloque();

    public int cobro(int minutos) {
        int bloques = Math.max(1, (minutos + 29) / 30);
        return bloques * tarifaPorBloque();
    }
}

class Moto extends Vehiculo {
    public Moto(String patente, int entrada) {
        super(patente, entrada);
    }

    @Override
    public int tarifaPorBloque() {
        return 300;
    }
}

class Auto extends Vehiculo {
    public Auto(String patente, int entrada) {
        super(patente, entrada);
    }

    @Override
    public int tarifaPorBloque() {
        return 600;
    }
}

class Camioneta extends Vehiculo {
    public Camioneta(String patente, int entrada) {
        super(patente, entrada);
    }

    @Override
    public int tarifaPorBloque() {
        return 900;
    }
}

class Estacionamiento {
    private TreeMap<String, Vehiculo> adentro = new TreeMap<>();
    private int caja;

    // Minutos desde la medianoche de un texto HH:MM.
    public static int minutos(String hora) throws EstacionamientoException {
        boolean forma = hora.length() == 5 && hora.charAt(2) == ':';
        for (int i = 0; forma && i < 5; i++) {
            if (i != 2 && !Character.isDigit(hora.charAt(i))) {
                forma = false;
            }
        }
        if (!forma) {
            throw new EstacionamientoException("hora inválida: " + hora);
        }
        int h = Integer.parseInt(hora.substring(0, 2));
        int m = Integer.parseInt(hora.substring(3));
        if (h > 23 || m > 59) {
            throw new EstacionamientoException("hora inválida: " + hora);
        }
        return h * 60 + m;
    }

    public void entra(String patente, String tipo, String hora) throws EstacionamientoException {
        int t = minutos(hora);
        Vehiculo v;
        if (tipo.equals("moto")) {
            v = new Moto(patente, t);
        } else if (tipo.equals("auto")) {
            v = new Auto(patente, t);
        } else if (tipo.equals("camioneta")) {
            v = new Camioneta(patente, t);
        } else {
            throw new EstacionamientoException("tipo desconocido: " + tipo);
        }
        if (adentro.containsKey(patente)) {
            throw new EstacionamientoException(patente + " ya está adentro");
        }
        adentro.put(patente, v);
    }

    // Devuelve los minutos y el monto, en ese orden.
    public int[] sale(String patente, String hora) throws EstacionamientoException {
        int t = minutos(hora);
        Vehiculo v = adentro.get(patente);
        if (v == null) {
            throw new EstacionamientoException(patente + " no está en el estacionamiento");
        }
        int min = t - v.getEntrada();
        if (min < 0) {
            throw new EstacionamientoException(patente + " no puede salir antes de entrar");
        }
        int monto = v.cobro(min);
        adentro.remove(patente);
        caja += monto;
        return new int[] {min, monto};
    }

    public ArrayList<String> patentes() {
        return new ArrayList<>(adentro.keySet());
    }

    public int getCaja() {
        return caja;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Estacionamiento e = new Estacionamiento();
        while (sc.hasNext()) {
            String orden = sc.next();
            try {
                if (orden.equals("estado")) {
                    ArrayList<String> p = e.patentes();
                    System.out.println("Adentro: " + (p.isEmpty() ? "nadie" : String.join(", ", p)));
                    System.out.println("Caja: $" + e.getCaja());
                } else if (orden.equals("entra")) {
                    String patente = sc.next();
                    String tipo = sc.next();
                    e.entra(patente, tipo, sc.next());
                    System.out.println("Entra " + patente);
                } else {
                    String patente = sc.next();
                    int[] r = e.sale(patente, sc.next());
                    System.out.println("Sale " + patente + ": " + r[0] + " minutos, $" + r[1]);
                }
            } catch (EstacionamientoException ex) {
                System.out.println("Error: " + ex.getMessage());
            }
        }
    }
}
```

<!-- explicacion -->
`cobro` está escrito una sola vez en `Vehiculo` y usa `tarifaPorBloque()`, que cada tipo define: es el mismo patrón de las figuras y los envíos. `(minutos + 29) / 30` redondea hacia arriba con división entera, y `Math.max` asegura el bloque mínimo. Convertir la hora a minutos desde la medianoche hace que restar horas sea restar dos enteros.
