---
title: La linterna
difficulty: facil
minutes: 12
tags:
  - del diagrama al código
summary: Escribe una clase completa a partir de su diagrama.
hints:
  - 'Parte copiando el diagrama: dos atributos privados, un constructor y cinco métodos públicos con esos nombres y tipos.'
  - text: En usar, los minutos que alumbra son el menor entre los pedidos y la carga que queda. Math.min lo resuelve.
    after: 2
  - text: Después de usar, si la carga llegó a 0, la linterna queda apagada.
    after: 3
tests:
  - in: |-
      presionar
      estado
      usar 30
      estado
      usar 90
      estado
      presionar
      recargar
      presionar
      estado
      fin
    out: |
      Encendida, 40%
      Alumbró 30 min
      Encendida, 10%
      Alumbró 10 min
      Apagada, 0%
      Encendida, 100%
  - in: |-
      usar 10
      estado
      presionar
      presionar
      usar 5
      estado
      fin
    out: |
      Alumbró 0 min
      Apagada, 40%
      Alumbró 0 min
      Apagada, 40%
  - in: |-
      presionar
      usar 40
      estado
      presionar
      estado
      recargar
      estado
      presionar
      usar 99
      usar 5
      estado
      fin
    hidden: true
    out: |
      Alumbró 40 min
      Apagada, 0%
      Apagada, 0%
      Apagada, 100%
      Alumbró 99 min
      Alumbró 1 min
      Apagada, 0%
---

Escribe la clase `Linterna` de este diagrama:

```uml
class Linterna
  - carga: int
  - encendida: boolean
  + Linterna(carga: int)
  + presionar()
  + usar(minutos: int): int
  + recargar()
  + isEncendida(): boolean
  + getCarga(): int
```

- Una linterna nueva está apagada. La carga va de 0 a 100.
- `presionar` la enciende si estaba apagada y la apaga si estaba encendida. Sin carga no enciende.
- `usar` gasta 1 de carga por minuto, solo si está encendida, y devuelve los minutos que alumbró. Si la carga se acaba antes, alumbra lo que alcance y se apaga.
- `recargar` deja la carga en 100 y no cambia si está encendida o no.

`Main` ya está escrito: parte con una linterna de 40 de carga y lee órdenes hasta `fin`. Con esta entrada:

```text
presionar
estado
usar 30
estado
usar 90
estado
presionar
recargar
presionar
estado
fin
```

la salida es:

```output
Encendida, 40%
Alumbró 30 min
Encendida, 10%
Alumbró 10 min
Apagada, 0%
Encendida, 100%
```

<!-- plantilla -->
```java
import java.io.*;

class Linterna {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Linterna l = new Linterna(40);
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("presionar")) {
                l.presionar();
            } else if (p[0].equals("usar")) {
                System.out.println("Alumbró " + l.usar(Integer.parseInt(p[1])) + " min");
            } else if (p[0].equals("recargar")) {
                l.recargar();
            } else {
                System.out.println((l.isEncendida() ? "Encendida" : "Apagada") + ", " + l.getCarga() + "%");
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Linterna {
    private int carga;
    private boolean encendida;

    public Linterna(int carga) {
        this.carga = carga;
    }

    public void presionar() {
        encendida = !encendida && carga > 0;
    }

    public int usar(int minutos) {
        if (!encendida) {
            return 0;
        }
        int alumbro = Math.min(minutos, carga);
        carga -= alumbro;
        if (carga == 0) {
            encendida = false;
        }
        return alumbro;
    }

    public void recargar() {
        carga = 100;
    }

    public boolean isEncendida() {
        return encendida;
    }

    public int getCarga() {
        return carga;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Linterna l = new Linterna(40);
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("presionar")) {
                l.presionar();
            } else if (p[0].equals("usar")) {
                System.out.println("Alumbró " + l.usar(Integer.parseInt(p[1])) + " min");
            } else if (p[0].equals("recargar")) {
                l.recargar();
            } else {
                System.out.println((l.isEncendida() ? "Encendida" : "Apagada") + ", " + l.getCarga() + "%");
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
El diagrama da los nombres, los tipos y la visibilidad; el enunciado, el comportamiento. En `presionar`, la condición `!encendida && carga > 0` cubre los tres casos: si estaba encendida queda apagada, y si estaba apagada enciende solo con carga. Un método que entrega un `boolean` se suele llamar `is` en vez de `get`, y por eso el diagrama dice `isEncendida`.

<!-- pasos -->
1. Copia el diagrama: los atributos, el constructor y la primera línea de cada método.
2. Al presionar cambia de estado, pero sin carga no puede quedar encendida.
3. Al usarla apagada, alumbra cero minutos.
4. Encendida, alumbra los minutos pedidos o los que alcance la carga, lo que sea menor, y gasta eso.
5. Si la carga llegó a cero, se apaga.

<!-- ojo -->
Recargar no la enciende: queda como estaba.
