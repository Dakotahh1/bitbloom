---
title: Un tablero con sorpresas
difficulty: media
minutes: 35
tags:
  - abierto-cerrado
  - polimorfismo
summary: Inventa las casillas de un juego que no necesita saber cuáles son.
hints:
  - 'Lee primero Juego.mover: llama a caer cuando alguien llega a una casilla especial, y agrega al mensaje el texto que devuelve.'
  - text: 'Cada casilla es una clase con lo que necesita en sus atributos: el destino del salto o los turnos del pozo. El resto lo hacen los métodos de Jugador.'
    after: 2
  - text: En Cambio, guarda los dos lugares antes de mover a nadie. Si el primero es el mismo jugador, no hay nada que cambiar.
    after: 3
tests:
  - in: |-
      20
      salto 3 11
      pozo 5 1
      otra 8
      cambio 7
      ---
      Ana Luis Sol
      3 5 2 5 6 4 4 1
    out: |
      Ana llega a 3, salta a 11
      Luis llega a 5, pierde turnos: 1
      Sol llega a 2
      Ana llega a 16
      Sol llega a 8, juega otra vez
      Sol llega a 12
      Ana llega a 20
      Gana Ana
  - in: |-
      10
      cambio 4
      salto 9 1
      ---
      Teo Mia
      6 4 5 3
    out: |
      Teo llega a 6
      Mia llega a 4, cambia con Teo
      Teo llega a 9, salta a 1
      Mia llega a 9, salta a 1
      Se acabaron los dados
  - in: |-
      12
      cambio 2
      otra 4
      otra 6
      pozo 10 2
      ---
      A B
      2 1 2 2 5 5 3 2 1 6 1 1
    hidden: true
    out: |
      A llega a 2, ya va primero
      B llega a 1
      A llega a 4, juega otra vez
      A llega a 6, juega otra vez
      A llega a 11
      B llega a 6, juega otra vez
      B llega a 9
      A se queda en 11
      B llega a 10, pierde turnos: 2
      A se queda en 11
      A llega a 12
      Gana A
  - in: |-
      6
      salto 5 6
      ---
      A B C
      5 6 1
    hidden: true
    out: |
      A llega a 5, salta a 6
      Gana A
---

En este juego de tablero se avanza con un dado y gana quien llega justo a la meta. Algunas casillas tienen sorpresas. `Juego` y `Jugador` ya están escritas y **cerradas**: funcionan con cualquier casilla que cumpla la interfaz `Casilla`, que todavía no existe.

Escribe la interfaz y las cuatro casillas:

```uml
interface Casilla
  + caer(j: Jugador, juego: Juego): String

class Salto
class Pozo
class OtraVez
class Cambio

Casilla <|.. Salto
Casilla <|.. Pozo
Casilla <|.. OtraVez
Casilla <|.. Cambio
```

`caer` le hace al jugador lo que corresponda y devuelve el texto que se muestra:

| Casilla | Qué hace | Texto |
| --- | --- | --- |
| `Salto` | lo lleva a otra casilla, sin efecto de llegada | `salta a 11` |
| `Pozo` | le hace perder turnos | `pierde turnos: 1` |
| `OtraVez` | le toca de nuevo | `juega otra vez` |
| `Cambio` | cambia de lugar con quien va primero | `cambia con Teo`, o `ya va primero` |

`Salto` y `Pozo` reciben su dato en el constructor. La entrada trae la meta, las casillas especiales, los jugadores y los dados. Con esta entrada:

```text
20
salto 3 11
pozo 5 1
otra 8
cambio 7
---
Ana Luis Sol
3 5 2 5 6 4 4 1
```

la salida es:

```output
Ana llega a 3, salta a 11
Luis llega a 5, pierde turnos: 1
Sol llega a 2
Ana llega a 16
Sol llega a 8, juega otra vez
Sol llega a 12
Ana llega a 20
Gana Ana
```

En la segunda ronda, Luis se salta su turno. Sol cae en la 8 y usa el dado siguiente, sin efecto en la 12.

