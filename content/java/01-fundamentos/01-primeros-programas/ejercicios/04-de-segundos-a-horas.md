---
title: De segundos a horas
difficulty: media
minutes: 8
tags:
  - división entera
  - printf
summary: Convierte una cantidad de segundos al formato H:MM:SS.
hints:
  - Las horas son segundos / 3600. Lo que sobra, segundos % 3600, se reparte en minutos y segundos.
  - text: 'Con %02d el número ocupa al menos 2 cifras, con un 0 a la izquierda: printf("%d:%02d:%02d%n", h, m, s);'
    after: 2
tests:
  - in: '3725'
    out: |
      1:02:05
  - in: '59'
    out: |
      0:00:59
  - in: '86399'
    hidden: true
    out: |
      23:59:59
  - in: '0'
    hidden: true
    out: |
      0:00:00
---

Un cronómetro guarda el tiempo en segundos. Lee esa cantidad, un entero, y muéstrala como horas, minutos y segundos en el formato `H:MM:SS`: los minutos y los segundos siempre con dos cifras.

Con la entrada `3725`, la salida es:

```output
1:02:05
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int total = sc.nextInt();
        int horas = total / 3600;
        int minutos = total % 3600 / 60;
        int segundos = total % 60;
        System.out.printf("%d:%02d:%02d%n", horas, minutos, segundos);
    }
}
```

<!-- explicacion -->
`total % 3600` son los segundos que no alcanzan a formar una hora; dividirlos por 60 da los minutos. Los segundos sueltos salen directo con `total % 60`, porque cada hora y cada minuto son múltiplos de 60.
