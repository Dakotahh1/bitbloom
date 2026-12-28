---
title: La piscina
difficulty: media
minutes: 30
tags:
  - inversión de dependencias
  - tiempo
summary: Controla pases que vencen, con un reloj que se puede adelantar.
hints:
  - Un pase recuerda en qué minuto partió. Lo que le queda es la duración menos lo que ha pasado desde entonces, y si se pasó, da negativo.
  - text: 'Pase necesita el reloj dos veces: al crearse, para saber cuándo partió, y al preguntarle cuánto le queda. Por eso lo guarda.'
    after: 2
  - text: Con un LinkedHashMap de nombre a pase, los vencidos salen solos en el orden en que entraron.
    after: 3
tests:
  - in: |-
      2
      entra Ana 60
      pasan 20
      entra Luis 30
      entra Sol 45
      pasan 35
      vencidos
      sale Luis
      entra Sol 45
      pasan 5
      vencidos
      sale Ana
      pasan 1
      sale Sol
    out: |
      Ana entra
      Luis entra
      No hay cupo para Sol
      Vencidos: Luis
      Luis se pasó por 5 min
      Sol entra
      Vencidos: ninguno
      A Ana le quedaban 0 min
      A Sol le quedaban 39 min
  - in: |-
      1
      vencidos
      entra Eva 10
      pasan 11
      vencidos
      sale Eva
      vencidos
    out: |
      Vencidos: ninguno
      Eva entra
      Vencidos: Eva
      Eva se pasó por 1 min
      Vencidos: ninguno
  - in: |-
      3
      pasan 100
      entra A 30
      pasan 10
      entra B 10
      entra C 5
      entra D 5
      pasan 15
      vencidos
      sale C
      entra D 1
      sale A
      pasan 2
      vencidos
      sale D
      sale B
    hidden: true
    out: |
      A entra
      B entra
      C entra
      No hay cupo para D
      Vencidos: B, C
      C se pasó por 10 min
      D entra
      A A le quedaban 5 min
      Vencidos: B, D
      D se pasó por 1 min
      B se pasó por 7 min
---

En una piscina se entra con un pase que dura cierta cantidad de minutos. Escribe el sistema que controla el cupo y los pases vencidos.

Probarlo con la hora de verdad obligaría a esperar una hora. Por eso el tiempo se recibe desde afuera, con la interfaz `Reloj`:

```uml
class Piscina
  + Piscina(cupo: int, r: Reloj)
  + entrar(nombre: String, minutos: int): boolean
  + salir(nombre: String): int
  + vencidos(): ArrayList<String>

interface Reloj
  + minutos(): int

class Pase
  + Pase(duracion: int, r: Reloj)
  + restante(): int

Piscina --> "1" Reloj
Piscina *-- "0..*" Pase
Pase --> "1" Reloj
fila: Piscina
fila: Pase Reloj
```

- `Reloj.minutos()` dice cuántos minutos han pasado desde un momento cualquiera. No supongas que parte en 0.
- `Pase.restante` dice cuántos minutos le quedan. Si ya venció, es negativo.
- `entrar` devuelve `false` si no queda cupo. `salir` devuelve lo que le quedaba al pase, y deja el cupo libre.
- `vencidos` entrega los nombres de quienes siguen adentro con un pase vencido, en el orden en que entraron. Con 0 minutos restantes todavía no vence.

`Main` ya está escrito. Usa un reloj de prueba que avanza con la orden `pasan`. La primera línea es el cupo. Con esta entrada:

```text
2
entra Ana 60
pasan 20
entra Luis 30
entra Sol 45
pasan 35
vencidos
sale Luis
entra Sol 45
pasan 5
vencidos
sale Ana
pasan 1
sale Sol
```

la salida es:

