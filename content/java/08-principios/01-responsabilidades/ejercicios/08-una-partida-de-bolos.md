---
title: Una partida de bolos
difficulty: dificil
minutes: 45
tags:
  - diseño
  - delegar
summary: Calcula un puntaje en que cada turno necesita saber lo que pasó en los siguientes.
hints:
  - Haz que cada Turno conozca al siguiente. Así puede pedirle los lanzamientos que le faltan, y no hace falta calcular posiciones en una lista.
  - text: 'Todos los casos se parecen: si botaste los 10 palos, tus puntos son la suma de los próximos tres lanzamientos contando los tuyos, y si no, la de los próximos dos.'
    after: 2
  - text: Los lanzamientos extra del final pueden ir en turnos 11 y 12 que existen, pero que no se muestran.
    after: 3
tests:
  - in: 3 4 10 5 5 6 2
    out: |
      Turno 1 [3 4]: 7
      Turno 2 [10]: 27
      Turno 3 [5 5]: 43
      Turno 4 [6 2]: 51
  - in: 10 10 4 5 7 3 9
    out: |
      Turno 1 [10]: 24
      Turno 2 [10]: 43
      Turno 3 [4 5]: 52
      Turno 4 [7 3]: 71
      Turno 5 [9]: pendiente
  - in: 10 10 10 10 10 10 10 10 10 10 10 10
    out: |
      Turno 1 [10]: 30
      Turno 2 [10]: 60
      Turno 3 [10]: 90
      Turno 4 [10]: 120
      Turno 5 [10]: 150
      Turno 6 [10]: 180
      Turno 7 [10]: 210
      Turno 8 [10]: 240
      Turno 9 [10]: 270
      Turno 10 [10]: 300
      Total: 300
  - in: 0 10 5 0 0 0 10 0 10 10 3 3 1 9 2 8 10 10 7
    hidden: true
    out: |
      Turno 1 [0 10]: 15
      Turno 2 [5 0]: 20
      Turno 3 [0 0]: 20
      Turno 4 [10]: 40
      Turno 5 [0 10]: 60
      Turno 6 [10]: 76
      Turno 7 [3 3]: 82
      Turno 8 [1 9]: 94
      Turno 9 [2 8]: 114
      Turno 10 [10]: 141
      Total: 141
  - in: 9 0 9 0 9 0 9 0 9 0 9 0 9 0 9 0 9 0 9 1 5
    hidden: true
    out: |
      Turno 1 [9 0]: 9
      Turno 2 [9 0]: 18
      Turno 3 [9 0]: 27
      Turno 4 [9 0]: 36
      Turno 5 [9 0]: 45
      Turno 6 [9 0]: 54
      Turno 7 [9 0]: 63
      Turno 8 [9 0]: 72
      Turno 9 [9 0]: 81
      Turno 10 [9 1]: 96
      Total: 96
  - in: 10 10
    hidden: true
    out: |
      Turno 1 [10]: pendiente
      Turno 2 [10]: pendiente
---

En los bolos, cada turno tiene hasta dos lanzamientos para botar 10 palos. Una partida son 10 turnos, y los puntos se cuentan así:

- Si quedan palos en pie, el turno vale los que botó.
- Si bota los 10 con los dos lanzamientos, vale 10 más lo que se bote en **el lanzamiento siguiente**.
- Si bota los 10 con el primero, el turno termina ahí y vale 10 más lo que se bote en **los dos lanzamientos siguientes**.

En el último turno, si se botan los 10, se hacen los lanzamientos extra que falten para completar sus puntos.

La entrada son los palos botados en cada lanzamiento, en una línea. Muestra cada turno con sus lanzamientos y los puntos **acumulados** hasta ahí. Si los de un turno todavía no se pueden saber, muestra `pendiente`. Cuando se conocen los 10, agrega una línea con el total, como `Total: 128`. Con esta entrada:

```text
3 4 10 5 5 6 2
```

la salida es:

```output
Turno 1 [3 4]: 7
Turno 2 [10]: 27
Turno 3 [5 5]: 43
Turno 4 [6 2]: 51
```

El segundo turno vale 10 + 5 + 5, y el tercero, 10 + 6. Una partida puede estar a medias:

```text
10 10 4 5 7 3 9
```

la salida es:

