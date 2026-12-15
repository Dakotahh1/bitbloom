---
title: Horario de buses
difficulty: dificil
minutes: 18
tags:
  - split
  - Arrays.sort
  - String.format
summary: Ordena los horarios de un bus y responde cuál es la próxima salida.
tests:
  - in: |-
      18:30 07:15 12:00 09:45
      08:00
      12:00
      19:00
      fin
    out: |
      Salidas: 07:15 09:45 12:00 18:30
      09:45 (en 105 min)
      12:00 (en 0 min)
      No quedan buses
  - in: |-
      06:00
      05:59
      fin
    out: |
      Salidas: 06:00
      06:00 (en 1 min)
  - in: |-
      23:59 00:00 13:30
      00:00
      13:31
      23:59
      fin
    hidden: true
    out: |
      Salidas: 00:00 13:30 23:59
      00:00 (en 0 min)
      23:59 (en 628 min)
      23:59 (en 0 min)
  - in: |-
      10:10 10:05 10:20 10:00
      09:00
      10:06
      10:20
      10:21
      fin
    hidden: true
    out: |
      Salidas: 10:00 10:05 10:10 10:20
      10:00 (en 60 min)
      10:10 (en 4 min)
      10:20 (en 0 min)
      No quedan buses
---

En la primera línea llegan los horarios de salida de un bus, en formato `hh:mm`, separados por un espacio y sin orden. Después llegan consultas, una hora `hh:mm` por línea, hasta `fin`.

Muestra primero las salidas ordenadas. Después, para cada consulta, muestra la próxima salida, a esa misma hora o después, y cuántos minutos faltan; si ya salió el último bus del día, muestra `No quedan buses`.

Con esta entrada:

```text
18:30 07:15 12:00 09:45
08:00
12:00
19:00
fin
```

la salida es:

```output
Salidas: 07:15 09:45 12:00 18:30
09:45 (en 105 min)
12:00 (en 0 min)
No quedan buses
```

<!-- solucion -->
```java
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    static int aMinutos(String hora) {
        String[] partes = hora.split(":");
        return Integer.parseInt(partes[0]) * 60 + Integer.parseInt(partes[1]);
    }

    static String aTexto(int minutos) {
        return String.format("%02d:%02d", minutos / 60, minutos % 60);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] horas = sc.nextLine().trim().split(" ");
        int[] salidas = new int[horas.length];
        for (int i = 0; i < horas.length; i++) {
            salidas[i] = aMinutos(horas[i]);
        }
        Arrays.sort(salidas);
        StringBuilder linea = new StringBuilder("Salidas:");
        for (int s : salidas) {
            linea.append(' ').append(aTexto(s));
        }
        System.out.println(linea);
        String consulta = sc.next();
        while (!consulta.equals("fin")) {
            int ahora = aMinutos(consulta);
            int proxima = -1;
            for (int s : salidas) {
                if (s >= ahora) {
                    proxima = s;
                    break;
                }
            }
            if (proxima == -1) {
                System.out.println("No quedan buses");
            } else {
                System.out.println(aTexto(proxima) + " (en " + (proxima - ahora) + " min)");
            }
            consulta = sc.next();
        }
    }
}
```

<!-- explicacion -->
Como texto, las horas se pueden ordenar, pero no restar. Pasarlas a minutos desde la medianoche las vuelve números que se ordenan con `Arrays.sort` y se restan directo. `aTexto` hace el camino inverso con `%02d`, que agrega el cero de `07:15`. Como el arreglo queda ordenado, la primera salida que no es anterior a la consulta es la próxima, y el `break` deja de buscar. Cada `append` devuelve el mismo `StringBuilder`, así que se pueden encadenar.
