---
title: Reloj digital
difficulty: media
minutes: 12
tags:
  - clases
  - String.format
summary: Avanza un reloj de segundo en segundo.
hints:
  - El método tic suma 1 a los segundos. Si llegan a 60, vuelven a 0 y se suma un minuto, y lo mismo con los minutos y las horas.
  - text: Para el texto, String.format("%02d:%02d:%02d", h, m, s) rellena con un cero a la izquierda.
    after: 2
tests:
  - in: 23 59 58 3
    out: |
      00:00:01
  - in: 8 5 0 65
    out: |
      08:06:05
  - in: 0 0 0 86400
    hidden: true
    out: |
      00:00:00
  - in: 12 0 0 0
    hidden: true
    out: |
      12:00:00
---

Escribe una clase `Reloj` con horas, minutos y segundos, un constructor que los reciba, un método `void tic()` que avance un segundo y un método `String texto()` que entregue la hora en formato `HH:MM:SS`. Después de las 23:59:59 viene las 00:00:00.

Lee una hora como tres enteros y una cantidad `n` de segundos. Avanza el reloj `n` veces con `tic` y muestra la hora final.

Con la entrada `23 59 58 3`, la salida es:

```output
00:00:01
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Reloj {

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

class Reloj {
    int h;
    int m;
    int s;

    Reloj(int h, int m, int s) {
        this.h = h;
        this.m = m;
        this.s = s;
    }

    void tic() {
        s++;
        if (s == 60) {
            s = 0;
            m++;
            if (m == 60) {
                m = 0;
                h = (h + 1) % 24;
            }
        }
    }

    String texto() {
        return String.format("%02d:%02d:%02d", h, m, s);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Reloj r = new Reloj(sc.nextInt(), sc.nextInt(), sc.nextInt());
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            r.tic();
        }
        System.out.println(r.texto());
    }
}
```

<!-- explicacion -->
Cada unidad solo se revisa cuando la anterior da la vuelta, por eso los `if` van uno dentro del otro. Para las horas, `% 24` hace la vuelta en una línea. Un reloj de pared funciona igual: el minutero solo se mueve cuando el segundero completa la vuelta.
