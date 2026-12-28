---
title: Vehículos y camiones
difficulty: facil
minutes: 8
tags:
  - extends
  - super.toString
summary: Un camión que extiende el toString de un vehículo.
hints:
  - Camion extends Vehiculo y agrega la carga en toneladas.
  - text: 'En el toString de Camion, usa super.toString() y agrégale la carga: super.toString() + ", carga " + carga + " t".'
    after: 2
tests:
  - in: |-
      V AB1234
      C CD5678 12
      avanzar AB1234 150
      avanzar CD5678 40
      avanzar AB1234 20
    out: |
      AB1234, 170 km
      CD5678, 40 km, carga 12 t
  - in: C XY0000 5
    out: |
      XY0000, 0 km, carga 5 t
  - in: |-
      V A1
      V B2
      avanzar B2 7
    hidden: true
    out: |
      A1, 0 km
      B2, 7 km
---

`Vehiculo` y el `main` ya están escritos. Completa `Camion`: es un vehículo que además lleva una carga en toneladas, y su `toString` agrega la carga al texto del vehículo.

Con esta entrada:

```text
V AB1234
C CD5678 12
avanzar AB1234 150
avanzar CD5678 40
avanzar AB1234 20
```

la salida es:

```output
AB1234, 170 km
CD5678, 40 km, carga 12 t
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Vehiculo {
    private String patente;
    private int kilometros;

    public Vehiculo(String patente) {
        this.patente = patente;
    }

    public String getPatente() {
        return patente;
    }

    public void avanzar(int km) {
        kilometros += km;
    }

    @Override
    public String toString() {
        return patente + ", " + kilometros + " km";
    }
}

class Camion {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Vehiculo> flota = new ArrayList<>();
        while (sc.hasNext()) {
            String orden = sc.next();
            if (orden.equals("V")) {
                flota.add(new Vehiculo(sc.next()));
            } else if (orden.equals("C")) {
                flota.add(new Camion(sc.next(), sc.nextInt()));
            } else {
                String patente = sc.next();
                int km = sc.nextInt();
                for (Vehiculo v : flota) {
                    if (v.getPatente().equals(patente)) {
                        v.avanzar(km);
                    }
                }
            }
        }
        for (Vehiculo v : flota) {
            System.out.println(v);
        }
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Vehiculo {
    private String patente;
    private int kilometros;

    public Vehiculo(String patente) {
        this.patente = patente;
    }

    public String getPatente() {
        return patente;
    }

    public void avanzar(int km) {
        kilometros += km;
    }

    @Override
    public String toString() {
        return patente + ", " + kilometros + " km";
    }
}

class Camion extends Vehiculo {
    private int carga;

    public Camion(String patente, int carga) {
        super(patente);
        this.carga = carga;
    }

    @Override
    public String toString() {
        return super.toString() + ", carga " + carga + " t";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Vehiculo> flota = new ArrayList<>();
        while (sc.hasNext()) {
            String orden = sc.next();
            if (orden.equals("V")) {
                flota.add(new Vehiculo(sc.next()));
            } else if (orden.equals("C")) {
                flota.add(new Camion(sc.next(), sc.nextInt()));
            } else {
                String patente = sc.next();
                int km = sc.nextInt();
                for (Vehiculo v : flota) {
                    if (v.getPatente().equals(patente)) {
                        v.avanzar(km);
                    }
                }
            }
        }
        for (Vehiculo v : flota) {
            System.out.println(v);
        }
    }
}
```

<!-- explicacion -->
`super.toString()` reutiliza el texto del vehículo, incluidos sus kilómetros, que son privados y `Camion` no podría leer directamente. Si mañana el vehículo muestra también la marca, el camión la mostrará sin cambiar nada.

<!-- pasos -->
1. Un camión es un vehículo: dilo en la primera línea de su clase.
2. Agrega un atributo para la carga.
3. El constructor le pasa la patente a su superclase y guarda la carga.
4. Para el texto, pide el del vehículo y agrégale la carga.

<!-- ojo -->
Avanzar y los kilómetros ya funcionan en un camión. No los vuelvas a escribir.
