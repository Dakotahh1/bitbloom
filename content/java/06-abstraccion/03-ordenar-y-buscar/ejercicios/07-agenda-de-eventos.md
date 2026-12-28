---
title: Agenda de eventos
difficulty: dificil
minutes: 18
tags:
  - Comparable
  - agrupar
summary: Ordena eventos por fecha y hora, y los agrupa por día.
hints:
  - Guarda la fecha como año, mes y día en enteros. Comparar los textos dd/mm/aaaa no da el orden de las fechas.
  - text: En compareTo, compara años; si son iguales, meses; después días, y al final la hora, que como texto hh:mm sí se compara bien.
    after: 2
  - text: Después de ordenar, muestra la fecha solo cuando cambia respecto del evento anterior.
    after: 3
tests:
  - in: |-
      15/03/2026 09:00 Clase
      02/04/2026 18:30 Partido
      15/03/2026 08:15 Desayuno
      28/12/2025 20:00 Cena
      02/04/2026 10:00 Control
    out: |
      28/12/2025
        20:00 Cena
      15/03/2026
        08:15 Desayuno
        09:00 Clase
      02/04/2026
        10:00 Control
        18:30 Partido
  - in: 01/01/2027 00:00 Brindis
    out: |
      01/01/2027
        00:00 Brindis
  - in: |-
      10/10/2026 12:00 B
      09/11/2026 12:00 A
      10/10/2026 11:59 C
    hidden: true
    out: |
      10/10/2026
        11:59 C
        12:00 B
      09/11/2026
        12:00 A
---

Escribe una clase `Evento`, con fecha, hora y nombre, que implemente `Comparable` en orden cronológico. Lee eventos hasta que se acabe la entrada, cada uno con su fecha `dd/mm/aaaa`, su hora `hh:mm` y un nombre de una palabra. Muéstralos ordenados y agrupados por día: la fecha en una línea y debajo cada evento de ese día, con dos espacios, la hora y el nombre.

Con esta entrada:

```text
15/03/2026 09:00 Clase
02/04/2026 18:30 Partido
15/03/2026 08:15 Desayuno
28/12/2025 20:00 Cena
02/04/2026 10:00 Control
```

la salida es:

```output
28/12/2025
  20:00 Cena
15/03/2026
  08:15 Desayuno
  09:00 Clase
02/04/2026
  10:00 Control
  18:30 Partido
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

class Evento implements Comparable<Evento> {
    private String fecha;
    private int dia;
    private int mes;
    private int anio;
    private String hora;
    private String nombre;

    public Evento(String fecha, String hora, String nombre) {
        this.fecha = fecha;
        String[] partes = fecha.split("/");
        this.dia = Integer.parseInt(partes[0]);
        this.mes = Integer.parseInt(partes[1]);
        this.anio = Integer.parseInt(partes[2]);
        this.hora = hora;
        this.nombre = nombre;
    }

    public String getFecha() {
        return fecha;
    }

    @Override
    public int compareTo(Evento otro) {
        if (anio != otro.anio) {
            return Integer.compare(anio, otro.anio);
        }
        if (mes != otro.mes) {
            return Integer.compare(mes, otro.mes);
        }
        if (dia != otro.dia) {
            return Integer.compare(dia, otro.dia);
        }
        return hora.compareTo(otro.hora);
    }

    @Override
    public String toString() {
        return hora + " " + nombre;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Evento> eventos = new ArrayList<>();
        while (sc.hasNext()) {
            eventos.add(new Evento(sc.next(), sc.next(), sc.next()));
        }
        Collections.sort(eventos);
        String fechaAnterior = "";
        for (Evento e : eventos) {
            if (!e.getFecha().equals(fechaAnterior)) {
                System.out.println(e.getFecha());
                fechaAnterior = e.getFecha();
            }
            System.out.println("  " + e);
        }
    }
}
```

<!-- explicacion -->
Como texto, `"02/04/2026"` iría antes que `"28/12/2025"`, porque compara carácter por carácter desde el día. Por eso la fecha se guarda también en números y se compara desde el año. La hora sí se puede comparar como texto, porque `hh:mm` siempre tiene dos cifras y va de lo más grande a lo más chico. Agrupar es fácil una vez ordenado: los eventos de un mismo día quedan juntos.

<!-- pasos -->
1. El evento guarda la fecha como vino y, aparte, su día, mes y año como números.
2. Al comparar decide el año, después el mes, después el día y al final la hora.
3. Lee todos y ordénalos.
4. Recórrelos recordando la última fecha que mostraste.
5. Si la fecha cambió, muéstrala. Después van la hora y el nombre, con dos espacios adelante.

<!-- ojo -->
La hora siempre trae dos cifras, así que se puede comparar como texto. La fecha, no.

<!-- pregunta -->
```quiz
question: ¿Qué va primero, el 10/01/2026 o el 28/12/2025?
options:
  - El 10/01/2026, porque 10 es menor que 28
  - El 28/12/2025
  - El que se leyó primero
answer: 1
explain: Decide el año, y 2025 es antes.
```
