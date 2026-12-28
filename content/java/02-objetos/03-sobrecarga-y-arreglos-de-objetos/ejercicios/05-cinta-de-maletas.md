---
title: La cinta de maletas
difficulty: media
minutes: 18
tags:
  - arreglo que crece
  - 'null'
  - sobrecarga
summary: Agrega y retira maletas de una cinta que duplica su espacio cuando se llena.
hints:
  - Cinta tiene dos atributos, un Maleta[] y la cantidad de maletas. Las ocupadas son siempre las primeras posiciones.
  - text: Para retirar, busca la posición, guarda la maleta en una variable, corre las siguientes un lugar a la izquierda y devuelve la que guardaste.
    after: 2
  - text: Para crecer, crea un arreglo del doble, copia las referencias y haz que el atributo apunte al nuevo.
    after: 3
tests:
  - in: |-
      2
      poner Ana 12.5
      poner Luis 8
      ver
      poner Rosa 20.4
      ver
      retirar Ana
      retirar Pedro
      ver
      fin
    out: |
      [Ana 12.5 kg, Luis 8.0 kg] 2 de 2
      [Ana 12.5 kg, Luis 8.0 kg, Rosa 20.4 kg] 3 de 4
      Retirada: Ana 12.5 kg
      No hay maletas de Pedro
      [Luis 8.0 kg, Rosa 20.4 kg] 2 de 4
  - in: |-
      1
      ver
      retirar Ana
      poner Ana 5
      retirar Ana
      ver
      fin
    out: |
      [] 0 de 1
      No hay maletas de Ana
      Retirada: Ana 5.0 kg
      [] 0 de 1
  - in: |-
      1
      poner Eva 1
      poner Eva 2
      poner Noe 3
      poner Eva 4
      poner Ian 5
      ver
      retirar Eva
      retirar Ian
      retirar Eva
      ver
      fin
    hidden: true
    out: |
      [Eva 1.0 kg, Eva 2.0 kg, Noe 3.0 kg, Eva 4.0 kg, Ian 5.0 kg] 5 de 8
      Retirada: Eva 1.0 kg
      Retirada: Ian 5.0 kg
      Retirada: Eva 2.0 kg
      [Noe 3.0 kg, Eva 4.0 kg] 2 de 8
---

En el terminal de buses, las maletas viajan en una cinta con una cantidad fija de espacios. Si la cinta se llena, se cambia por otra con el doble. La clase `Maleta` y el `main` ya están escritos. Completa la clase `Cinta`, que guarda las maletas en un arreglo:

- `Cinta(int espacios)`;
- `poner(Maleta m)`, que la deja al final, y `poner(String dueno, double kilos)`, que además crea la maleta;
- `retirar(String dueno)`, que saca y devuelve la primera maleta de esa persona, sin dejar huecos, o `null` si no tiene ninguna;
- `toString`, con las maletas entre corchetes, separadas por coma y espacio, y después cuántas hay de cuántos espacios.

Con esta entrada:

```text
2
poner Ana 12.5
poner Luis 8
ver
poner Rosa 20.4
ver
retirar Ana
retirar Pedro
ver
fin
```

la salida es:

```output
[Ana 12.5 kg, Luis 8.0 kg] 2 de 2
[Ana 12.5 kg, Luis 8.0 kg, Rosa 20.4 kg] 3 de 4
Retirada: Ana 12.5 kg
No hay maletas de Pedro
[Luis 8.0 kg, Rosa 20.4 kg] 2 de 4
```

<!-- plantilla -->
```java
import java.io.*;

class Maleta {
    private String dueno;
    private double kilos;

    public Maleta(String dueno, double kilos) {
        this.dueno = dueno;
        this.kilos = kilos;
    }

    public String getDueno() {
        return dueno;
    }

    @Override
    public String toString() {
        return dueno + " " + kilos + " kg";
    }
}

class Cinta {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Cinta cinta = new Cinta(Integer.parseInt(lector.readLine()));
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("poner")) {
                cinta.poner(p[1], Double.parseDouble(p[2]));
            } else if (p[0].equals("retirar")) {
                Maleta m = cinta.retirar(p[1]);
                if (m == null) {
                    System.out.println("No hay maletas de " + p[1]);
                } else {
                    System.out.println("Retirada: " + m);
                }
            } else {
                System.out.println(cinta);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Maleta {
    private String dueno;
    private double kilos;

    public Maleta(String dueno, double kilos) {
        this.dueno = dueno;
        this.kilos = kilos;
    }

    public String getDueno() {
        return dueno;
    }

    @Override
    public String toString() {
        return dueno + " " + kilos + " kg";
    }
}

class Cinta {
    private Maleta[] maletas;
    private int cantidad;

    public Cinta(int espacios) {
        maletas = new Maleta[espacios];
    }

    public void poner(Maleta m) {
        if (cantidad == maletas.length) {
            crecer();
        }
        maletas[cantidad] = m;
        cantidad++;
    }

    public void poner(String dueno, double kilos) {
        poner(new Maleta(dueno, kilos));
    }

    public Maleta retirar(String dueno) {
        for (int i = 0; i < cantidad; i++) {
            if (maletas[i].getDueno().equals(dueno)) {
                Maleta retirada = maletas[i];
                for (int j = i; j < cantidad - 1; j++) {
                    maletas[j] = maletas[j + 1];
                }
                cantidad--;
                maletas[cantidad] = null;
                return retirada;
            }
        }
        return null;
    }

    private void crecer() {
        Maleta[] mas = new Maleta[maletas.length * 2];
        for (int i = 0; i < cantidad; i++) {
            mas[i] = maletas[i];
        }
        maletas = mas;
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < cantidad; i++) {
            if (i > 0) {
                sb.append(", ");
            }
            sb.append(maletas[i]);
        }
        return sb + "] " + cantidad + " de " + maletas.length;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Cinta cinta = new Cinta(Integer.parseInt(lector.readLine()));
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("poner")) {
                cinta.poner(p[1], Double.parseDouble(p[2]));
            } else if (p[0].equals("retirar")) {
                Maleta m = cinta.retirar(p[1]);
                if (m == null) {
                    System.out.println("No hay maletas de " + p[1]);
                } else {
                    System.out.println("Retirada: " + m);
                }
            } else {
                System.out.println(cinta);
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`retirar` guarda la maleta en una variable antes de correr las demás; si no, la primera corrida la taparía. Devolver `null` cuando no hay ninguna deja que el `main` decida qué mostrar, y la clase `Cinta` no necesita imprimir nada. Al crecer, las maletas no se copian: el arreglo nuevo apunta a las mismas. Duplicar el espacio, en vez de sumar de a uno, hace que se copie pocas veces aunque lleguen muchas maletas. Las listas de Java que vienen en el próximo módulo trabajan así por dentro.

<!-- pasos -->
1. Guarda el arreglo de maletas y cuántas hay.
2. Al poner una, mira si la cinta está llena. Si lo está, crea un arreglo del doble y copia las maletas.
3. Deja la nueva en la primera posición libre y aumenta la cuenta.
4. Al retirar, busca la primera de esa persona y corre un lugar las que venían después.
5. El texto recorre solo las maletas que hay, con una coma entre ellas.

<!-- ojo -->
La cinta crece cuando llega una maleta y no queda espacio. Nunca se achica.
