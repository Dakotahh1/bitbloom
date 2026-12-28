---
title: Días hasta el fin de semana
difficulty: facil
minutes: 10
tags:
  - enum
summary: Usa un enum de días para saber cuánto falta para el sábado.
hints:
  - Dia.valueOf(texto.toUpperCase()) convierte el texto en el valor del enum.
  - text: Un método esFinDeSemana() en el enum puede devolver this == SABADO || this == DOMINGO.
    after: 2
  - text: Los días hasta el sábado son SABADO.ordinal() - ordinal().
    after: 3
tests:
  - in: lunes miercoles sabado domingo viernes
    out: |
      LUNES: faltan 5 días para el sábado
      MIERCOLES: faltan 3 días para el sábado
      SABADO: fin de semana
      DOMINGO: fin de semana
      VIERNES: falta 1 día para el sábado
  - in: jueves
    out: |
      JUEVES: faltan 2 días para el sábado
  - in: Martes DOMINGO
    hidden: true
    out: |
      MARTES: faltan 4 días para el sábado
      DOMINGO: fin de semana
---

Escribe un `enum Dia` con los siete días, de `LUNES` a `DOMINGO`, sin tildes, y un método `esFinDeSemana()`. Lee días hasta que se acabe la entrada, sin tildes y escritos con cualquier combinación de mayúsculas y minúsculas. Por cada uno, muestra si es fin de semana o cuántos días faltan para el sábado.

Con la entrada `lunes miercoles sabado domingo viernes`, la salida es:

```output
LUNES: faltan 5 días para el sábado
MIERCOLES: faltan 3 días para el sábado
SABADO: fin de semana
DOMINGO: fin de semana
VIERNES: falta 1 día para el sábado
```

<!-- solucion -->
```java
import java.util.Scanner;

enum Dia {
    LUNES, MARTES, MIERCOLES, JUEVES, VIERNES, SABADO, DOMINGO;

    public boolean esFinDeSemana() {
        return this == SABADO || this == DOMINGO;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNext()) {
            Dia d = Dia.valueOf(sc.next().toUpperCase());
            if (d.esFinDeSemana()) {
                System.out.println(d + ": fin de semana");
            } else {
                int faltan = Dia.SABADO.ordinal() - d.ordinal();
                if (faltan == 1) {
                    System.out.println(d + ": falta 1 día para el sábado");
                } else {
                    System.out.println(d + ": faltan " + faltan + " días para el sábado");
                }
            }
        }
    }
}
```

<!-- explicacion -->
Los valores de un `enum` tienen un orden, el de su declaración, y `ordinal()` entrega la posición. Dentro del enum, `this` es el valor sobre el que se llamó el método, y se puede comparar con `==` porque cada valor existe una sola vez. Con textos, en cambio, habría que usar `equals` y cuidar cada letra.

<!-- pasos -->
1. El enum lleva los siete días en orden, y un método que dice si es sábado o domingo.
2. Pasa cada palabra a mayúsculas y conviértela en un día.
3. Si es fin de semana, dilo.
4. Si no, lo que falta es la posición del sábado menos la del día.

<!-- ojo -->
El viernes falta «1 día», en singular.
