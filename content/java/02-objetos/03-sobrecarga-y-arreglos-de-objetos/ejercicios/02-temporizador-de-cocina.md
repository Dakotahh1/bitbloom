---
title: Temporizador de cocina
difficulty: facil
minutes: 8
tags:
  - sobrecarga de métodos
summary: Un método sumar que acepta segundos, minutos y segundos, un texto u otro temporizador.
hints:
  - Los cuatro métodos se llaman sumar y no devuelven nada. Escribe primero el que recibe segundos y úsalo en los demás.
  - text: 'En la versión con texto, split(":") separa "1:30" en los minutos y los segundos.'
    after: 2
  - text: Un método puede leer los atributos privados de otro objeto de su misma clase, así que otro.segundos funciona.
    after: 3
tests:
  - in: |-
      s 45
      ms 2 30
      texto 1:05
      doble
      fin
    out: |
      00:45
      03:15
      04:20
      08:40
  - in: |-
      doble
      s 3600
      fin
    out: |
      00:00
      60:00
  - in: |-
      texto 0:59
      s 1
      ms 0 90
      doble
      doble
      fin
    hidden: true
    out: |
      00:59
      01:00
      02:30
      05:00
      10:00
---

Un temporizador de cocina guarda cuánto falta para que suene. El `main` ya está escrito y le suma tiempo de cuatro formas distintas. Completa la clase `Temporizador` con cuatro métodos que se llamen todos `sumar`:

- `sumar(int segundos)`;
- `sumar(int minutos, int segundos)`;
- `sumar(String texto)`, con un tiempo como `1:30`;
- `sumar(Temporizador otro)`, que suma lo que le queda a otro temporizador.

Después de cada orden, el `main` muestra el tiempo.

Con esta entrada:

```text
s 45
ms 2 30
texto 1:05
doble
fin
```

la salida es:

```output
00:45
03:15
04:20
08:40
```

<!-- plantilla -->
```java
import java.io.*;

class Temporizador {
    private int segundos;

    // Escribe aquí los cuatro métodos sumar.

    @Override
    public String toString() {
        return String.format("%02d:%02d", segundos / 60, segundos % 60);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Temporizador t = new Temporizador();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("s")) {
                t.sumar(Integer.parseInt(p[1]));
            } else if (p[0].equals("ms")) {
                t.sumar(Integer.parseInt(p[1]), Integer.parseInt(p[2]));
            } else if (p[0].equals("texto")) {
                t.sumar(p[1]);
            } else {
                t.sumar(t);
            }
            System.out.println(t);
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Temporizador {
    private int segundos;

    public void sumar(int segundos) {
        this.segundos += segundos;
    }

    public void sumar(int minutos, int segundos) {
        sumar(minutos * 60 + segundos);
    }

    public void sumar(String texto) {
        String[] partes = texto.split(":");
        sumar(Integer.parseInt(partes[0]), Integer.parseInt(partes[1]));
    }

    public void sumar(Temporizador otro) {
        sumar(otro.segundos);
    }

    @Override
    public String toString() {
        return String.format("%02d:%02d", segundos / 60, segundos % 60);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Temporizador t = new Temporizador();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("s")) {
                t.sumar(Integer.parseInt(p[1]));
            } else if (p[0].equals("ms")) {
                t.sumar(Integer.parseInt(p[1]), Integer.parseInt(p[2]));
            } else if (p[0].equals("texto")) {
                t.sumar(p[1]);
            } else {
                t.sumar(t);
            }
            System.out.println(t);
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Parece que `sumar` se llamara a sí mismo, pero cada llamada va a otro método: el compilador mira los argumentos y elige la versión que calza. El texto se convierte en minutos y segundos, eso en segundos, y solo el primer método toca el atributo. La orden `doble` pasa el mismo temporizador como argumento, `t.sumar(t)`. Funciona porque `otro.segundos` se lee antes de empezar a sumar.

<!-- pasos -->
1. El que recibe segundos los suma a los que ya hay.
2. El de minutos y segundos pasa todo a segundos y llama al primero.
3. El del texto lo corta en los dos puntos, convierte cada parte y llama al segundo.
4. El que recibe otro temporizador suma los segundos que le quedan a ese.

<!-- ojo -->
Ninguno de los cuatro muestra nada: de eso se encarga el main.
