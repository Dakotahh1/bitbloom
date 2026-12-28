---
title: Ranking de atletas
difficulty: media
minutes: 15
tags:
  - Comparator
  - empates
summary: Ordena una carrera por tiempo y comparte el lugar en los empates.
hints:
  - Convierte cada tiempo m:ss a segundos con split(":") para poder compararlo.
  - text: Ordena con Comparator.comparing(Atleta::getSegundos).thenComparing(Atleta::getNombre).
    after: 2
  - text: El lugar de un atleta es su posición en la lista más 1, salvo que empate con el anterior; en ese caso, comparte el lugar del anterior.
    after: 3
tests:
  - in: |-
      Sofia 4:05
      Bruno 3:58
      Ana 4:05
      Diego 4:30
      Elena 3:58
    out: |
      1. Bruno 3:58
      1. Elena 3:58
      3. Ana 4:05
      3. Sofia 4:05
      5. Diego 4:30
  - in: Pip 10:00
    out: |
      1. Pip 10:00
  - in: |-
      a 1:00
      b 1:00
      c 1:00
      d 0:59
    hidden: true
    out: |
      1. d 0:59
      2. a 1:00
      2. b 1:00
      2. c 1:00
---

Escribe una clase `Atleta` con nombre y tiempo. Lee atletas hasta que se acabe la entrada, cada uno con su nombre de una palabra y su tiempo en formato `m:ss`. Muestra la clasificación, del más rápido al más lento. Los atletas con el mismo tiempo comparten el lugar y aparecen por orden alfabético, y el siguiente lugar se salta los que se repitieron: después de dos en el lugar 1 viene el lugar 3.

Con esta entrada:

```text
Sofia 4:05
Bruno 3:58
Ana 4:05
Diego 4:30
Elena 3:58
```

la salida es:

```output
1. Bruno 3:58
1. Elena 3:58
3. Ana 4:05
3. Sofia 4:05
5. Diego 4:30
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Scanner;

class Atleta {
    private String nombre;
    private String tiempo;
    private int segundos;

    public Atleta(String nombre, String tiempo) {
        this.nombre = nombre;
        this.tiempo = tiempo;
        String[] partes = tiempo.split(":");
        this.segundos = Integer.parseInt(partes[0]) * 60 + Integer.parseInt(partes[1]);
    }

    public String getNombre() {
        return nombre;
    }

    public int getSegundos() {
        return segundos;
    }

    @Override
    public String toString() {
        return nombre + " " + tiempo;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Atleta> atletas = new ArrayList<>();
        while (sc.hasNext()) {
            atletas.add(new Atleta(sc.next(), sc.next()));
        }
        atletas.sort(Comparator.comparing(Atleta::getSegundos).thenComparing(Atleta::getNombre));
        int lugar = 1;
        for (int i = 0; i < atletas.size(); i++) {
            if (i > 0 && atletas.get(i).getSegundos() != atletas.get(i - 1).getSegundos()) {
                lugar = i + 1;
            }
            System.out.println(lugar + ". " + atletas.get(i));
        }
    }
}
```

<!-- explicacion -->
El atleta guarda su tiempo de dos formas: el texto, para mostrarlo tal como llegó, y los segundos, para compararlo. Comparar los textos no sirve: `"10:00"` quedaría antes que `"9:59"`. El lugar solo cambia cuando el tiempo cambia, y entonces salta a la posición real en la lista.

<!-- pasos -->
1. El atleta guarda su nombre, el tiempo como vino y el mismo tiempo en segundos.
2. Lee todos y ordénalos por segundos y, si empatan, por nombre.
3. Recorre la lista ya ordenada llevando el lugar actual.
4. Si el tiempo cambió respecto del anterior, el lugar pasa a ser su posición contada desde 1. Si es igual, no cambia.

<!-- ojo -->
El tiempo se muestra como vino, pero se compara en segundos: 9:59 es más rápido que 10:00.

<!-- pregunta -->
```quiz
question: Tres atletas comparten el lugar 2. ¿Qué lugar tiene el siguiente?
options:
  - "3"
  - "4"
  - "5"
answer: 2
explain: Los tres ocupan los lugares 2, 3 y 4, así que el siguiente es el 5.
```
