---
title: La clase Hora
difficulty: dificil
minutes: 18
tags:
  - encapsulamiento
  - static
  - objetos inmutables
summary: Una hora que guarda solo minutos por dentro y no se puede modificar.
hints:
  - Guarda un solo atributo private final int minutos, los minutos desde la medianoche. getHora es minutos / 60 y getMinuto es minutos % 60.
  - text: sumarMinutos no cambia el objeto. Devuelve uno nuevo, new Hora(...), con el total dado la vuelta con % (24 * 60).
    after: 2
  - text: 'desdeTexto es static: separa el texto con split(":") y convierte cada parte con Integer.parseInt.'
    after: 3
tests:
  - in: 08:30 105 10:30
    out: |
      Termina a las 10:15
      A tiempo
  - in: 23:15 50 23:59
    out: |
      Termina a las 00:05
      Atrasada
  - in: 09:00 60 10:00
    hidden: true
    out: |
      Termina a las 10:00
      A tiempo
  - in: 00:00 0 00:00
    hidden: true
    out: |
      Termina a las 00:00
      A tiempo
---

Escribe una clase `Hora` que no se pueda modificar una vez creada. Por dentro guarda solo los minutos desde la medianoche, en un atributo privado, pero desde afuera se usa con horas y minutos:

- `Hora(int hora, int minuto)`, `int getHora()` e `int getMinuto()`;
- `Hora sumarMinutos(int m)`, que devuelve una hora nueva, dando la vuelta después de las 23:59;
- `boolean esAntesDe(Hora otra)`;
- `static Hora desdeTexto(String texto)`, que recibe una hora como `08:30`;
- `toString`, que la muestra en formato `HH:MM`.

Lee la hora de inicio de una actividad, su duración en minutos y la hora límite. Muestra a qué hora termina y si termina a tiempo, es decir, antes de la hora límite o justo en ella, o atrasada. Si la actividad pasa de la medianoche, siempre está atrasada.

Con la entrada `08:30 105 10:30`, la salida es:

```output
Termina a las 10:15
A tiempo
```

Con `23:15 50 23:59`:

```output
Termina a las 00:05
Atrasada
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Hora {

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

class Hora {
    private final int minutos;

    public Hora(int hora, int minuto) {
        this.minutos = hora * 60 + minuto;
    }

    public int getHora() {
        return minutos / 60;
    }

    public int getMinuto() {
        return minutos % 60;
    }

    public Hora sumarMinutos(int m) {
        int total = (minutos + m) % (24 * 60);
        return new Hora(total / 60, total % 60);
    }

    public boolean esAntesDe(Hora otra) {
        return minutos < otra.minutos;
    }

    public static Hora desdeTexto(String texto) {
        String[] partes = texto.split(":");
        return new Hora(Integer.parseInt(partes[0]), Integer.parseInt(partes[1]));
    }

    @Override
    public String toString() {
        return String.format("%02d:%02d", getHora(), getMinuto());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Hora inicio = Hora.desdeTexto(sc.next());
        int duracion = sc.nextInt();
        Hora limite = Hora.desdeTexto(sc.next());
        Hora fin = inicio.sumarMinutos(duracion);
        System.out.println("Termina a las " + fin);
        boolean pasoMedianoche = fin.esAntesDe(inicio);
        if (!pasoMedianoche && !limite.esAntesDe(fin)) {
            System.out.println("A tiempo");
        } else {
            System.out.println("Atrasada");
        }
    }
}
```

<!-- explicacion -->
Quien usa `Hora` ve horas y minutos, pero por dentro hay un solo número. Eso es encapsular: la representación podría cambiar mañana y el `main` no lo notaría. Guardar minutos hace fáciles las sumas y las comparaciones. Como la clase no tiene setters y su atributo es `final`, una hora nunca cambia: `sumarMinutos` entrega otra. `String` funciona igual. `esAntesDe` puede leer `otra.minutos` aunque sea privado, porque `private` protege a la clase, no a cada objeto. Si la hora final quedó antes que la de inicio, es que pasó de la medianoche.

<!-- pasos -->
1. Guarda solo los minutos desde la medianoche: las horas por 60, más los minutos.
2. La hora y el minuto salen de ahí con la división entera y el resto.
3. Al sumar, calcula el total, da la vuelta si pasa de un día y entrega una hora nueva.
4. Para leerla de un texto, córtalo en los dos puntos y convierte cada parte.
5. Está a tiempo si no pasó de la medianoche y no quedó después del límite.

<!-- ojo -->
Terminar justo en la hora límite es terminar a tiempo.

<!-- pregunta -->
```quiz
question: ¿Qué hora es 90 minutos después de las 23:00?
options:
  - "24:30"
  - "00:30"
  - "23:90"
answer: 1
explain: Son 1380 + 90 = 1470 minutos. Un día tiene 1440, así que quedan 30.
```
