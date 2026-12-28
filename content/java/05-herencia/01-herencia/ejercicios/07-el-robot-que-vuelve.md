---
title: El robot que vuelve
difficulty: dificil
minutes: 35
tags:
  - protected
  - super
  - Stack
summary: Agrega memoria y límites a un robot, en dos niveles de herencia.
hints:
  - Antes de cada movimiento guarda x, y y rumbo, por ejemplo en un arreglo de tres enteros dentro de un Stack<int[]>. Deshacer es sacar el último y copiarlo de vuelta.
  - text: 'RobotConMemoria sobrescribe avanzar y girar: guarda y después llama a super. Así no repite cómo se mueve un robot.'
    after: 2
  - text: 'RobotEnSala no guarda nada. Calcula cuántos pasos caben hasta la pared según el rumbo y llama a super.avanzar con ese número: la memoria queda al día sola.'
    after: 3
tests:
  - in: |-
      5 4
      avanzar 3
      girar
      avanzar 9
      estado
      deshacer 1
      estado
      deshacer 2
      estado
      deshacer 5
    out: |
      (4, 3) al este
      Deshizo 1
      (0, 3) al este
      Deshizo 2
      (0, 0) al norte
      Deshizo 0
  - in: |-
      3 3
      girar
      girar
      avanzar 2
      estado
      avanzar 1
      deshacer 3
      estado
    out: |
      (0, 0) al sur
      Deshizo 3
      (0, 0) al este
  - in: |-
      10 2
      avanzar 1
      avanzar 1
      girar
      avanzar 4
      girar
      girar
      avanzar 3
      estado
      deshacer 1
      estado
      girar
      avanzar 5
      girar
      avanzar 20
      girar
      avanzar 1
      estado
      deshacer 100
      estado
      girar
      estado
    hidden: true
    out: |
      (1, 1) al oeste
      Deshizo 1
      (4, 1) al oeste
      (9, 0) al sur
      Deshizo 12
      (0, 0) al norte
      (0, 0) al este
---

`Robot` ya está escrito. Parte en (0, 0) mirando al norte, y sus tres atributos son `protected` para que las subclases los puedan usar:

```uml
class Robot
  # x: int
  # y: int
  # rumbo: int
  + avanzar(pasos: int)
  + girar()
  + toString(): String

class RobotConMemoria
  + avanzar(pasos: int)
  + girar()
  + deshacer(veces: int): int

class RobotEnSala
  - ancho: int
  - alto: int
  + RobotEnSala(ancho: int, alto: int)
  + avanzar(pasos: int)

Robot <|-- RobotConMemoria
RobotConMemoria <|-- RobotEnSala
```

- `RobotConMemoria` recuerda todos sus movimientos. `deshacer` vuelve atrás esa cantidad de movimientos, o todos si hay menos, y devuelve cuántos deshizo. Un avance o un giro es un movimiento.
- `RobotEnSala` se mueve en una sala con `ancho` casillas en x y `alto` en y, numeradas desde 0. Si un avance llega a la pared, se queda en la última casilla. Un avance que no lo mueve también cuenta como movimiento.

`Main` lee el ancho y el alto de la sala, y después las órdenes. Con esta entrada:

```text
5 4
avanzar 3
girar
avanzar 9
estado
deshacer 1
estado
deshacer 2
estado
deshacer 5
```

la salida es:

```output
(4, 3) al este
Deshizo 1
(0, 3) al este
Deshizo 2
(0, 0) al norte
Deshizo 0
```

En la sala de 5 por 4, el segundo avance pedía 9 pasos y solo cabían 4.

