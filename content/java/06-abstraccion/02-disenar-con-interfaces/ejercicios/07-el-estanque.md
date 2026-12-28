---
title: El estanque
difficulty: dificil
minutes: 45
tags:
  - varias interfaces
  - instanceof
summary: Simula un estanque donde cada ser vivo hace solo lo que sabe hacer.
hints:
  - Una clase abstracta Ser guarda el lugar. Las capacidades van en interfaces, y cada clase implementa las suyas.
  - text: 'En turno haz tres recorridos separados: uno para los que crecen, otro para los que nadan y otro para los que comen. En cada uno pregunta con instanceof por la interfaz, nunca por la clase.'
    after: 2
  - text: 'Para comer hacen falta dos ciclos: por cada uno que come, busca las algas que estén en su mismo lugar.'
    after: 3
tests:
  - in: |-
      5 1
      alga 1 3
      carpa 0
      caracol 1
      renacuajo 4
    out: |
      Alga en 1: 0
      Carpa en 1: comió 4
      Caracol en 1: comió 0
      Renacuajo en 4
  - in: |-
      6 3
      renacuajo 0
      alga 2 8
      caracol 2
      carpa 5
    out: |
      Rana en 2
      Alga en 2: 0
      Caracol en 2: comió 3
      Carpa en 2: comió 8
  - in: |-
      2 5
      carpa 1
      alga 0 0
      alga 1 0
    hidden: true
    out: |
      Carpa en 0: comió 9
      Alga en 0: 0
      Alga en 1: 1
  - in: |-
      10 12
      alga 9 1
      alga 4 9
      caracol 9
      caracol 9
      renacuajo 7
      renacuajo 9
      carpa 3
      carpa 9
    hidden: true
    out: |
      Alga en 9: 0
      Alga en 4: 1
      Caracol en 9: comió 12
      Caracol en 9: comió 1
      Rana en 9
      Rana en 9
      Carpa en 3: comió 15
      Carpa en 3: comió 4
---

Un estanque es una fila de casillas, numeradas desde 0. En él viven seres muy distintos, y cada uno sabe hacer algunas cosas:

| Ser | Crece | Nada | Come algas |
| --- | --- | --- | --- |
| `Alga` | su tamaño sube 1, hasta 9 | | |
| `Carpa` | | una casilla por turno; parte hacia la derecha y en los bordes se devuelve | se come el alga entera, que queda en 0 |
| `Caracol` | | | le saca 1 al alga, si le queda |
| `Renacuajo` | con 3 turnos de edad se vuelve rana | una casilla a la derecha hasta la última; de rana ya no nada | |

Escribe una interfaz por capacidad y una clase por ser vivo:

```uml
interface Crece
  + crecer()

interface Nada
  + nadar(largo: int)

interface Come
  + comer(a: Alga)

fila: Crece Nada Come
```

En cada turno, primero crecen todos los que crecen, después nadan todos los que nadan y al final comen todos los que comen, siempre en el orden en que se leyeron. Se come solo de las algas que están en la misma casilla.

La primera línea trae el largo del estanque, que es al menos 2, y los turnos. Después viene un ser por línea con su casilla, y en las algas también su tamaño. Tras el último turno, muestra a todos. Con esta entrada:

```text
5 1
alga 1 3
carpa 0
caracol 1
renacuajo 4
```

la salida es:

```output
Alga en 1: 0
Carpa en 1: comió 4
Caracol en 1: comió 0
Renacuajo en 4
```

El alga creció a 4, la carpa nadó hasta ella y se la comió, y cuando le tocó al caracol ya no quedaba nada.

Con `6 3`, el estanque tiene 6 casillas y pasan 3 turnos:

```text
6 3
renacuajo 0
alga 2 8
caracol 2
carpa 5
```

la salida es:

```output
Rana en 2
Alga en 2: 0
Caracol en 2: comió 3
Carpa en 2: comió 8
```

