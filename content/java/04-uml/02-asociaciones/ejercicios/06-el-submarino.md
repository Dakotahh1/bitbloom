---
title: El submarino
difficulty: media
minutes: 30
tags:
  - composición
summary: Arma un submarino con sus partes, que nadie más puede tocar.
hints:
  - Submarino crea sus dos tanques y su motor en sus atributos o en el constructor. Tanque proa y Tanque popa son dos objetos de la misma clase.
  - text: Haz que llenar y vaciar devuelvan los litros que de verdad se movieron. Con eso inclinar no pierde agua.
    after: 2
  - text: En inclinar, saca de un tanque, pasa al otro lo que salió, y devuelve al primero lo que no cupo.
    after: 3
tests:
  - in: |-
      Delfin 100
      estado
      bajar 60
      estado
      inclinar 20
      estado
      avanzar 10
      bajar 200
      avanzar 30
      estado
      subir
      avanzar 30
      estado
    out: |
      Delfin: 0 m, proa 0 L, popa 0 L, batería 100
      Delfin: 30 m, proa 30 L, popa 30 L, batería 100
      Delfin: 30 m, proa 50 L, popa 10 L, batería 100
      Avanzó 10 min
      No alcanza la batería
      Delfin: 100 m, proa 100 L, popa 100 L, batería 70
      Avanzó 30 min
      Delfin: 0 m, proa 0 L, popa 0 L, batería 40
  - in: |-
      Orca 30
      bajar 5
      estado
      inclinar -10
      estado
      avanzar 10
      avanzar 1
    out: |
      Orca: 2 m, proa 2 L, popa 3 L, batería 30
      Orca: 2 m, proa 0 L, popa 5 L, batería 30
      Avanzó 10 min
      No alcanza la batería
  - in: |-
      Raya 9
      bajar 180
      inclinar 15
      estado
      inclinar -300
      estado
      avanzar 4
      avanzar 3
      subir
      avanzar 0
      inclinar 10
      bajar 1
      estado
    hidden: true
    out: |
      Raya: 90 m, proa 100 L, popa 80 L, batería 9
      Raya: 90 m, proa 80 L, popa 100 L, batería 9
      No alcanza la batería
      Avanzó 3 min
      Avanzó 0 min
      Raya: 0 m, proa 0 L, popa 1 L, batería 0
---

Un submarino baja llenando de agua sus dos tanques, uno adelante (la proa) y otro atrás (la popa):

```uml
class Motor
  - bateria: int
  + Motor(bateria: int)
  + usar(cantidad: int): boolean
  + getBateria(): int

class Submarino
  - nombre: String
  + Submarino(nombre: String, bateria: int)
  + bajar(litros: int)
  + subir()
  + inclinar(litros: int)
  + avanzar(minutos: int): boolean
  + toString(): String

class Tanque
  - CAPACIDAD: int = 100 {static}
  - litros: int
  + llenar(cantidad: int): int
  + vaciar(cantidad: int): int
  + getLitros(): int

Submarino *-- "1" Motor
Submarino *-- "1 proa" Tanque
Submarino *-- "1 popa" Tanque
```

- `Tanque`: `llenar` agrega agua sin pasar de 100 litros y `vaciar` saca sin bajar de 0. Las dos devuelven los litros que se movieron. Un tanque nuevo está vacío.
- `Motor`: `usar` gasta esa cantidad de batería y devuelve `true`. Si no alcanza, no gasta nada y devuelve `false`.
- `bajar` echa la mitad de los litros en la proa y el resto en la popa. Si son impares, el que sobra va a la popa. Lo que no cabe se pierde.
- `subir` vacía los dos tanques.
- `inclinar` pasa litros de la popa a la proa, o al revés si el número es negativo. Pasa los que haya y los que quepan, sin perder agua.
- `avanzar` gasta 1 de batería por minuto en la superficie, y 3 si hay agua en algún tanque.
- `toString` muestra la profundidad, que es la mitad del total de litros: `Delfin: 30 m, proa 50 L, popa 10 L, batería 100`.

`Submarino` no entrega sus tanques ni su motor: todo se le pide a él. `Main` lee su nombre y su batería, y después las órdenes. Con esta entrada:

```text
Delfin 100
estado
bajar 60
estado
inclinar 20
estado
avanzar 10
bajar 200
avanzar 30
estado
subir
avanzar 30
estado
```

la salida es:

```output
Delfin: 0 m, proa 0 L, popa 0 L, batería 100
Delfin: 30 m, proa 30 L, popa 30 L, batería 100
Delfin: 30 m, proa 50 L, popa 10 L, batería 100
Avanzó 10 min
No alcanza la batería
Delfin: 100 m, proa 100 L, popa 100 L, batería 70
Avanzó 30 min
Delfin: 0 m, proa 0 L, popa 0 L, batería 40
```