<!-- plantilla -->
```java
import java.io.*;
import java.util.Stack;

class Robot {
    protected int x;
    protected int y;
    protected int rumbo;

    public void avanzar(int pasos) {
        if (rumbo == 0) {
            y += pasos;
        } else if (rumbo == 1) {
            x += pasos;
        } else if (rumbo == 2) {
            y -= pasos;
        } else {
            x -= pasos;
        }
    }

    /** Gira a la derecha un cuarto de vuelta. */
    public void girar() {
        rumbo = (rumbo + 1) % 4;
    }

    @Override
    public String toString() {
        String[] nombres = {"norte", "este", "sur", "oeste"};
        return "(" + x + ", " + y + ") al " + nombres[rumbo];
    }
}

class RobotConMemoria extends Robot {

}

class RobotEnSala extends RobotConMemoria {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String[] sala = lector.readLine().split(" ");
        RobotEnSala robot = new RobotEnSala(Integer.parseInt(sala[0]), Integer.parseInt(sala[1]));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("avanzar")) {
                robot.avanzar(Integer.parseInt(p[1]));
            } else if (p[0].equals("girar")) {
                robot.girar();
            } else if (p[0].equals("deshacer")) {
                System.out.println("Deshizo " + robot.deshacer(Integer.parseInt(p[1])));
            } else {
                System.out.println(robot);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.Stack;

class Robot {
    protected int x;
    protected int y;
    protected int rumbo;

    public void avanzar(int pasos) {
        if (rumbo == 0) {
            y += pasos;
        } else if (rumbo == 1) {
            x += pasos;
        } else if (rumbo == 2) {
            y -= pasos;
        } else {
            x -= pasos;
        }
    }

    /** Gira a la derecha un cuarto de vuelta. */
    public void girar() {
        rumbo = (rumbo + 1) % 4;
    }

    @Override
    public String toString() {
        String[] nombres = {"norte", "este", "sur", "oeste"};
        return "(" + x + ", " + y + ") al " + nombres[rumbo];
    }
}

class RobotConMemoria extends Robot {
    private Stack<int[]> pasado = new Stack<>();

    private void recordar() {
        int[] ahora = {x, y, rumbo};
        pasado.push(ahora);
    }

    @Override
    public void avanzar(int pasos) {
        recordar();
        super.avanzar(pasos);
    }

    @Override
    public void girar() {
        recordar();
        super.girar();
    }

    public int deshacer(int veces) {
        int hechos = 0;
        while (hechos < veces && !pasado.isEmpty()) {
            int[] antes = pasado.pop();
            x = antes[0];
            y = antes[1];
            rumbo = antes[2];
            hechos++;
        }
        return hechos;
    }
}

class RobotEnSala extends RobotConMemoria {
    private int ancho;
    private int alto;

    public RobotEnSala(int ancho, int alto) {
        this.ancho = ancho;
        this.alto = alto;
    }

    private int hastaLaPared() {
        if (rumbo == 0) {
            return alto - 1 - y;
        }
        if (rumbo == 1) {
            return ancho - 1 - x;
        }
        return rumbo == 2 ? y : x;
    }

    @Override
    public void avanzar(int pasos) {
        super.avanzar(Math.min(pasos, hastaLaPared()));
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String[] sala = lector.readLine().split(" ");
        RobotEnSala robot = new RobotEnSala(Integer.parseInt(sala[0]), Integer.parseInt(sala[1]));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("avanzar")) {
                robot.avanzar(Integer.parseInt(p[1]));
            } else if (p[0].equals("girar")) {
                robot.girar();
            } else if (p[0].equals("deshacer")) {
                System.out.println("Deshizo " + robot.deshacer(Integer.parseInt(p[1])));
            } else {
                System.out.println(robot);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Cada nivel resuelve una sola cosa: `Robot` sabe moverse, `RobotConMemoria` recuerda y `RobotEnSala` cuida las paredes. Un avance en la sala baja por los tres: el de la sala recorta los pasos, el de la memoria guarda el estado y el del robot mueve. `deshacer` necesita escribir `x`, `y` y `rumbo`, y por eso son `protected`; la pila, en cambio, es `private`, porque nadie más tiene que tocarla.

<!-- pasos -->
1. Antes de cada movimiento, el robot con memoria guarda dónde está y hacia dónde mira. Después deja que se mueva su superclase.
2. Esos recuerdos van en una pila: el último que entra es el primero que se deshace.
3. Deshacer saca uno y vuelve a poner sus tres valores, mientras falten veces y queden recuerdos.
4. El de la sala calcula cuántos pasos hay hasta la pared, según el rumbo.
5. Después avanza lo pedido o lo que cabe, lo que sea menor, con la versión de su superclase.

<!-- ojo -->
Un avance contra la pared no lo mueve, pero cuenta como movimiento.
