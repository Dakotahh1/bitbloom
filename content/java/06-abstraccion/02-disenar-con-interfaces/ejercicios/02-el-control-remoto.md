---
title: El control remoto
difficulty: facil
minutes: 18
tags:
  - interface
  - polimorfismo
summary: Programa un control que maneja aparatos que no conoce.
hints:
  - La interfaz tiene un método, String apretar(), que cambia el aparato y devuelve cómo quedó.
  - text: Control guarda un Aparato por botón. Un HashMap<Integer, Aparato> hace justo eso, y conectar otro aparato en el mismo botón lo reemplaza.
    after: 2
  - text: 'La velocidad del ventilador pasa por 1, 2, 3 y vuelve a 0: (velocidad + 1) % 4.'
    after: 3
tests:
  - in: |-
      conectar 1 ampolleta
      conectar 2 ventilador
      conectar 3 timbre
      apretar 1
      apretar 2
      apretar 2
      apretar 1
      apretar 3
      apretar 4
    out: |
      Ampolleta encendida
      Ventilador en 1
      Ventilador en 2
      Ampolleta apagada
      Ding dong
      El botón 4 está libre
  - in: |-
      conectar 5 ventilador
      apretar 5
      apretar 5
      apretar 5
      apretar 5
      conectar 5 ampolleta
      apretar 5
    out: |
      Ventilador en 1
      Ventilador en 2
      Ventilador en 3
      Ventilador apagado
      Ampolleta encendida
  - in: |-
      apretar 1
      conectar 1 ampolleta
      conectar 2 ampolleta
      apretar 1
      apretar 2
      apretar 1
      conectar 1 ampolleta
      apretar 1
      apretar 2
      conectar 9 timbre
      apretar 9
      apretar 9
    hidden: true
    out: |
      El botón 1 está libre
      Ampolleta encendida
      Ampolleta encendida
      Ampolleta apagada
      Ampolleta encendida
      Ampolleta apagada
      Ding dong
      Ding dong
---

Un control remoto tiene botones, y a cada uno se le conecta un aparato. Al apretar un botón, el aparato hace lo suyo. El control no sabe qué aparatos existen, y por eso impone una condición a todos: la interfaz `Aparato`.

```uml
class Control
  + conectar(boton: int, a: Aparato)
  + apretar(boton: int): String

interface Aparato
  + apretar(): String

class Ampolleta
  - encendida: boolean
  + apretar(): String

class Ventilador
  - velocidad: int
  + apretar(): String

Control --> "0..*" Aparato
Aparato <|.. Ampolleta
Aparato <|.. Ventilador
fila: Control
fila: Aparato
fila: Ampolleta Ventilador
```

Escribe las cuatro:

- `Control.conectar` pone un aparato en un botón, y reemplaza al que hubiera. `Control.apretar` devuelve lo que responde el aparato, o `El botón 4 está libre`.
- `Ampolleta` parte apagada y cambia cada vez: responde `Ampolleta encendida` o `Ampolleta apagada`.
- `Ventilador` parte apagado y sube de velocidad hasta 3, y de ahí se apaga: responde `Ventilador en 2` o `Ventilador apagado`.

`Main` ya está escrito, y agrega un timbre con una lambda. Con esta entrada:

```text
conectar 1 ampolleta
conectar 2 ventilador
conectar 3 timbre
apretar 1
apretar 2
apretar 2
apretar 1
apretar 3
apretar 4
```

la salida es:

```output
Ampolleta encendida
Ventilador en 1
Ventilador en 2
Ampolleta apagada
Ding dong
El botón 4 está libre
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.HashMap;

interface Aparato {

}

class Control {

}

class Ampolleta {

}

class Ventilador {

}

public class Main {
    static Aparato crear(String tipo) {
        switch (tipo) {
            case "ampolleta":
                return new Ampolleta();
            case "ventilador":
                return new Ventilador();
            default:
                return () -> "Ding dong";
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Control control = new Control();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            int boton = Integer.parseInt(p[1]);
            if (p[0].equals("conectar")) {
                control.conectar(boton, crear(p[2]));
            } else {
                System.out.println(control.apretar(boton));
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

interface Aparato {
    String apretar();
}

class Control {
    private HashMap<Integer, Aparato> botones = new HashMap<>();

    public void conectar(int boton, Aparato a) {
        botones.put(boton, a);
    }

    public String apretar(int boton) {
        Aparato a = botones.get(boton);
        return a == null ? "El botón " + boton + " está libre" : a.apretar();
    }
}

class Ampolleta implements Aparato {
    private boolean encendida;

    @Override
    public String apretar() {
        encendida = !encendida;
        return "Ampolleta " + (encendida ? "encendida" : "apagada");
    }
}

class Ventilador implements Aparato {
    private int velocidad;

    @Override
    public String apretar() {
        velocidad = (velocidad + 1) % 4;
        return "Ventilador " + (velocidad == 0 ? "apagado" : "en " + velocidad);
    }
}

public class Main {
    static Aparato crear(String tipo) {
        switch (tipo) {
            case "ampolleta":
                return new Ampolleta();
            case "ventilador":
                return new Ventilador();
            default:
                return () -> "Ding dong";
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Control control = new Control();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            int boton = Integer.parseInt(p[1]);
            if (p[0].equals("conectar")) {
                control.conectar(boton, crear(p[2]));
            } else {
                System.out.println(control.apretar(boton));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`Control` está completo sin nombrar ninguna clase de aparato, y `Main` lo aprovecha para conectar un timbre que ni siquiera tiene clase propia. Que una lambda sirva depende de que la interfaz tenga un solo método. El `Control` y los aparatos usan el mismo nombre, `apretar`, pero son métodos distintos: el primero busca el aparato y le pasa el encargo.

<!-- pasos -->
1. La interfaz tiene un solo método, que responde con un texto.
2. El control guarda los aparatos en un mapa, con el número del botón como clave.
3. Al apretar, busca el aparato. Si no hay, el botón está libre. Si hay, entrega lo que él responda.
4. La ampolleta cambia de estado y después dice cómo quedó.
5. El ventilador sube una velocidad y, después de la 3, vuelve a cero.

<!-- ojo -->
Conectar no muestra nada, y puede reemplazar a un aparato que ya estaba.