<!-- plantilla -->
```java
import java.io.*;
import java.util.*;

class Jugador {
    private String nombre;
    private int lugar;
    private int castigo;
    private boolean repite;

    public Jugador(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public int getLugar() {
        return lugar;
    }

    public void irA(int lugar) {
        this.lugar = lugar;
    }

    public void perderTurnos(int cuantos) {
        castigo += cuantos;
    }

    public void repetir() {
        repite = true;
    }

    /** Si le toca saltarse este turno. Si es así, lo descuenta. */
    public boolean saltaTurno() {
        if (castigo == 0) {
            return false;
        }
        castigo--;
        return true;
    }

    /** Si tiene que jugar otra vez. Preguntarlo lo gasta. */
    public boolean juegaOtraVez() {
        boolean r = repite;
        repite = false;
        return r;
    }
}

/** Cerrada: no sabe qué casillas especiales existen. */
class Juego {
    private int meta;
    private HashMap<Integer, Casilla> especiales = new HashMap<>();
    private ArrayList<Jugador> jugadores = new ArrayList<>();

    public Juego(int meta) {
        this.meta = meta;
    }

    public void poner(int lugar, Casilla c) {
        especiales.put(lugar, c);
    }

    public void agregar(Jugador j) {
        jugadores.add(j);
    }

    /** Quien va más adelante. Si hay empate, quien se agregó primero. */
    public Jugador primero() {
        Jugador mejor = jugadores.get(0);
        for (Jugador j : jugadores) {
            if (j.getLugar() > mejor.getLugar()) {
                mejor = j;
            }
        }
        return mejor;
    }

    public void jugar(String[] dados) {
        int usados = 0;
        while (true) {
            for (Jugador j : jugadores) {
                if (j.saltaTurno()) {
                    continue;
                }
                do {
                    if (usados == dados.length) {
                        System.out.println("Se acabaron los dados");
                        return;
                    }
                    mover(j, Integer.parseInt(dados[usados]));
                    usados++;
                    if (j.getLugar() == meta) {
                        System.out.println("Gana " + j.getNombre());
                        return;
                    }
                } while (j.juegaOtraVez());
            }
        }
    }

    private void mover(Jugador j, int dado) {
        int destino = j.getLugar() + dado;
        if (destino > meta) {
            System.out.println(j.getNombre() + " se queda en " + j.getLugar());
            return;
        }
        j.irA(destino);
        Casilla c = especiales.get(destino);
        System.out.println(j.getNombre() + " llega a " + destino + (c == null ? "" : ", " + c.caer(j, this)));
    }
}

interface Casilla {

}

public class Main {
    static Casilla crear(String[] p) {
        switch (p[0]) {
            case "salto":
                return new Salto(Integer.parseInt(p[2]));
            case "pozo":
                return new Pozo(Integer.parseInt(p[2]));
            case "otra":
                return new OtraVez();
            default:
                return new Cambio();
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Juego juego = new Juego(Integer.parseInt(lector.readLine()));
        String linea = lector.readLine();
        while (!linea.equals("---")) {
            String[] p = linea.split(" ");
            juego.poner(Integer.parseInt(p[1]), crear(p));
            linea = lector.readLine();
        }
        for (String nombre : lector.readLine().split(" ")) {
            juego.agregar(new Jugador(nombre));
        }
        juego.jugar(lector.readLine().split(" "));
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Jugador {
    private String nombre;
    private int lugar;
    private int castigo;
    private boolean repite;

    public Jugador(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public int getLugar() {
        return lugar;
    }

    public void irA(int lugar) {
        this.lugar = lugar;
    }

    public void perderTurnos(int cuantos) {
        castigo += cuantos;
    }

    public void repetir() {
        repite = true;
    }

    /** Si le toca saltarse este turno. Si es así, lo descuenta. */
    public boolean saltaTurno() {
        if (castigo == 0) {
            return false;
        }
        castigo--;
        return true;
    }

    /** Si tiene que jugar otra vez. Preguntarlo lo gasta. */
    public boolean juegaOtraVez() {
        boolean r = repite;
        repite = false;
        return r;
    }
}

/** Cerrada: no sabe qué casillas especiales existen. */
class Juego {
    private int meta;
    private HashMap<Integer, Casilla> especiales = new HashMap<>();
    private ArrayList<Jugador> jugadores = new ArrayList<>();

    public Juego(int meta) {
        this.meta = meta;
    }

    public void poner(int lugar, Casilla c) {
        especiales.put(lugar, c);
    }

    public void agregar(Jugador j) {
        jugadores.add(j);
    }

    /** Quien va más adelante. Si hay empate, quien se agregó primero. */
    public Jugador primero() {
        Jugador mejor = jugadores.get(0);
        for (Jugador j : jugadores) {
            if (j.getLugar() > mejor.getLugar()) {
                mejor = j;
            }
        }
        return mejor;
    }

    public void jugar(String[] dados) {
        int usados = 0;
        while (true) {
            for (Jugador j : jugadores) {
                if (j.saltaTurno()) {
                    continue;
                }
                do {
                    if (usados == dados.length) {
                        System.out.println("Se acabaron los dados");
                        return;
                    }
                    mover(j, Integer.parseInt(dados[usados]));
                    usados++;
                    if (j.getLugar() == meta) {
                        System.out.println("Gana " + j.getNombre());
                        return;
                    }
                } while (j.juegaOtraVez());
            }
        }
    }

    private void mover(Jugador j, int dado) {
        int destino = j.getLugar() + dado;
        if (destino > meta) {
            System.out.println(j.getNombre() + " se queda en " + j.getLugar());
            return;
        }
        j.irA(destino);
        Casilla c = especiales.get(destino);
        System.out.println(j.getNombre() + " llega a " + destino + (c == null ? "" : ", " + c.caer(j, this)));
    }
}

interface Casilla {
    String caer(Jugador j, Juego juego);
}

class Salto implements Casilla {
    private int destino;

    public Salto(int destino) {
        this.destino = destino;
    }

    @Override
    public String caer(Jugador j, Juego juego) {
        j.irA(destino);
        return "salta a " + destino;
    }
}

class Pozo implements Casilla {
    private int turnos;

    public Pozo(int turnos) {
        this.turnos = turnos;
    }

    @Override
    public String caer(Jugador j, Juego juego) {
        j.perderTurnos(turnos);
        return "pierde turnos: " + turnos;
    }
}

class OtraVez implements Casilla {
    @Override
    public String caer(Jugador j, Juego juego) {
        j.repetir();
        return "juega otra vez";
    }
}

class Cambio implements Casilla {
    @Override
    public String caer(Jugador j, Juego juego) {
        Jugador primero = juego.primero();
        if (primero == j) {
            return "ya va primero";
        }
        int lugar = j.getLugar();
        j.irA(primero.getLugar());
        primero.irA(lugar);
        return "cambia con " + primero.getNombre();
    }
}

public class Main {
    static Casilla crear(String[] p) {
        switch (p[0]) {
            case "salto":
                return new Salto(Integer.parseInt(p[2]));
            case "pozo":
                return new Pozo(Integer.parseInt(p[2]));
            case "otra":
                return new OtraVez();
            default:
                return new Cambio();
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Juego juego = new Juego(Integer.parseInt(lector.readLine()));
        String linea = lector.readLine();
        while (!linea.equals("---")) {
            String[] p = linea.split(" ");
            juego.poner(Integer.parseInt(p[1]), crear(p));
            linea = lector.readLine();
        }
        for (String nombre : lector.readLine().split(" ")) {
            juego.agregar(new Jugador(nombre));
        }
        juego.jugar(lector.readLine().split(" "));
    }
}
```