```output
Turno 1 [10]: 24
Turno 2 [10]: 43
Turno 3 [4 5]: 52
Turno 4 [7 3]: 71
Turno 5 [9]: pendiente
```

Diseña tú las clases. Antes de escribir, piensa qué debería saber cada una: ¿quién tiene los lanzamientos?, ¿quién sabe si un turno terminó?, ¿a quién le pregunta un turno lo que le falta?

<!-- solucion -->
```java
import java.io.*;
import java.util.ArrayList;

class Turno {
    private ArrayList<Integer> lanzamientos = new ArrayList<>();
    private Turno siguiente;

    public void lanzar(int palos) {
        lanzamientos.add(palos);
    }

    public boolean termino() {
        return lanzamientos.size() == 2 || derribados() == 10;
    }

    public Turno crearSiguiente() {
        siguiente = new Turno();
        return siguiente;
    }

    private int derribados() {
        int suma = 0;
        for (int palos : lanzamientos) {
            suma += palos;
        }
        return suma;
    }

    /** Los puntos de este turno, o -1 si todavía no se saben. */
    public int puntos() {
        return sumar(derribados() == 10 ? 3 : 2);
    }

    /** La suma de esa cantidad de lanzamientos desde este turno, o -1 si faltan. */
    private int sumar(int cuantos) {
        if (cuantos <= lanzamientos.size()) {
            return cuantos == 1 ? lanzamientos.get(0) : derribados();
        }
        if (siguiente == null) {
            return -1;
        }
        int resto = siguiente.sumar(cuantos - lanzamientos.size());
        return resto == -1 ? -1 : derribados() + resto;
    }

    @Override
    public String toString() {
        String texto = "";
        for (int palos : lanzamientos) {
            texto += (texto.isEmpty() ? "" : " ") + palos;
        }
        return "[" + texto + "]";
    }
}

class Partida {
    private static final int TURNOS = 10;

    private ArrayList<Turno> turnos = new ArrayList<>();

    public void lanzar(int palos) {
        if (turnos.isEmpty()) {
            turnos.add(new Turno());
        } else if (ultimo().termino()) {
            turnos.add(ultimo().crearSiguiente());
        }
        ultimo().lanzar(palos);
    }

    private Turno ultimo() {
        return turnos.get(turnos.size() - 1);
    }

    public void mostrar() {
        int total = 0;
        int conocidos = 0;
        for (int i = 0; i < Math.min(TURNOS, turnos.size()); i++) {
            Turno t = turnos.get(i);
            String puntos = "pendiente";
            if (t.puntos() != -1) {
                total += t.puntos();
                conocidos++;
                puntos = "" + total;
            }
            System.out.println("Turno " + (i + 1) + " " + t + ": " + puntos);
        }
        if (conocidos == TURNOS) {
            System.out.println("Total: " + total);
        }
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Partida partida = new Partida();
        for (String palos : lector.readLine().split(" ")) {
            partida.lanzar(Integer.parseInt(palos));
        }
        partida.mostrar();
    }
}
```

<!-- explicacion -->
`Partida` no conoce las reglas del puntaje, y `Turno` no sabe cuántos turnos hay. `sumar` delega: usa lo que tiene y le pide al siguiente lo que falta, que a su vez puede pedirle al que viene. Por eso tres turnos seguidos de 10 funcionan sin un caso especial, y el último tampoco lo necesita, porque los lanzamientos extra son otro turno más de la cadena.

<!-- pasos -->
1. Un turno guarda sus lanzamientos y sabe si terminó: con dos, o con uno que botó los 10.
2. Cada turno conoce al que viene después.
3. Los puntos de un turno son la suma de los lanzamientos desde él: dos si quedaron palos, tres si botó los 10.
4. Si los suyos no alcanzan, le pide al siguiente los que faltan. Si no hay siguiente, todavía no se sabe.
5. La partida pone cada lanzamiento en el último turno, y crea otro cuando ese termina.
6. Al mostrar, lleva el acumulado y detente en el décimo: los lanzamientos extra quedaron después.

<!-- ojo -->
Se muestra lo acumulado hasta cada turno, no lo que vale cada uno.

<!-- pregunta -->
```quiz
question: Un turno bota los 10 con el primer lanzamiento, y después vienen un 3 y un 4. ¿Cuánto vale ese turno?
options:
  - "10"
  - "13"
  - "17"
answer: 2
explain: Vale 10 más los dos lanzamientos siguientes.
```