<!-- plantilla -->
```java
import java.io.*;

class Motor {

}

class Tanque {

}

class Submarino {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String[] datos = lector.readLine().split(" ");
        Submarino s = new Submarino(datos[0], Integer.parseInt(datos[1]));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("bajar")) {
                s.bajar(Integer.parseInt(p[1]));
            } else if (p[0].equals("subir")) {
                s.subir();
            } else if (p[0].equals("inclinar")) {
                s.inclinar(Integer.parseInt(p[1]));
            } else if (p[0].equals("avanzar")) {
                boolean pudo = s.avanzar(Integer.parseInt(p[1]));
                System.out.println(pudo ? "Avanzó " + p[1] + " min" : "No alcanza la batería");
            } else {
                System.out.println(s);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Motor {
    private int bateria;

    public Motor(int bateria) {
        this.bateria = bateria;
    }

    public boolean usar(int cantidad) {
        if (cantidad > bateria) {
            return false;
        }
        bateria -= cantidad;
        return true;
    }

    public int getBateria() {
        return bateria;
    }
}

class Tanque {
    private static final int CAPACIDAD = 100;

    private int litros;

    public int llenar(int cantidad) {
        int entra = Math.min(cantidad, CAPACIDAD - litros);
        litros += entra;
        return entra;
    }

    public int vaciar(int cantidad) {
        int sale = Math.min(cantidad, litros);
        litros -= sale;
        return sale;
    }

    public int getLitros() {
        return litros;
    }
}

class Submarino {
    private String nombre;
    private Motor motor;
    private Tanque proa = new Tanque();
    private Tanque popa = new Tanque();

    public Submarino(String nombre, int bateria) {
        this.nombre = nombre;
        motor = new Motor(bateria);
    }

    public void bajar(int litros) {
        proa.llenar(litros / 2);
        popa.llenar(litros - litros / 2);
    }

    public void subir() {
        proa.vaciar(proa.getLitros());
        popa.vaciar(popa.getLitros());
    }

    public void inclinar(int litros) {
        if (litros >= 0) {
            pasar(popa, proa, litros);
        } else {
            pasar(proa, popa, -litros);
        }
    }

    private static void pasar(Tanque desde, Tanque hasta, int litros) {
        int salio = desde.vaciar(litros);
        int entro = hasta.llenar(salio);
        desde.llenar(salio - entro);
    }

    private int agua() {
        return proa.getLitros() + popa.getLitros();
    }

    public boolean avanzar(int minutos) {
        return motor.usar(agua() > 0 ? 3 * minutos : minutos);
    }

    @Override
    public String toString() {
        return nombre + ": " + agua() / 2 + " m, proa " + proa.getLitros() + " L, popa " + popa.getLitros()
                + " L, batería " + motor.getBateria();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String[] datos = lector.readLine().split(" ");
        Submarino s = new Submarino(datos[0], Integer.parseInt(datos[1]));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("bajar")) {
                s.bajar(Integer.parseInt(p[1]));
            } else if (p[0].equals("subir")) {
                s.subir();
            } else if (p[0].equals("inclinar")) {
                s.inclinar(Integer.parseInt(p[1]));
            } else if (p[0].equals("avanzar")) {
                boolean pudo = s.avanzar(Integer.parseInt(p[1]));
                System.out.println(pudo ? "Avanzó " + p[1] + " min" : "No alcanza la batería");
            } else {
                System.out.println(s);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Los tres rombos rellenos se convierten en tres atributos que `Submarino` crea él mismo. Los dos roles, `proa` y `popa`, son dos objetos distintos de la misma clase, y `pasar` recibe cuál es cuál para no escribir el movimiento dos veces. Como nadie recibe los tanques, la regla de que inclinar no pierde agua no se puede romper desde afuera.

<!-- pasos -->
1. El tanque mueve lo que puede: al llenar, hasta que no quepa más, y al vaciar, hasta que se acabe. Siempre responde cuánto movió.
2. El motor gasta solo si alcanza, y responde si pudo.
3. El submarino crea sus dos tanques y su motor. Al bajar, reparte los litros entre los dos.
4. Al inclinar, saca del tanque de origen, echa en el otro y devuelve lo que no cupo.
5. Al avanzar, cada minuto cuesta uno, o tres si hay agua en algún tanque.

<!-- ojo -->
Si los litros son impares, la proa recibe menos. Y si son negativos al inclinar, el agua va hacia el otro lado.
