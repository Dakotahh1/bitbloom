---
title: Las colmenas del apiario
difficulty: facil
minutes: 12
tags:
  - Object
  - cast
summary: Guarda colmenas en una colección de Object y encuentra la que más miel dio.
forbid:
  - listas
  - mapas
hints:
  - ver(i) entrega un Object. Guárdalo en una variable con Colmena c = (Colmena) colmenas.ver(i); y trabaja con ella.
  - text: Escribe primero buscar. Con ella, agregar y cosechar son dos o tres líneas cada uno.
    after: 2
  - text: En mejor, parte con null y reemplázala cuando sea null o cuando la actual tenga más kilos.
    after: 3
tests:
  - in: |-
      mejor
      colmena C1
      colmena C2
      colmena C1
      cosechar C2 7
      cosechar C1 4
      cosechar C9 3
      mejor
      cosechar C1 5
      mejor
      fin
    out: |
      Sin colmenas
      C1 agregada
      C2 agregada
      C1 ya existe
      C2 lleva 7 kg
      C1 lleva 4 kg
      No existe C9
      La mejor es C2 con 7 kg
      C1 lleva 9 kg
      La mejor es C1 con 9 kg
  - in: |-
      colmena A
      colmena B
      mejor
      cosechar B 2
      cosechar A 2
      mejor
      fin
    out: |
      A agregada
      B agregada
      La mejor es A con 0 kg
      B lleva 2 kg
      A lleva 2 kg
      La mejor es A con 2 kg
  - in: |-
      colmena R1
      colmena R2
      colmena R3
      cosechar R3 12
      cosechar R2 11
      cosechar R3 1
      colmena R3
      mejor
      cosechar R4 1
      fin
    hidden: true
    out: |
      R1 agregada
      R2 agregada
      R3 agregada
      R3 lleva 12 kg
      R2 lleva 11 kg
      R3 lleva 13 kg
      R3 ya existe
      La mejor es R3 con 13 kg
      No existe R4
---

Un apiario anota cuántos kilos de miel da cada colmena. La clase `Colmena` ya está escrita. Completa la clase `Apiario`, que guarda sus colmenas en una `Bolsa`, una colección que ya existe:

| `Bolsa` | Qué hace |
| --- | --- |
| `void meter(Object o)` | agrega el objeto al final |
| `Object ver(int i)` | entrega el de la posición `i`, contando desde 0 |
| `Object sacar(int i)` | saca y entrega el de la posición `i`; los que siguen se corren |
| `int cuantos()` | cuántos objetos hay |

Los métodos de `Apiario` son:

- `boolean agregar(Colmena c)`: la agrega y devuelve `true`. Si ya hay una con ese código, no hace nada y devuelve `false`.
- `Colmena buscar(String codigo)`: devuelve la colmena, o `null` si no existe.
- `boolean cosechar(String codigo, int kilos)`: suma los kilos a esa colmena. Devuelve `false` si no existe.
- `Colmena mejor()`: devuelve la que lleva más kilos. Si hay empate, la que se agregó antes. Si no hay colmenas, `null`.

`Main` ya está escrito: lee órdenes hasta `fin` y muestra lo que responde tu clase. Con esta entrada:

```text
mejor
colmena C1
colmena C2
colmena C1
cosechar C2 7
cosechar C1 4
cosechar C9 3
mejor
cosechar C1 5
mejor
fin
```

la salida es:

```output
Sin colmenas
C1 agregada
C2 agregada
C1 ya existe
C2 lleva 7 kg
C1 lleva 4 kg
No existe C9
La mejor es C2 con 7 kg
C1 lleva 9 kg
La mejor es C1 con 9 kg
```

