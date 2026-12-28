---
title: Tabla del torneo
difficulty: dificil
minutes: 30
tags:
  - clases
  - ordenar arreglos de objetos
summary: Arma la tabla de posiciones de un torneo y la ordena con varios criterios.
hints:
  - Un partido se registra dos veces, una por equipo. Con registrar(favor, contra), los goles del local son los que recibe la visita.
  - text: No guardes los puntos ni la diferencia. Calcúlalos con métodos a partir de los partidos y los goles.
    after: 2
  - text: Escribe el criterio completo en un método boolean vaAntesQue(Equipo otro), que revisa una regla a la vez y solo pasa a la siguiente si hay empate.
    after: 3
  - text: compareTo entre dos textos devuelve un número negativo si el primero va antes en orden alfabético.
    after: 4
tests:
  - in: |-
      4
      Halcones Pumas Condores Zorros
      5
      Halcones 2 1 Pumas
      Condores 0 0 Zorros
      Pumas 3 0 Zorros
      Halcones 1 1 Condores
      Zorros 2 2 Halcones
    out: |
      1. Halcones: 5 pts, 3 PJ, dif 1
      2. Pumas: 3 pts, 2 PJ, dif 2
      3. Condores: 2 pts, 2 PJ, dif 0
      4. Zorros: 2 pts, 3 PJ, dif -3
  - in: |-
      2
      Norte Sur
      0
    out: |
      1. Norte: 0 pts, 0 PJ, dif 0
      2. Sur: 0 pts, 0 PJ, dif 0
  - in: |-
      3
      Rojo Azul Verde
      3
      Rojo 1 0 Azul
      Azul 1 0 Verde
      Verde 1 0 Rojo
    hidden: true
    out: |
      1. Azul: 3 pts, 2 PJ, dif 0
      2. Rojo: 3 pts, 2 PJ, dif 0
      3. Verde: 3 pts, 2 PJ, dif 0
---

Escribe una clase `Equipo` que lleve los partidos jugados, ganados, empatados y perdidos de un equipo, y sus goles a favor y en contra. Un triunfo da 3 puntos y un empate, 1.

Lee la cantidad de equipos, sus nombres de una palabra, la cantidad de partidos y cada partido como `local golesLocal golesVisita visita`. Muestra la tabla de posiciones, ordenada por puntos, de más a menos. Si dos equipos tienen los mismos puntos, va primero el de mejor diferencia de goles (a favor menos en contra), después el que hizo más goles y, si todo es igual, el que va antes en orden alfabético.

Cada línea muestra la posición, el nombre, los puntos, los partidos jugados y la diferencia de goles.

Con esta entrada:

```text
4
Halcones Pumas Condores Zorros
5
Halcones 2 1 Pumas
Condores 0 0 Zorros
Pumas 3 0 Zorros
Halcones 1 1 Condores
Zorros 2 2 Halcones
```

la salida es:

```output
1. Halcones: 5 pts, 3 PJ, dif 1
2. Pumas: 3 pts, 2 PJ, dif 2
3. Condores: 2 pts, 2 PJ, dif 0
4. Zorros: 2 pts, 3 PJ, dif -3
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Equipo {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Equipo {
    private String nombre;
    private int ganados;
    private int empatados;
    private int perdidos;
    private int golesFavor;
    private int golesContra;

    public Equipo(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void registrar(int favor, int contra) {
        golesFavor += favor;
        golesContra += contra;
        if (favor > contra) {
            ganados++;
        } else if (favor == contra) {
            empatados++;
        } else {
            perdidos++;
        }
    }

    public int puntos() {
        return 3 * ganados + empatados;
    }

    public int jugados() {
        return ganados + empatados + perdidos;
    }

    public int diferencia() {
        return golesFavor - golesContra;
    }

    public boolean vaAntesQue(Equipo otro) {
        if (puntos() != otro.puntos()) {
            return puntos() > otro.puntos();
        }
        if (diferencia() != otro.diferencia()) {
            return diferencia() > otro.diferencia();
        }
        if (golesFavor != otro.golesFavor) {
            return golesFavor > otro.golesFavor;
        }
        return nombre.compareTo(otro.nombre) < 0;
    }

    @Override
    public String toString() {
        return nombre + ": " + puntos() + " pts, " + jugados() + " PJ, dif " + diferencia();
    }
}

public class Main {
    static Equipo buscar(Equipo[] equipos, String nombre) {
        for (Equipo e : equipos) {
            if (e.getNombre().equals(nombre)) {
                return e;
            }
        }
        return null;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Equipo[] equipos = new Equipo[n];
        for (int i = 0; i < n; i++) {
            equipos[i] = new Equipo(sc.next());
        }
        int partidos = sc.nextInt();
        for (int i = 0; i < partidos; i++) {
            Equipo local = buscar(equipos, sc.next());
            int gl = sc.nextInt();
            int gv = sc.nextInt();
            Equipo visita = buscar(equipos, sc.next());
            local.registrar(gl, gv);
            visita.registrar(gv, gl);
        }
        // Ordenamiento por selección: en cada vuelta, el que va antes pasa a la posición i.
        for (int i = 0; i < n - 1; i++) {
            int primero = i;
            for (int j = i + 1; j < n; j++) {
                if (equipos[j].vaAntesQue(equipos[primero])) {
                    primero = j;
                }
            }
            Equipo aux = equipos[i];
            equipos[i] = equipos[primero];
            equipos[primero] = aux;
        }
        for (int i = 0; i < n; i++) {
            System.out.println((i + 1) + ". " + equipos[i]);
        }
    }
}
```

<!-- explicacion -->
Todo el criterio de orden vive en `vaAntesQue`, que revisa una regla a la vez y solo pasa a la siguiente si hay empate. Con eso, el ordenamiento es el mismo de siempre: no sabe nada de puntos ni de goles, solo pregunta quién va antes. En el tema de ordenar y buscar vas a ver que Java tiene una forma estándar de escribir esa comparación, `Comparable`, y un `sort` que la usa.

<!-- pasos -->
1. El equipo guarda sus partidos y sus goles, y calcula sus puntos y su diferencia.
2. Al registrar un partido, suma los goles y decide si lo ganó, lo empató o lo perdió.
3. Cada partido se registra en los dos equipos. Para la visita, los goles van al revés.
4. Un método responde si un equipo va antes que otro, comparando un criterio a la vez.
5. Ordena el arreglo con ese método y muestra la tabla.

<!-- ojo -->
Se pasa al criterio siguiente solo cuando el anterior empata.

<!-- pregunta -->
```quiz
question: Dos equipos tienen 4 puntos. Uno hizo 5 goles y recibió 4. El otro hizo 3 y recibió 1. ¿Cuál va primero?
options:
  - El que hizo 5
  - El que hizo 3
  - El primero por nombre
answer: 1
explain: Su diferencia es 2, contra 1. Los goles a favor se miran solo si la diferencia también empata.
```
