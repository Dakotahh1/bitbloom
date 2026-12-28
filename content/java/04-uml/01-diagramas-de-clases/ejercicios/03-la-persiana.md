---
title: La persiana
difficulty: facil
minutes: 12
tags:
  - sobrecarga
  - del diagrama al código
summary: Programa operaciones sobrecargadas a partir de un diagrama.
hints:
  - bajar() cubre toda la ventana y bajar(cm) solo un poco más. Son dos métodos con el mismo nombre.
  - text: Math.min(cubierto + cm, altura) impide pasarse por abajo, y Math.max(cubierto - cm, 0) por arriba.
    after: 2
  - text: 'bajar() se puede escribir llamando a bajar(altura): nunca se pasa, porque la otra versión ya lo cuida.'
    after: 3
tests:
  - in: |-
      120
      bajar 30
      bajar 50
      subir 10
      bajar
      subir 45
      subir
    out: |
      Cubre 30 de 120 cm
      Cubre 80 de 120 cm
      Cubre 70 de 120 cm
      Cerrada
      Cubre 75 de 120 cm
      Abierta
  - in: |-
      90
      subir 5
      bajar 200
      bajar
      subir 90
    out: |
      Abierta
      Cerrada
      Cerrada
      Abierta
  - in: |-
      10
      bajar 9
      bajar 1
      subir 1
      subir 8
      subir 1
    hidden: true
    out: |
      Cubre 9 de 10 cm
      Cerrada
      Cubre 9 de 10 cm
      Cubre 1 de 10 cm
      Abierta
---

Escribe la clase `Persiana` de este diagrama:

```uml
class Persiana
  - altura: int
  - cubierto: int
  + Persiana(altura: int)
  + bajar()
  + bajar(cm: int)
  + subir()
  + subir(cm: int)
  + toString(): String
```

`altura` son los centímetros de la ventana y `cubierto` los que tapa la persiana, que parte arriba. Las versiones sin parámetro la bajan o la suben por completo. Las otras la mueven esos centímetros, sin pasarse de los extremos.

`toString` devuelve `Abierta` si no cubre nada, `Cerrada` si cubre toda la ventana, y si no `Cubre 30 de 120 cm`.

`Main` ya está escrito: lee la altura de la ventana y después una orden por línea hasta que se acabe la entrada, y muestra la persiana después de cada una. Con esta entrada:

```text
120
bajar 30
bajar 50
subir 10
bajar
subir 45
subir
```

la salida es:

```output
Cubre 30 de 120 cm
Cubre 80 de 120 cm
Cubre 70 de 120 cm
Cerrada
Cubre 75 de 120 cm
Abierta
```

<!-- plantilla -->
```java
import java.io.*;

class Persiana {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Persiana persiana = new Persiana(Integer.parseInt(lector.readLine()));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p.length == 1) {
                if (p[0].equals("bajar")) {
                    persiana.bajar();
                } else {
                    persiana.subir();
                }
            } else {
                int cm = Integer.parseInt(p[1]);
                if (p[0].equals("bajar")) {
                    persiana.bajar(cm);
                } else {
                    persiana.subir(cm);
                }
            }
            System.out.println(persiana);
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Persiana {
    private int altura;
    private int cubierto;

    public Persiana(int altura) {
        this.altura = altura;
    }

    public void bajar() {
        bajar(altura);
    }

    public void bajar(int cm) {
        cubierto = Math.min(cubierto + cm, altura);
    }

    public void subir() {
        subir(altura);
    }

    public void subir(int cm) {
        cubierto = Math.max(cubierto - cm, 0);
    }

    @Override
    public String toString() {
        if (cubierto == 0) {
            return "Abierta";
        }
        if (cubierto == altura) {
            return "Cerrada";
        }
        return "Cubre " + cubierto + " de " + altura + " cm";
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Persiana persiana = new Persiana(Integer.parseInt(lector.readLine()));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p.length == 1) {
                if (p[0].equals("bajar")) {
                    persiana.bajar();
                } else {
                    persiana.subir();
                }
            } else {
                int cm = Integer.parseInt(p[1]);
                if (p[0].equals("bajar")) {
                    persiana.bajar(cm);
                } else {
                    persiana.subir(cm);
                }
            }
            System.out.println(persiana);
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
En el diagrama, cada versión de `bajar` ocupa su propia línea, y en Java cada una es un método. La versión sin parámetro se apoya en la otra: bajar la altura completa cierra la persiana desde cualquier posición, porque `Math.min` ya cuida el extremo. Así la regla de no pasarse está escrita una sola vez.

<!-- pasos -->
1. Guarda la altura de la ventana. Lo cubierto parte en cero.
2. Bajar unos centímetros los suma, sin pasar de la altura.
3. Subir unos centímetros los resta, sin bajar de cero.
4. Las versiones sin parámetro llaman a las otras con la altura completa.
5. El texto revisa primero los dos extremos y después lo del medio.

<!-- ojo -->
La persiana parte arriba, sin cubrir nada.
