---
title: Reserva de salas
difficulty: dificil
minutes: 30
tags:
  - capas
  - enum
  - Comparable
  - archivos
summary: Reservas de salas por día y hora, con choques, capacidades y una agenda ordenada.
hints:
  - Un enum Dia con los cinco días hábiles y una clase Reserva con la sala, el día, la hora, las personas y el responsable.
  - text: Para convertir el día, un método aparte que llame a Dia.valueOf con el texto en mayúsculas, atrape el IllegalArgumentException y lance tu excepción.
    after: 2
  - text: Reserva puede implementar Comparable con el orden sala, día y hora. Así una sola llamada a sort sirve para la agenda y para el archivo.
    after: 3
tests:
  - in: |-
      reservar Azul lunes 10 4 Ana
      reservar Azul lunes 10 2 Luis
      reservar Verde martes 9 15 Luis
      reservar Roja lunes 8 30 Sofia
      reservar Azul sabado 10 2 Pedro
      reservar Azul lunes 20 2 Pedro
      reservar Verde lunes 15 12 Marta
      reservar Azul lunes 9 6 Pedro
      cancelar Verde martes 9
      cancelar Verde martes 9
      agenda Azul
      agenda Verde
    files:
      salas.txt: |
        Azul 6
        Verde 12
    expectedFiles:
      reservas.txt: |
        Azul LUNES 9 6 Pedro
        Azul LUNES 10 4 Ana
        Verde LUNES 15 12 Marta
    out: |
      Reservada Azul el LUNES a las 10:00 para Ana
      Error: Azul ya está reservada el LUNES a las 10:00 por Ana
      Error: la sala Verde es para 12 personas
      Error: no existe la sala Roja
      Error: sabado no es un día hábil
      Error: las reservas empiezan entre las 8 y las 19
      Reservada Verde el LUNES a las 15:00 para Marta
      Reservada Azul el LUNES a las 9:00 para Pedro
      Error: no hay reserva en Verde el MARTES a las 9:00
      Error: no hay reserva en Verde el MARTES a las 9:00
      LUNES 9:00 Pedro (6)
      LUNES 10:00 Ana (4)
      LUNES 15:00 Marta (12)
      Reservas: 3
  - in: agenda Azul
    files:
      salas.txt: |
        Azul 6
    out: |
      Azul no tiene reservas
      Reservas: 0
  - in: |-
      reservar Sur viernes 19 1 Zoe
      reservar Sur Viernes 8 1 Ivan
      reservar Sur miercoles 12 2 Ana
      reservar Norte viernes 19 1 Bea
      agenda Sur
    files:
      salas.txt: |
        Sur 2
        Norte 1
    expectedFiles:
      reservas.txt: |
        Norte VIERNES 19 1 Bea
        Sur MIERCOLES 12 2 Ana
        Sur VIERNES 8 1 Ivan
        Sur VIERNES 19 1 Zoe
    hidden: true
    out: |
      Reservada Sur el VIERNES a las 19:00 para Zoe
      Reservada Sur el VIERNES a las 8:00 para Ivan
      Reservada Sur el MIERCOLES a las 12:00 para Ana
      Reservada Norte el VIERNES a las 19:00 para Bea
      MIERCOLES 12:00 Ana (2)
      VIERNES 8:00 Ivan (1)
      VIERNES 19:00 Zoe (1)
      Reservas: 4
---

Una empresa reserva sus salas de reuniones por bloques de una hora, de lunes a viernes, empezando entre las 8 y las 19 horas. El archivo `salas.txt` tiene cada sala con su capacidad. Escribe el sistema, con un `enum Dia`, y lee órdenes hasta que se acabe la entrada:

- `reservar sala día hora personas responsable`: muestra `Reservada sala el DÍA a las hora:00 para responsable`, con el día en mayúsculas.
- `cancelar sala día hora`: muestra `Cancelada sala el DÍA a las hora:00`. Se rechaza si no había reserva, con `no hay reserva en sala el DÍA a las hora:00`.
- `agenda sala`: muestra las reservas de esa sala ordenadas por día y hora, como `DÍA hora:00 responsable (personas)`, o `sala no tiene reservas`.

Una reserva se rechaza, revisando en este orden, si la sala no existe, con `no existe la sala sala`; si el día no es hábil, con `día no es un día hábil`, con el día tal como llegó; si la hora no está entre 8 y 19, con `las reservas empiezan entre las 8 y las 19`; si caben menos personas, con `la sala sala es para capacidad personas`, o si ya está tomada, con `sala ya está reservada el DÍA a las hora:00 por responsable`. Los días pueden llegar con mayúsculas o minúsculas, y los rechazos se muestran después de `Error: `.