<!-- plantilla -->
```java
import java.io.*;

class Colmena {
    private String codigo;
    private int kilos;

    public Colmena(String codigo) {
        this.codigo = codigo;
    }

    public String getCodigo() {
        return codigo;
    }

    public int getKilos() {
        return kilos;
    }

    public void cosechar(int kilos) {
        this.kilos += kilos;
    }
}

class Apiario {
    private Bolsa colmenas = new Bolsa();

    public boolean agregar(Colmena c) {
        return false;
    }

    public Colmena buscar(String codigo) {
        return null;
    }

    public boolean cosechar(String codigo, int kilos) {
        return false;
    }

    public Colmena mejor() {
        return null;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Apiario apiario = new Apiario();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("colmena")) {
                boolean nueva = apiario.agregar(new Colmena(p[1]));
                System.out.println(p[1] + (nueva ? " agregada" : " ya existe"));
            } else if (p[0].equals("cosechar")) {
                if (apiario.cosechar(p[1], Integer.parseInt(p[2]))) {
                    System.out.println(p[1] + " lleva " + apiario.buscar(p[1]).getKilos() + " kg");
                } else {
                    System.out.println("No existe " + p[1]);
                }
            } else {
                Colmena c = apiario.mejor();
                System.out.println(c == null ? "Sin colmenas" : "La mejor es " + c.getCodigo() + " con " + c.getKilos() + " kg");
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Colmena {
    private String codigo;
    private int kilos;

    public Colmena(String codigo) {
        this.codigo = codigo;
    }

    public String getCodigo() {
        return codigo;
    }

    public int getKilos() {
        return kilos;
    }

    public void cosechar(int kilos) {
        this.kilos += kilos;
    }
}

class Apiario {
    private Bolsa colmenas = new Bolsa();

    public boolean agregar(Colmena c) {
        if (buscar(c.getCodigo()) != null) {
            return false;
        }
        colmenas.meter(c);
        return true;
    }

    public Colmena buscar(String codigo) {
        for (int i = 0; i < colmenas.cuantos(); i++) {
            Colmena c = (Colmena) colmenas.ver(i);
            if (c.getCodigo().equals(codigo)) {
                return c;
            }
        }
        return null;
    }

    public boolean cosechar(String codigo, int kilos) {
        Colmena c = buscar(codigo);
        if (c == null) {
            return false;
        }
        c.cosechar(kilos);
        return true;
    }

    public Colmena mejor() {
        Colmena mejor = null;
        for (int i = 0; i < colmenas.cuantos(); i++) {
            Colmena c = (Colmena) colmenas.ver(i);
            if (mejor == null || c.getKilos() > mejor.getKilos()) {
                mejor = c;
            }
        }
        return mejor;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Apiario apiario = new Apiario();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("colmena")) {
                boolean nueva = apiario.agregar(new Colmena(p[1]));
                System.out.println(p[1] + (nueva ? " agregada" : " ya existe"));
            } else if (p[0].equals("cosechar")) {
                if (apiario.cosechar(p[1], Integer.parseInt(p[2]))) {
                    System.out.println(p[1] + " lleva " + apiario.buscar(p[1]).getKilos() + " kg");
                } else {
                    System.out.println("No existe " + p[1]);
                }
            } else {
                Colmena c = apiario.mejor();
                System.out.println(c == null ? "Sin colmenas" : "La mejor es " + c.getCodigo() + " con " + c.getKilos() + " kg");
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`cosechar` cambia la colmena que entregó `buscar`, y no hay que volver a meterla en la bolsa: la bolsa y la variable apuntan al mismo objeto. En `mejor`, la condición `mejor == null ||` hace que la primera colmena entre siempre, y como la comparación es `>`, un empate deja a la que ya estaba. Partir con un máximo de 0 en vez de `null` fallaría cuando ninguna ha dado miel.

<!-- pasos -->
1. Escribe primero la búsqueda: recorre la bolsa y entrega la colmena con ese código, o null al final.
2. Agregar la usa: si ya existe, responde que no. Si no, la mete.
3. Cosechar también: si la encuentra, le suma los kilos.
4. Para la mejor, parte sin ninguna y quédate con cada una que lleve más kilos que la que tienes.

<!-- ojo -->
Lo que sacas de la bolsa llega como Object. Hay que decirle a Java que es una Colmena.