<!-- explicacion -->
`Juego` nunca pregunta de qué tipo es una casilla. Le avisa que alguien llegó y ella decide, así que una casilla que devuelve a todos al inicio sería una clase nueva y una línea en `crear`. Recibir el `Juego` completo, aunque solo `Cambio` lo use, es el precio de tener un mismo método para todas. En `Cambio` hace falta guardar el lugar antes de mover: después del primer `irA`, el dato original ya no está.

<!-- pasos -->
1. La interfaz tiene el único método que Juego le pide a una casilla.
2. Cada casilla usa los métodos que ya tiene Jugador para hacer lo suyo, y entrega su texto.
3. Salto y Pozo guardan su número en el constructor.
4. Cambio le pregunta al juego quién va primero. Si es la misma persona, solo lo dice.
5. Si es otra, guarda uno de los dos lugares antes de cambiarlos.

<!-- ojo -->
Un salto lleva a otra casilla, pero la sorpresa de esa no se activa.

<!-- pregunta -->
```quiz
question: Ana va en la 3 y Luis, en la 9. Ana saca un 2 y cae en un Cambio. ¿Dónde quedan?
options:
  - Ana en la 9 y Luis en la 3
  - Ana en la 9 y Luis en la 5
  - Ana en la 5 y Luis en la 9
answer: 1
explain: Ana ya llegó a la 5, y desde ahí cambia de lugar con Luis.
```