<!-- solucion -->
```java
import java.io.*;
import java.util.ArrayList;

interface Crece {
    void crecer();
}

interface Nada {
    void nadar(int largo);
}

interface Come {
    void comer(Alga a);
}

abstract class Ser {
    protected int lugar;

    public Ser(int lugar) {
        this.lugar = lugar;
    }

    public int getLugar() {
        return lugar;
    }
}

class Alga extends Ser implements Crece {
    private int tamanio;

    public Alga(int lugar, int tamanio) {
        super(lugar);
        this.tamanio = tamanio;
    }

    @Override
    public void crecer() {
        tamanio = Math.min(9, tamanio + 1);
    }

    /** Le saca hasta esa cantidad y devuelve lo que alcanzó a sacar. */
    public int sacar(int cantidad) {
        int saco = Math.min(cantidad, tamanio);
        tamanio -= saco;
        return saco;
    }

    @Override
    public String toString() {
        return "Alga en " + lugar + ": " + tamanio;
    }
}

class Carpa extends Ser implements Nada, Come {
    private int paso = 1;
    private int comido;

    public Carpa(int lugar) {
        super(lugar);
    }

    @Override
    public void nadar(int largo) {
        if (lugar + paso < 0 || lugar + paso == largo) {
            paso = -paso;
        }
        lugar += paso;
    }

    @Override
    public void comer(Alga a) {
        comido += a.sacar(9);
    }

    @Override
    public String toString() {
        return "Carpa en " + lugar + ": comió " + comido;
    }
}

class Caracol extends Ser implements Come {
    private int comido;

    public Caracol(int lugar) {
        super(lugar);
    }

    @Override
    public void comer(Alga a) {
        comido += a.sacar(1);
    }

    @Override
    public String toString() {
        return "Caracol en " + lugar + ": comió " + comido;
    }
}

class Renacuajo extends Ser implements Crece, Nada {
    private int edad;

    public Renacuajo(int lugar) {
        super(lugar);
    }

    @Override
    public void crecer() {
        edad++;
    }

    @Override
    public void nadar(int largo) {
        if (edad < 3 && lugar < largo - 1) {
            lugar++;
        }
    }

    @Override
    public String toString() {
        return (edad < 3 ? "Renacuajo" : "Rana") + " en " + lugar;
    }
}

class Estanque {
    private int largo;
    private ArrayList<Ser> seres = new ArrayList<>();

    public Estanque(int largo) {
        this.largo = largo;
    }

    public void agregar(Ser s) {
        seres.add(s);
    }

    public void turno() {
        for (Ser s : seres) {
            if (s instanceof Crece) {
                ((Crece) s).crecer();
            }
        }
        for (Ser s : seres) {
            if (s instanceof Nada) {
                ((Nada) s).nadar(largo);
            }
        }
        for (Ser s : seres) {
            if (s instanceof Come) {
                alimentar((Come) s, s.getLugar());
            }
        }
    }

    private void alimentar(Come quien, int lugar) {
        for (Ser s : seres) {
            if (s instanceof Alga && s.getLugar() == lugar) {
                quien.comer((Alga) s);
            }
        }
    }

    public void mostrar() {
        for (Ser s : seres) {
            System.out.println(s);
        }
    }
}

public class Main {
    static Ser crear(String[] p) {
        int lugar = Integer.parseInt(p[1]);
        switch (p[0]) {
            case "alga":
                return new Alga(lugar, Integer.parseInt(p[2]));
            case "carpa":
                return new Carpa(lugar);
            case "caracol":
                return new Caracol(lugar);
            default:
                return new Renacuajo(lugar);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String[] datos = lector.readLine().split(" ");
        Estanque estanque = new Estanque(Integer.parseInt(datos[0]));
        int turnos = Integer.parseInt(datos[1]);
        String linea = lector.readLine();
        while (linea != null) {
            estanque.agregar(crear(linea.split(" ")));
            linea = lector.readLine();
        }
        for (int i = 0; i < turnos; i++) {
            estanque.turno();
        }
        estanque.mostrar();
    }
}
```

<!-- explicacion -->
Con herencia sola esto no se podía ordenar: el renacuajo crece como el alga y nada como la carpa, y una clase no puede extender a las dos. Con interfaces, cada una suma las capacidades que tiene. `turno` pregunta por `Crece`, `Nada` y `Come`, así que un ser nuevo entra al estanque sin tocar ese método. Solo `alimentar` pregunta por una clase, porque lo que se come son algas y nada más.

<!-- pasos -->
1. Todos tienen una casilla: eso puede ir en una clase abstracta.
2. Escribe las tres interfaces, y marca cada clase con las que le tocan.
3. El alga crece hasta 9 y se deja comer cierta cantidad, respondiendo cuánto le sacaron.
4. La carpa recuerda hacia dónde va. Si el próximo paso se sale, se da vuelta antes de moverse.
5. En cada turno recorre la lista tres veces, para crecer, nadar y comer, y pregunta quién tiene esa capacidad.
6. Para comer, busca las algas que están en la misma casilla.

<!-- ojo -->
El renacuajo crece antes de nadar: el turno en que se vuelve rana ya no se mueve.

<!-- pregunta -->
```quiz
question: Un alga de tamaño 2 y un caracol están en la misma casilla. ¿De qué tamaño queda el alga después de un turno?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: Primero crece a 3, y al final el caracol le saca 1.
```
