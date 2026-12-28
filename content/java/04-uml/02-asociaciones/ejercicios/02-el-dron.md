---
title: El dron
difficulty: facil
minutes: 15
tags:
  - 0..1
  - 'null'
summary: Programa una asociación 0..1, en la que el otro objeto puede no estar.
hints:
  - La batería es un atributo que puede ser null. Un dron nuevo no tiene, y no hay que hacer nada para que parta así.
  - text: En poner, guarda la batería anterior en una variable antes de reemplazarla, porque después ya no la podrás devolver.
    after: 2
  - text: 'sacar es casi lo mismo que poner: también devuelve la anterior, y lo que queda en su lugar es null.'
    after: 3
tests:
  - in: |-
      Halcon
      bateria B1 40
      bateria B2 100
      volar 10
      poner B1
      volar 15
      estado
      poner B2
      estado
      sacar
      sacar
      estado
    out: |
      Voló 0 min
      Entró B1 (40%)
      Voló 15 min
      Halcon con B1 (25%)
      Entró B2 (100%) y salió B1 (25%)
      Halcon con B2 (100%)
      Salió B2 (100%)
      No tenía batería
      Halcon sin batería
  - in: |-
      Mosca
      bateria A 5
      poner A
      volar 8
      estado
      poner A
    out: |
      Entró A (5%)
      Voló 5 min
      Mosca con A (0%)
      Entró A (0%) y salió A (0%)
  - in: |-
      Zumbido
      estado
      bateria X 20
      bateria Y 30
      poner X
      volar 20
      volar 1
      poner Y
      volar 29
      poner X
      sacar
      estado
      poner Y
      volar 3
      estado
    hidden: true
    out: |
      Zumbido sin batería
      Entró X (20%)
      Voló 20 min
      Voló 0 min
      Entró Y (30%) y salió X (0%)
      Voló 29 min
      Entró X (0%) y salió Y (1%)
      Salió X (0%)
      Zumbido sin batería
      Entró Y (1%)
      Voló 1 min
      Zumbido con Y (0%)
---

Un dron vuela con una batería, que se saca para cargarla o para cambiarla por otra:

```uml
class Dron
  - modelo: String
  + Dron(modelo: String)
  + poner(nueva: Bateria): Bateria
  + sacar(): Bateria
  + volar(minutos: int): int
  + toString(): String

class Bateria
  - codigo: String
  - carga: int
  + Bateria(codigo: String, carga: int)
  + gastar(cantidad: int): int
  + toString(): String

Dron "0..1" --> "0..1 bateria" Bateria
```

`Bateria` ya está escrita. Escribe `Dron`:

- Un dron nuevo no trae batería.
- `poner` le deja esa batería y devuelve la que tenía antes, o `null` si no tenía.
- `sacar` lo deja sin batería y devuelve la que tenía, o `null`.
- `volar` gasta 1 de carga por minuto y devuelve los minutos que voló, que son menos si la carga no alcanza. Sin batería son 0.
- `toString` devuelve `Halcon con B1 (25%)` o `Halcon sin batería`.

`Main` lee el modelo del dron y después las órdenes. Con esta entrada:

```text
Halcon
bateria B1 40
bateria B2 100
volar 10
poner B1
volar 15
estado
poner B2
estado
sacar
sacar
estado
```

la salida es:

```output
Voló 0 min
Entró B1 (40%)
Voló 15 min
Halcon con B1 (25%)
Entró B2 (100%) y salió B1 (25%)
Halcon con B2 (100%)
Salió B2 (100%)
No tenía batería
Halcon sin batería
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.HashMap;

class Bateria {
    private String codigo;
    private int carga;

    public Bateria(String codigo, int carga) {
        this.codigo = codigo;
        this.carga = carga;
    }

    /** Gasta esa cantidad, o lo que quede, y devuelve cuánto gastó. */
    public int gastar(int cantidad) {
        int gastado = Math.min(cantidad, carga);
        carga -= gastado;
        return gastado;
    }

    @Override
    public String toString() {
        return codigo + " (" + carga + "%)";
    }
}

class Dron {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        HashMap<String, Bateria> baterias = new HashMap<>();
        Dron dron = new Dron(lector.readLine());
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("bateria")) {
                baterias.put(p[1], new Bateria(p[1], Integer.parseInt(p[2])));
            } else if (p[0].equals("poner")) {
                Bateria nueva = baterias.get(p[1]);
                Bateria anterior = dron.poner(nueva);
                System.out.println("Entró " + nueva + (anterior == null ? "" : " y salió " + anterior));
            } else if (p[0].equals("sacar")) {
                Bateria anterior = dron.sacar();
                System.out.println(anterior == null ? "No tenía batería" : "Salió " + anterior);
            } else if (p[0].equals("volar")) {
                System.out.println("Voló " + dron.volar(Integer.parseInt(p[1])) + " min");
            } else {
                System.out.println(dron);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.HashMap;

class Bateria {
    private String codigo;
    private int carga;

    public Bateria(String codigo, int carga) {
        this.codigo = codigo;
        this.carga = carga;
    }

    /** Gasta esa cantidad, o lo que quede, y devuelve cuánto gastó. */
    public int gastar(int cantidad) {
        int gastado = Math.min(cantidad, carga);
        carga -= gastado;
        return gastado;
    }

    @Override
    public String toString() {
        return codigo + " (" + carga + "%)";
    }
}

class Dron {
    private String modelo;
    private Bateria bateria;

    public Dron(String modelo) {
        this.modelo = modelo;
    }

    public Bateria poner(Bateria nueva) {
        Bateria anterior = bateria;
        bateria = nueva;
        return anterior;
    }

    public Bateria sacar() {
        return poner(null);
    }

    public int volar(int minutos) {
        return bateria == null ? 0 : bateria.gastar(minutos);
    }

    @Override
    public String toString() {
        return modelo + (bateria == null ? " sin batería" : " con " + bateria);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        HashMap<String, Bateria> baterias = new HashMap<>();
        Dron dron = new Dron(lector.readLine());
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("bateria")) {
                baterias.put(p[1], new Bateria(p[1], Integer.parseInt(p[2])));
            } else if (p[0].equals("poner")) {
                Bateria nueva = baterias.get(p[1]);
                Bateria anterior = dron.poner(nueva);
                System.out.println("Entró " + nueva + (anterior == null ? "" : " y salió " + anterior));
            } else if (p[0].equals("sacar")) {
                Bateria anterior = dron.sacar();
                System.out.println(anterior == null ? "No tenía batería" : "Salió " + anterior);
            } else if (p[0].equals("volar")) {
                System.out.println("Voló " + dron.volar(Integer.parseInt(p[1])) + " min");
            } else {
                System.out.println(dron);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Un `0..1` se programa como un atributo que puede ser `null`, y cada método que lo use tiene que contemplar los dos casos. La batería que sale no se pierde: `Main` la sigue conociendo por su mapa, y conserva la carga con que salió porque siempre fue el mismo objeto. La flecha del diagrama va hacia `Bateria`, así que una batería no sabe en qué dron está.

<!-- pasos -->
1. Guarda el modelo y un atributo para la batería, que parte en null.
2. Al poner, recuerda la anterior en una variable, guarda la nueva y entrega la anterior.
3. Sacar es lo mismo que poner ninguna.
4. Al volar sin batería son cero minutos. Con batería, pídele que gaste y entrega lo que respondió.
5. El texto cambia según haya batería o no. La batería ya sabe mostrarse sola.

<!-- ojo -->
El dron no puede ver la carga de la batería. Solo puede pedirle cosas.
