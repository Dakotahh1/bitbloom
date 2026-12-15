---
title: Menú de conversiones
difficulty: facil
minutes: 12
tags:
  - menús
  - métodos
summary: Un menú que convierte distancias, temperaturas y pesos.
hints:
  - Escribe un método por conversión, que reciba el valor y muestre la línea con printf.
  - text: Antes de leer la opción, pregunta con hasNextInt(). Si no es un entero, sácala con next() y muestra el aviso.
    after: 2
  - text: Con la opción 0, muestra el mensaje y sal del ciclo con break, aunque queden datos en la entrada.
    after: 3
tests:
  - in: |-
      1 10
      2 25
      7
      x
      3 3
      0
      1 5
    out: |
      10.00 km = 6.21 mi
      25.00 °C = 77.00 °F
      Opción inválida: 7
      x no es una opción
      3.00 kg = 6.61 lb
      Hasta luego
  - in: |-
      2 -40
      0
    out: |
      -40.00 °C = -40.00 °F
      Hasta luego
  - in: |-
      3 0.5
      1 42.2
      9
      2 36.6
    hidden: true
    out: |
      0.50 kg = 1.10 lb
      42.20 km = 26.22 mi
      Opción inválida: 9
      36.60 °C = 97.88 °F
---

Escribe un conversor con tres opciones: `1` convierte kilómetros a millas, multiplicando por 0.621371; `2` convierte grados Celsius a Fahrenheit, con °F = °C × 9 / 5 + 32, y `3` convierte kilos a libras, multiplicando por 2.20462. La opción `0` muestra `Hasta luego` y termina.

Lee opciones hasta que se acabe la entrada o llegue el `0`. Después de las opciones 1, 2 y 3 viene el valor a convertir. Muestra los dos valores con dos decimales. Si la opción es otro número, muestra `Opción inválida: ` y el número; si no es un número, muestra el dato y `no es una opción`. No muestres el menú ni mensajes para pedir datos.

Con esta entrada:

```text
1 10
2 25
7
x
3 3
0
1 5
```

la salida es:

```output
10.00 km = 6.21 mi
25.00 °C = 77.00 °F
Opción inválida: 7
x no es una opción
3.00 kg = 6.61 lb
Hasta luego
```

<!-- solucion -->
```java
import java.util.Scanner;

public class Main {
    static void kilometros(double km) {
        System.out.printf("%.2f km = %.2f mi%n", km, km * 0.621371);
    }

    static void celsius(double c) {
        System.out.printf("%.2f °C = %.2f °F%n", c, c * 9 / 5 + 32);
    }

    static void kilos(double kg) {
        System.out.printf("%.2f kg = %.2f lb%n", kg, kg * 2.20462);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            if (!sc.hasNextInt()) {
                System.out.println(sc.next() + " no es una opción");
                continue;
            }
            int opcion = sc.nextInt();
            if (opcion == 0) {
                System.out.println("Hasta luego");
                break;
            }
            switch (opcion) {
                case 1:
                    kilometros(sc.nextDouble());
                    break;
                case 2:
                    celsius(sc.nextDouble());
                    break;
                case 3:
                    kilos(sc.nextDouble());
                    break;
                default:
                    System.out.println("Opción inválida: " + opcion);
            }
        }
    }
}
```

<!-- explicacion -->
Cada conversión vive en su propio método, así que el ciclo principal solo decide qué método llamar. Revisar con `hasNextInt()` antes de leer evita la excepción, y el `next()` saca el dato malo para que el ciclo pueda seguir. El `break` sale del `while` en cuanto llega el `0`, y por eso el `1 5` del final nunca se procesa.