```output
Ana entra
Luis entra
No hay cupo para Sol
Vencidos: Luis
Luis se pasó por 5 min
Sol entra
Vencidos: ninguno
A Ana le quedaban 0 min
A Sol le quedaban 39 min
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.*;

interface Reloj {
    int minutos();
}

class Pase {

}

class Piscina {

}

class RelojDePrueba implements Reloj {
    private int minutos = 480;

    public void avanzar(int cuantos) {
        minutos += cuantos;
    }

    @Override
    public int minutos() {
        return minutos;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        RelojDePrueba reloj = new RelojDePrueba();
        Piscina piscina = new Piscina(Integer.parseInt(lector.readLine()), reloj);
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("pasan")) {
                reloj.avanzar(Integer.parseInt(p[1]));
            } else if (p[0].equals("entra")) {
                boolean pudo = piscina.entrar(p[1], Integer.parseInt(p[2]));
                System.out.println(pudo ? p[1] + " entra" : "No hay cupo para " + p[1]);
            } else if (p[0].equals("sale")) {
                int restante = piscina.salir(p[1]);
                if (restante < 0) {
                    System.out.println(p[1] + " se pasó por " + -restante + " min");
                } else {
                    System.out.println("A " + p[1] + " le quedaban " + restante + " min");
                }
            } else {
                ArrayList<String> vencidos = piscina.vencidos();
                System.out.println("Vencidos: " + (vencidos.isEmpty() ? "ninguno" : String.join(", ", vencidos)));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

interface Reloj {
    int minutos();
}

class Pase {
    private int duracion;
    private int inicio;
    private Reloj reloj;

    public Pase(int duracion, Reloj reloj) {
        this.duracion = duracion;
        this.reloj = reloj;
        inicio = reloj.minutos();
    }

    public int restante() {
        return duracion - (reloj.minutos() - inicio);
    }
}

class Piscina {
    private int cupo;
    private Reloj reloj;
    private LinkedHashMap<String, Pase> adentro = new LinkedHashMap<>();

    public Piscina(int cupo, Reloj reloj) {
        this.cupo = cupo;
        this.reloj = reloj;
    }

    public boolean entrar(String nombre, int minutos) {
        if (adentro.size() == cupo) {
            return false;
        }
        adentro.put(nombre, new Pase(minutos, reloj));
        return true;
    }

    public int salir(String nombre) {
        return adentro.remove(nombre).restante();
    }

    public ArrayList<String> vencidos() {
        ArrayList<String> nombres = new ArrayList<>();
        for (String nombre : adentro.keySet()) {
            if (adentro.get(nombre).restante() < 0) {
                nombres.add(nombre);
            }
        }
        return nombres;
    }
}

class RelojDePrueba implements Reloj {
    private int minutos = 480;

    public void avanzar(int cuantos) {
        minutos += cuantos;
    }

    @Override
    public int minutos() {
        return minutos;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        RelojDePrueba reloj = new RelojDePrueba();
        Piscina piscina = new Piscina(Integer.parseInt(lector.readLine()), reloj);
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("pasan")) {
                reloj.avanzar(Integer.parseInt(p[1]));
            } else if (p[0].equals("entra")) {
                boolean pudo = piscina.entrar(p[1], Integer.parseInt(p[2]));
                System.out.println(pudo ? p[1] + " entra" : "No hay cupo para " + p[1]);
            } else if (p[0].equals("sale")) {
                int restante = piscina.salir(p[1]);
                if (restante < 0) {
                    System.out.println(p[1] + " se pasó por " + -restante + " min");
                } else {
                    System.out.println("A " + p[1] + " le quedaban " + restante + " min");
                }
            } else {
                ArrayList<String> vencidos = piscina.vencidos();
                System.out.println("Vencidos: " + (vencidos.isEmpty() ? "ninguno" : String.join(", ", vencidos)));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
El reloj de verdad es una clase de una línea, y es lo único que habría que agregar para usar el programa en la piscina:

```java
class RelojDelComputador implements Reloj {
    @Override
    public int minutos() {
        return (int) (System.currentTimeMillis() / 60000);
    }
}
```

`Pase` no guarda cuánto le queda, sino cuándo partió, y lo calcula cada vez. Así no hay que recorrer los pases cada minuto para actualizarlos.

<!-- pasos -->
1. El pase guarda su duración y los minutos que marcaba el reloj cuando se creó.
2. Lo que le queda es la duración menos lo que ha pasado desde entonces.
3. La piscina guarda quién está adentro con su pase, en orden de entrada.
4. Entrar revisa el cupo antes de crear el pase.
5. Salir saca a la persona y entrega lo que le quedaba.
6. Para los vencidos, recorre a los que están y junta a los que tienen menos de cero.

<!-- ojo -->
El reloj no parte en cero, así que un solo valor no dice nada: hay que comparar dos momentos.