Al terminar, escribe `reservas.txt` con todas las reservas ordenadas por sala, día y hora, como `sala DÍA hora personas responsable`, y muestra cuántas son.

Con este archivo:

```txt file=salas.txt
Azul 6
Verde 12
```

y esta entrada:

```text
reservar Azul lunes 10 4 Ana
reservar Azul lunes 10 2 Luis
reservar Verde martes 9 15 Luis
reservar Roja lunes 8 30 Sofia
reservar Azul sabado 10 2 Pedro
reservar Azul lunes 20 2 Pedro
reservar Verde lunes 15 12 Marta
reservar Azul lunes 9 6 Pedro
cancelar Verde martes 9
cancelar Verde martes 9
agenda Azul
agenda Verde
```

la salida es:

```output
Reservada Azul el LUNES a las 10:00 para Ana
Error: Azul ya está reservada el LUNES a las 10:00 por Ana
Error: la sala Verde es para 12 personas
Error: no existe la sala Roja
Error: sabado no es un día hábil
Error: las reservas empiezan entre las 8 y las 19
Reservada Verde el LUNES a las 15:00 para Marta
Reservada Azul el LUNES a las 9:00 para Pedro
Error: no hay reserva en Verde el MARTES a las 9:00
Error: no hay reserva en Verde el MARTES a las 9:00
LUNES 9:00 Pedro (6)
LUNES 10:00 Ana (4)
LUNES 15:00 Marta (12)
Reservas: 3
```

y `reservas.txt` queda así:

```text
Azul LUNES 9 6 Pedro
Azul LUNES 10 4 Ana
Verde LUNES 15 12 Marta
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.Scanner;

enum Dia {
    LUNES, MARTES, MIERCOLES, JUEVES, VIERNES
}

class ReservaException extends Exception {
    public ReservaException(String mensaje) {
        super(mensaje);
    }
}

class Reserva implements Comparable<Reserva> {
    private String sala;
    private Dia dia;
    private int hora;
    private int personas;
    private String responsable;

    public Reserva(String sala, Dia dia, int hora, int personas, String responsable) {
        this.sala = sala;
        this.dia = dia;
        this.hora = hora;
        this.personas = personas;
        this.responsable = responsable;
    }

    public String getSala() {
        return sala;
    }

    public String getResponsable() {
        return responsable;
    }

    public boolean ocupa(String sala, Dia dia, int hora) {
        return this.sala.equals(sala) && this.dia == dia && this.hora == hora;
    }

    public String enAgenda() {
        return dia + " " + hora + ":00 " + responsable + " (" + personas + ")";
    }

    @Override
    public int compareTo(Reserva otra) {
        if (!sala.equals(otra.sala)) {
            return sala.compareTo(otra.sala);
        }
        if (dia != otra.dia) {
            return dia.ordinal() - otra.dia.ordinal();
        }
        return hora - otra.hora;
    }

    @Override
    public String toString() {
        return sala + " " + dia + " " + hora + " " + personas + " " + responsable;
    }
}

class Agenda {
    private HashMap<String, Integer> capacidad = new HashMap<>();
    private ArrayList<Reserva> reservas = new ArrayList<>();

    public void cargar(String archivo) throws FileNotFoundException {
        try (Scanner sc = new Scanner(new File(archivo))) {
            while (sc.hasNext()) {
                capacidad.put(sc.next(), sc.nextInt());
            }
        }
    }

    public static Dia dia(String texto) throws ReservaException {
        try {
            return Dia.valueOf(texto.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new ReservaException(texto + " no es un día hábil");
        }
    }

    private Reserva buscar(String sala, Dia dia, int hora) {
        for (Reserva r : reservas) {
            if (r.ocupa(sala, dia, hora)) {
                return r;
            }
        }
        return null;
    }

    public void reservar(String sala, String textoDia, int hora, int personas, String responsable)
            throws ReservaException {
        if (!capacidad.containsKey(sala)) {
            throw new ReservaException("no existe la sala " + sala);
        }
        Dia d = dia(textoDia);
        if (hora < 8 || hora > 19) {
            throw new ReservaException("las reservas empiezan entre las 8 y las 19");
        }
        if (personas > capacidad.get(sala)) {
            throw new ReservaException("la sala " + sala + " es para " + capacidad.get(sala) + " personas");
        }
        Reserva tomada = buscar(sala, d, hora);
        if (tomada != null) {
            throw new ReservaException(sala + " ya está reservada el " + d + " a las " + hora + ":00 por "
                    + tomada.getResponsable());
        }
        reservas.add(new Reserva(sala, d, hora, personas, responsable));
    }

    public void cancelar(String sala, Dia dia, int hora) throws ReservaException {
        Reserva r = buscar(sala, dia, hora);
        if (r == null) {
            throw new ReservaException("no hay reserva en " + sala + " el " + dia + " a las " + hora + ":00");
        }
        reservas.remove(r);
    }

    public ArrayList<Reserva> ordenadas() {
        ArrayList<Reserva> copia = new ArrayList<>(reservas);
        Collections.sort(copia);
        return copia;
    }
}

public class Main {
    public static void main(String[] args) {
        Agenda agenda = new Agenda();
        try {
            agenda.cargar("salas.txt");
        } catch (FileNotFoundException e) {
            System.out.println("No existe salas.txt");
            return;
        }
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            String orden = sc.next();
            String sala = sc.next();
            try {
                if (orden.equals("agenda")) {
                    int n = 0;
                    for (Reserva r : agenda.ordenadas()) {
                        if (r.getSala().equals(sala)) {
                            System.out.println(r.enAgenda());
                            n++;
                        }
                    }
                    if (n == 0) {
                        System.out.println(sala + " no tiene reservas");
                    }
                } else if (orden.equals("reservar")) {
                    String dia = sc.next();
                    int hora = sc.nextInt();
                    int personas = sc.nextInt();
                    String responsable = sc.next();
                    agenda.reservar(sala, dia, hora, personas, responsable);
                    System.out.println("Reservada " + sala + " el " + Agenda.dia(dia) + " a las " + hora + ":00 para "
                            + responsable);
                } else {
                    Dia d = Agenda.dia(sc.next());
                    int hora = sc.nextInt();
                    agenda.cancelar(sala, d, hora);
                    System.out.println("Cancelada " + sala + " el " + d + " a las " + hora + ":00");
                }
            } catch (ReservaException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
        ArrayList<Reserva> todas = agenda.ordenadas();
        try (PrintWriter salida = new PrintWriter("reservas.txt")) {
            for (Reserva r : todas) {
                salida.println(r);
            }
        } catch (FileNotFoundException e) {
            System.out.println("No pude guardar reservas.txt");
        }
        System.out.println("Reservas: " + todas.size());
    }
}
```

