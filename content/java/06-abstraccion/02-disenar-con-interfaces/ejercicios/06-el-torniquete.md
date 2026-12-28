---
title: El torniquete
difficulty: media
minutes: 25
tags:
  - interface
  - estados
summary: Representa cada estado de una máquina con su propia clase.
hints:
  - Cada estado responde a los eventos devolviendo el estado que sigue. Si no cambia, devuelve this.
  - text: 'Torniquete tiene un atributo de tipo Estado. Recibir un evento es una línea: el estado pasa a ser estado.siguiente(evento).'
    after: 2
  - text: Los empujones se cuentan en un atributo de Cerrado. Como al volver a cerrar se crea un objeto nuevo, la cuenta parte otra vez de cero.
    after: 3
tests:
  - in: |-
      empujar
      tarjeta
      tarjeta
      empujar
      empujar
      empujar
      empujar
      tarjeta
      guardia
      tarjeta
    out: |
      empujar: Cerrado
      tarjeta: Abierto
      tarjeta: Abierto
      empujar: Cerrado
      empujar: Cerrado
      empujar: Cerrado
      empujar: Alarma
      tarjeta: Alarma
      guardia: Cerrado
      tarjeta: Abierto
  - in: |-
      empujar
      empujar
      tarjeta
      guardia
      empujar
      empujar
      empujar
      guardia
      empujar
    out: |
      empujar: Cerrado
      empujar: Cerrado
      tarjeta: Abierto
      guardia: Abierto
      empujar: Cerrado
      empujar: Cerrado
      empujar: Cerrado
      guardia: Cerrado
      empujar: Alarma
  - in: |-
      guardia
      empujar
      empujar
      empujar
      empujar
      guardia
      empujar
      empujar
      tarjeta
      empujar
      empujar
      empujar
      empujar
      tarjeta
    hidden: true
    out: |
      guardia: Cerrado
      empujar: Cerrado
      empujar: Cerrado
      empujar: Alarma
      empujar: Alarma
      guardia: Cerrado
      empujar: Cerrado
      empujar: Cerrado
      tarjeta: Abierto
      empujar: Cerrado
      empujar: Cerrado
      empujar: Cerrado
      empujar: Alarma
      tarjeta: Alarma
---

El torniquete de una estación siempre está en uno de tres estados, y lo que hace con cada evento depende de en cuál está:

| Estado | `tarjeta` | `empujar` | `guardia` |
| --- | --- | --- | --- |
| Cerrado | pasa a Abierto | sigue Cerrado, y al tercer empujón pasa a Alarma | sigue Cerrado |
| Abierto | sigue Abierto | pasa la persona y queda Cerrado | sigue Abierto |
| Alarma | sigue en Alarma | sigue en Alarma | pasa a Cerrado |

Se podría programar con un texto y muchos `if`. Aquí cada estado es una clase, y todas cumplen la misma interfaz:

```uml
class Torniquete
  - estado: Estado
  + recibir(evento: String)
  + toString(): String

interface Estado
  + siguiente(evento: String): Estado

class Cerrado
  - empujones: int

class Abierto
class Alarma

Torniquete --> "1" Estado
Estado <|.. Cerrado
Estado <|.. Abierto
Estado <|.. Alarma
fila: Torniquete
fila: Estado
fila: Cerrado Abierto Alarma
```

- `siguiente` devuelve el estado en que queda el torniquete, que puede ser el mismo objeto.
- Los empujones se cuentan desde que se cerró. Si llega el guardia y ya estaba cerrado, la cuenta sigue.
- Un torniquete nuevo está cerrado, y su texto es el nombre de su estado.

`Main` ya está escrito: cada línea es un evento. Con esta entrada:

```text
empujar
tarjeta
tarjeta
empujar
empujar
empujar
empujar
tarjeta
guardia
tarjeta
```

la salida es:

```output
empujar: Cerrado
tarjeta: Abierto
tarjeta: Abierto
empujar: Cerrado
empujar: Cerrado
empujar: Cerrado
empujar: Alarma
tarjeta: Alarma
guardia: Cerrado
tarjeta: Abierto
```

<!-- plantilla -->
```java
import java.io.*;

interface Estado {
    Estado siguiente(String evento);
}

class Cerrado {

}

class Abierto {

}

class Alarma {

}

class Torniquete {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Torniquete torniquete = new Torniquete();
        String evento = lector.readLine();
        while (evento != null) {
            torniquete.recibir(evento);
            System.out.println(evento + ": " + torniquete);
            evento = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

interface Estado {
    Estado siguiente(String evento);
}

class Cerrado implements Estado {
    private int empujones;

    @Override
    public Estado siguiente(String evento) {
        if (evento.equals("tarjeta")) {
            return new Abierto();
        }
        if (evento.equals("empujar")) {
            empujones++;
        }
        return empujones == 3 ? new Alarma() : this;
    }

    @Override
    public String toString() {
        return "Cerrado";
    }
}

class Abierto implements Estado {
    @Override
    public Estado siguiente(String evento) {
        return evento.equals("empujar") ? new Cerrado() : this;
    }

    @Override
    public String toString() {
        return "Abierto";
    }
}

class Alarma implements Estado {
    @Override
    public Estado siguiente(String evento) {
        return evento.equals("guardia") ? new Cerrado() : this;
    }

    @Override
    public String toString() {
        return "Alarma";
    }
}

class Torniquete {
    private Estado estado = new Cerrado();

    public void recibir(String evento) {
        estado = estado.siguiente(evento);
    }

    @Override
    public String toString() {
        return estado.toString();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Torniquete torniquete = new Torniquete();
        String evento = lector.readLine();
        while (evento != null) {
            torniquete.recibir(evento);
            System.out.println(evento + ": " + torniquete);
            evento = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Cada fila de la tabla quedó en una clase, y `Torniquete` no tiene ningún `if`. Los empujones viven donde importan: `Abierto` y `Alarma` ni saben que existen, y al crear un `Cerrado` nuevo parten en cero sin que nadie los limpie. Agregar un estado «en reparación» sería escribir otra clase y decidir desde dónde se llega a ella.

<!-- pasos -->
1. La interfaz tiene un método que recibe el evento y entrega el estado en que queda.
2. El torniquete guarda su estado y, con cada evento, lo cambia por el que le responde.
3. Cada clase mira solo los eventos que la cambian. Con los demás se entrega a sí misma.
4. El cerrado cuenta sus empujones en un atributo, y al tercero entrega una alarma.
5. El texto de cada estado es su nombre, y el torniquete usa el de su estado.

<!-- ojo -->
La cuenta de empujones parte de cero cada vez que se cierra.

<!-- pregunta -->
```quiz
question: Está recién cerrado. Lo empujan dos veces, llega el guardia y lo empujan otra vez. ¿Cómo queda?
options:
  - Cerrado
  - Abierto
  - Alarma
answer: 2
explain: El guardia no cambia nada si ya estaba cerrado, así que ese es el tercer empujón.
```
