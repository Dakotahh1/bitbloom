---
title: Comandos para un robot
difficulty: dificil
minutes: 15
tags:
  - switch con String
  - while
  - Math.abs
summary: Mueve un robot por una cuadrícula con órdenes de texto y muestra dónde termina.
hints:
  - Guarda la posición en dos enteros, x e y. Norte suma a y, sur le resta, este suma a x y oeste le resta.
  - text: 'Lee siempre la dirección y los pasos, aunque la dirección no exista: así la siguiente lectura queda en la orden que sigue.'
    after: 2
  - text: La distancia al inicio, contando cuadras, es Math.abs(x) + Math.abs(y).
    after: 3
tests:
  - in: |-
      norte 3
      este 5
      sur 1
      saltar 2
      oeste 2
      fin
    out: |
      Comando desconocido: saltar
      Posición: (3, 2)
      Pasos: 11
      Distancia al inicio: 5
  - in: fin
    out: |
      Posición: (0, 0)
      Pasos: 0
      Distancia al inicio: 0
  - in: |-
      SUR 4
      Oeste 4
      norte 10
      fin
    hidden: true
    out: |
      Posición: (-4, 6)
      Pasos: 18
      Distancia al inicio: 10
  - in: |-
      este 1
      Este 1
      ESTE 1
      girar 9
      fin
    hidden: true
    out: |
      Comando desconocido: girar
      Posición: (3, 0)
      Pasos: 3
      Distancia al inicio: 3
---

Un robot parte en la posición (0, 0) de una cuadrícula. Lee órdenes hasta `fin`: cada una es una dirección, `norte`, `sur`, `este` u `oeste`, escrita con mayúsculas o minúsculas, seguida de los pasos que avanza en esa dirección. Norte y sur cambian la coordenada `y`; este y oeste, la `x`.

Si la dirección no existe, muestra `Comando desconocido:` y la palabra, y no muevas el robot. Al final, muestra la posición, cuántos pasos dio en total y a cuántas cuadras quedó del inicio, contando solo movimientos en las cuatro direcciones.

Con esta entrada:

```text
norte 3
este 5
sur 1
saltar 2
oeste 2
fin
```

la salida es:

```output
Comando desconocido: saltar
Posición: (3, 2)
Pasos: 11
Distancia al inicio: 5
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = 0;
        int y = 0;
        int pasos = 0;
        String direccion = sc.next();
        while (!direccion.equals("fin")) {
            int n = sc.nextInt();
            boolean conocida = true;
            switch (direccion.toLowerCase()) {
                case "norte":
                    y += n;
                    break;
                case "sur":
                    y -= n;
                    break;
                case "este":
                    x += n;
                    break;
                case "oeste":
                    x -= n;
                    break;
                default:
                    conocida = false;
                    System.out.println("Comando desconocido: " + direccion);
            }
            if (conocida) {
                pasos += n;
            }
            direccion = sc.next();
        }
        System.out.println("Posición: (" + x + ", " + y + ")");
        System.out.println("Pasos: " + pasos);
        System.out.println("Distancia al inicio: " + (Math.abs(x) + Math.abs(y)));
    }
}
```

<!-- explicacion -->
El número se lee antes del `switch`, aunque la dirección no exista. Si solo lo leyeras en los casos conocidos, el `2` de `saltar 2` quedaría esperando y el siguiente `sc.next()` lo tomaría como si fuera una dirección. Los paréntesis alrededor de `Math.abs(x) + Math.abs(y)` hacen la suma antes de unirla al texto; sin ellos se mostraría `32` en vez de `5`.

<!-- pasos -->
1. Parte en la posición 0, 0, con cero pasos, y lee la primera palabra.
2. Hasta que llegue la palabra de término, lee también cuántos pasos son.
3. Según la dirección, suma o resta en la coordenada que corresponde.
4. Si la dirección no existe, muestra el aviso y no cuentes esos pasos.
5. Al final, la distancia es la suma de las dos coordenadas sin su signo.

<!-- ojo -->
Los pasos de un comando desconocido se leen igual, pero no se suman.

<!-- pregunta -->
```quiz
question: El robot hace norte 2, oeste 3 y sur 2. ¿A cuántas cuadras queda del inicio?
options:
  - "7"
  - "3"
  - "1"
answer: 1
explain: "Dio 7 pasos, pero norte y sur se anulan: queda en (-3, 0)."
```