<!-- explicacion -->
El `enum` hace dos trabajos: rechaza los días que no son hábiles y da el orden de la semana con `ordinal()`, algo que el orden alfabético de los textos no lograría. `compareTo` ordena por sala, después por día y después por hora, y una sola llamada a `sort` sirve para la agenda y para el archivo. La conversión del día está en su propio método, que traduce la excepción de `valueOf` en una de la reserva, con el texto tal como lo escribió el usuario.

Este es el diagrama de clases de la solución:

```text
                +---------------------+
                | <<interfaz>>        |
                | Comparable<Reserva> |
                +---------------------+
                           ^
                           :
+-----------------------------------------------------+          +-----------+
| Reserva                                             |          | <<enum>>  |
+-----------------------------------------------------+          | Dia       |
| - sala: String                                      | *      1 +-----------+
| - dia: Dia                                          |----------| LUNES     |
| - hora: int                                         |          | MARTES    |
| - personas: int                                     |          | MIERCOLES |
| - responsable: String                               |          | JUEVES    |
+-----------------------------------------------------+          | VIERNES   |
| + getSala(): String                                 |          +-----------+
| + getResponsable(): String                          |
| + ocupa(sala: String, dia: Dia, hora: int): boolean |
| + enAgenda(): String                                |
| + compareTo(otra: Reserva): int                     |
| + toString(): String                                |
+-----------------------------------------------------+
                                      | *
                                      |
                                      <> 1
          +-------------------------------------------------------+
          | Agenda                                                |
          +-------------------------------------------------------+
          | - capacidad: HashMap<String,Integer>                  |
          | - reservas: ArrayList<Reserva>                        |
          +-------------------------------------------------------+
          | + cargar(archivo: String)                             |
          | + dia(texto: String): Dia {static}                    |
          | - buscar(sala: String, dia: Dia, hora: int): Reserva  |
          | + reservar(sala: String, textoDia: String, hora: int, |
          |            personas: int, responsable: String)        |
          | + cancelar(sala: String, dia: Dia, hora: int)         |
          | + ordenadas(): ArrayList<Reserva>                     |
          +-------------------------------------------------------+

    +-----------+
    | Exception |
    +-----------+
          ^
          |
+------------------+
| ReservaException |
+------------------+
```
