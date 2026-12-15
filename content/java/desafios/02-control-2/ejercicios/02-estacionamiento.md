---
title: Estacionamiento con lugares
difficulty: media
minutes: 15
tags:
  - arreglos en atributos
  - 'null'
summary: Asigna el primer lugar libre a cada auto que entra.
tests:
  - in: |-
      3
      entra AB1234
      entra CD5678
      entra AB1234
      sale AB1234
      entra EF9012
      entra GH3456
      entra IJ7890
      sale ZZ0000
      fin
    out: |
      AB1234 en el lugar 1
      CD5678 en el lugar 2
      AB1234 ya está adentro
      Sale AB1234
      EF9012 en el lugar 1
      GH3456 en el lugar 3
      Sin lugar para IJ7890
      ZZ0000 no está
      1: EF9012
      2: CD5678
      3: GH3456
  - in: |-
      1
      fin
    out: |
      1: libre
  - in: |-
      2
      entra A1
      sale A1
      sale A1
      entra B2
      entra C3
      sale B2
      entra D4
      fin
    hidden: true
    out: |
      A1 en el lugar 1
      Sale A1
      A1 no está
      B2 en el lugar 1
      C3 en el lugar 2
      Sale B2
      D4 en el lugar 1
      1: D4
      2: C3
---

Escribe una clase `Estacionamiento` con una cantidad fija de lugares, numerados desde 1. Guarda en un arreglo privado la patente estacionada en cada lugar, o `null` si está libre. Un auto que entra ocupa el primer lugar libre.

Lee la cantidad de lugares y después órdenes hasta `fin`:

- `entra patente`: muestra `patente en el lugar N`, `Sin lugar para patente` si está lleno, o `patente ya está adentro`.
- `sale patente`: muestra `Sale patente`, o `patente no está` si no está estacionado.

Al final, muestra cada lugar como `N: patente` o `N: libre`.

Con esta entrada:

```text
3
entra AB1234
entra CD5678
entra AB1234
sale AB1234
entra EF9012
entra GH3456
entra IJ7890
sale ZZ0000
fin
```

la salida es:

```output
AB1234 en el lugar 1
CD5678 en el lugar 2
AB1234 ya está adentro
Sale AB1234
EF9012 en el lugar 1
GH3456 en el lugar 3
Sin lugar para IJ7890
ZZ0000 no está
1: EF9012
2: CD5678
3: GH3456
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Estacionamiento {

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

class Estacionamiento {
    private String[] lugares;

    public Estacionamiento(int cantidad) {
        lugares = new String[cantidad];
    }

    private int buscar(String patente) {
        for (int i = 0; i < lugares.length; i++) {
            if (lugares[i] != null && lugares[i].equals(patente)) {
                return i;
            }
        }
        return -1;
    }

    // Devuelve el lugar asignado, 0 si está lleno o -1 si el auto ya estaba.
    public int entrar(String patente) {
        if (buscar(patente) != -1) {
            return -1;
        }
        for (int i = 0; i < lugares.length; i++) {
            if (lugares[i] == null) {
                lugares[i] = patente;
                return i + 1;
            }
        }
        return 0;
    }

    public boolean salir(String patente) {
        int i = buscar(patente);
        if (i == -1) {
            return false;
        }
        lugares[i] = null;
        return true;
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < lugares.length; i++) {
            sb.append(i + 1).append(": ").append(lugares[i] == null ? "libre" : lugares[i]);
            if (i < lugares.length - 1) {
                sb.append('\n');
            }
        }
        return sb.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Estacionamiento e = new Estacionamiento(sc.nextInt());
        String orden = sc.next();
        while (!orden.equals("fin")) {
            String patente = sc.next();
            if (orden.equals("entra")) {
                int lugar = e.entrar(patente);
                if (lugar > 0) {
                    System.out.println(patente + " en el lugar " + lugar);
                } else if (lugar == 0) {
                    System.out.println("Sin lugar para " + patente);
                } else {
                    System.out.println(patente + " ya está adentro");
                }
            } else if (e.salir(patente)) {
                System.out.println("Sale " + patente);
            } else {
                System.out.println(patente + " no está");
            }
            orden = sc.next();
        }
        System.out.println(e);
    }
}
```

<!-- explicacion -->
Un lugar libre es una posición en `null`, y salir es volver a dejarla así. Al buscar, `lugares[i] != null` va antes que `equals`: pedirle `equals` a un `null` detiene el programa. El orden de `&&` hace que la segunda parte ni se evalúe cuando la primera es falsa.
