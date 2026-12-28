---
title: La red de puntos limpios
difficulty: dificil
minutes: 50
tags:
  - Fichero
  - Bolsa
  - colección de colecciones
summary: Agrupa por material las entregas de cada punto de reciclaje y resume el estado de toda la red.
forbid:
  - listas
  - mapas
tests:
  - in: |-
      abrir Plaza 100
      abrir Estadio 50
      abrir Plaza 80
      dejar Plaza Ana vidrio 40
      dejar Plaza Luis papel 35
      dejar Plaza Ana papel 25
      dejar Estadio Ana vidrio 60
      dejar Museo Luis vidrio 5
      resumen
      vecino Ana
      camion vidrio
      camion vidrio
      resumen
      vecino Ana
      vecino Marta
      fin
    out: |
      Plaza abre con capacidad para 100 kg
      Estadio abre con capacidad para 50 kg
      Plaza ya está en la red
      Plaza recibe 40 kg de vidrio
      Plaza recibe 35 kg de papel
      Plaza recibe 25 kg de papel
      Estadio recibe 60 kg de vidrio
      No existe el punto Museo
      Sobrepasados: 1, llenos: 1, con espacio: 0
      Ana dejó 40 kg de vidrio, 25 kg de papel, 60 kg de vidrio
      El camión se lleva 100 kg de vidrio
      No hay vidrio para llevar
      Sobrepasados: 0, llenos: 0, con espacio: 2
      Ana dejó 25 kg de papel
      Marta no tiene entregas
  - in: |-
      resumen
      vecino Ana
      camion papel
      abrir Feria 0
      resumen
      dejar Feria Ana latas 1
      resumen
      vecino Ana
      vecino Ana
      camion latas
      vecino Ana
      resumen
      fin
    out: |
      Sobrepasados: 0, llenos: 0, con espacio: 0
      Ana no tiene entregas
      No hay papel para llevar
      Feria abre con capacidad para 0 kg
      Sobrepasados: 0, llenos: 1, con espacio: 0
      Feria recibe 1 kg de latas
      Sobrepasados: 1, llenos: 0, con espacio: 0
      Ana dejó 1 kg de latas
      Ana dejó 1 kg de latas
      El camión se lleva 1 kg de latas
      Ana no tiene entregas
      Sobrepasados: 0, llenos: 1, con espacio: 0
  - in: |-
      abrir Norte 30
      abrir Sur 30
      abrir Centro 30
      abrir Cerro 30
      dejar Sur Eva papel 10
      dejar Sur Eva vidrio 5
      dejar Sur Eva papel 15
      dejar Norte Eva vidrio 30
      dejar Centro Leo papel 31
      dejar Centro Eva papel 4
      dejar Centro Leo pilas 2
      resumen
      vecino Eva
      vecino Leo
      dejar Cerro Leo papel 30
      resumen
      camion papel
      resumen
      vecino Leo
      vecino Eva
      dejar Sur Leo papel 7
      vecino Leo
      camion papel
      fin
    hidden: true
    out: |
      Norte abre con capacidad para 30 kg
      Sur abre con capacidad para 30 kg
      Centro abre con capacidad para 30 kg
      Cerro abre con capacidad para 30 kg
      Sur recibe 10 kg de papel
      Sur recibe 5 kg de vidrio
      Sur recibe 15 kg de papel
      Norte recibe 30 kg de vidrio
      Centro recibe 31 kg de papel
      Centro recibe 4 kg de papel
      Centro recibe 2 kg de pilas
      Sobrepasados: 1, llenos: 2, con espacio: 1
      Eva dejó 30 kg de vidrio, 10 kg de papel, 15 kg de papel, 5 kg de vidrio, 4 kg de papel
      Leo dejó 31 kg de papel, 2 kg de pilas
      Cerro recibe 30 kg de papel
      Sobrepasados: 1, llenos: 3, con espacio: 0
      El camión se lleva 90 kg de papel
      Sobrepasados: 0, llenos: 1, con espacio: 3
      Leo dejó 2 kg de pilas
      Eva dejó 30 kg de vidrio, 5 kg de vidrio
      Sur recibe 7 kg de papel
      Leo dejó 7 kg de papel, 2 kg de pilas
      El camión se lleva 7 kg de papel
  - in: |-
      abrir A 5
      dejar A x m1 1
      dejar A x m2 1
      dejar A x m3 1
      dejar A y m4 1
      dejar A y m1 1
      resumen
      vecino x
      vecino y
      dejar A x m1 9
      vecino x
      camion m1
      camion m2
      camion m4
      vecino y
      vecino x
      resumen
      abrir A 9
      abrir B 9
      dejar B y m3 2
      camion m3
      resumen
      fin
    hidden: true
    out: |
      A abre con capacidad para 5 kg
      A recibe 1 kg de m1
      A recibe 1 kg de m2
      A recibe 1 kg de m3
      A recibe 1 kg de m4
      A recibe 1 kg de m1
      Sobrepasados: 0, llenos: 1, con espacio: 0
      x dejó 1 kg de m1, 1 kg de m2, 1 kg de m3
      y dejó 1 kg de m1, 1 kg de m4
      A recibe 9 kg de m1
      x dejó 1 kg de m1, 9 kg de m1, 1 kg de m2, 1 kg de m3
      El camión se lleva 11 kg de m1
      El camión se lleva 1 kg de m2
      El camión se lleva 1 kg de m4
      y no tiene entregas
      x dejó 1 kg de m3
      Sobrepasados: 0, llenos: 0, con espacio: 1
      A ya está en la red
      B abre con capacidad para 9 kg
      B recibe 2 kg de m3
      El camión se lleva 3 kg de m3
      Sobrepasados: 0, llenos: 0, con espacio: 2
---

Una comuna tiene una red de puntos limpios donde los vecinos dejan material para reciclar. Cada punto tiene una capacidad en kilos, pero la gente deja sus bolsas aunque esté lleno. La clase `Entrega` ya está escrita. Escribe `PuntoLimpio` y `Red`:

```uml
class Red
  - puntos: Fichero
  + abrir(nombre: String, capacidad: int): boolean
  + recibir(punto: String, e: Entrega): boolean
  + retirar(material: String): int
  + entregasDe(vecino: String): Bolsa
  + resumen(): int[]

class PuntoLimpio
  - capacidad: int
  - materiales: Fichero
  + PuntoLimpio(capacidad: int)
  + recibir(e: Entrega)
  + retirar(material: String): int
  + entregasDe(vecino: String): Bolsa
  + estado(): int

class Entrega
  - vecino: String
  - material: String
  - kilos: int
  + getVecino(): String
  + getMaterial(): String
  + getKilos(): int

Red "1" *-- "*" PuntoLimpio
PuntoLimpio "1" o-- "*" Entrega
```

`PuntoLimpio` guarda sus entregas en un `Fichero` cuya clave es el material y cuyo valor es una `Bolsa` con todas las entregas de ese material.

- `recibir` guarda la entrega. La primera vez que llega un material, crea su `Bolsa`.
- `retirar` se lleva todo lo que hay de un material y devuelve cuántos kilos eran, o 0 si no había.
- `entregasDe` devuelve una `Bolsa` nueva con las entregas de ese vecino: material por material, en el orden en que llegaron. Si no tiene, la `Bolsa` va vacía.
- `estado` devuelve 1 si hay más kilos que la capacidad, 0 si hay justo esa cantidad y -1 si queda espacio.

`Red` guarda sus puntos en un `Fichero` cuya clave es el nombre.

- `abrir` crea el punto y lo agrega. Devuelve `false` si ya existe uno con ese nombre.
- `recibir` le pasa la entrega al punto. Devuelve `false` si el punto no existe.
- `retirar` manda un camión a todos los puntos por un material y devuelve los kilos que juntó.
- `entregasDe` reúne las entregas del vecino en toda la red, punto por punto en el orden en que se abrieron. Devuelve `null` si no tiene ninguna.
- `resumen` devuelve un arreglo con tres cantidades: los puntos sobrepasados, los que están justo llenos y los que tienen espacio.

Los métodos de `Red` se apoyan en los de `PuntoLimpio`. Dispones de dos colecciones que ya existen:

| `Fichero` | Qué hace |
| --- | --- |
| `boolean archivar(String clave, Object o)` | guarda el objeto con esa clave, o devuelve `false` si la clave ya está |
| `Object buscar(String clave)` | entrega el objeto de esa clave, o `null` |
| `Object botar(String clave)` | saca y entrega el objeto de esa clave, o `null` |
| `Bolsa todos()` | una `Bolsa` nueva con todos los objetos, en el orden en que llegaron |

| `Bolsa` | Qué hace |
| --- | --- |
| `void meter(Object o)` | agrega el objeto al final |
| `Object ver(int i)` | entrega el de la posición `i`, contando desde 0 |
| `Object sacar(int i)` | saca y entrega el de la posición `i`; los que siguen se corren |
| `int cuantos()` | cuántos objetos hay |

Como en una cátedra, usa las colecciones solo a través de sus métodos, sin escribirlas ni agregarles nada. Tampoco entregues a otra clase una colección guardada en un atributo: si un método devuelve una, tiene que ser nueva.

`Main` ya está escrito y lee órdenes hasta `fin`. Con esta entrada:

```text
abrir Plaza 100
abrir Estadio 50
abrir Plaza 80
dejar Plaza Ana vidrio 40
dejar Plaza Luis papel 35
dejar Plaza Ana papel 25
dejar Estadio Ana vidrio 60
dejar Museo Luis vidrio 5
resumen
vecino Ana
camion vidrio
camion vidrio
resumen
vecino Ana
vecino Marta
fin
```

la salida es:

```output
Plaza abre con capacidad para 100 kg
Estadio abre con capacidad para 50 kg
Plaza ya está en la red
Plaza recibe 40 kg de vidrio
Plaza recibe 35 kg de papel
Plaza recibe 25 kg de papel
Estadio recibe 60 kg de vidrio
No existe el punto Museo
Sobrepasados: 1, llenos: 1, con espacio: 0
Ana dejó 40 kg de vidrio, 25 kg de papel, 60 kg de vidrio
El camión se lleva 100 kg de vidrio
No hay vidrio para llevar
Sobrepasados: 0, llenos: 0, con espacio: 2
Ana dejó 25 kg de papel
Marta no tiene entregas
```

<!-- plantilla -->
```java
import java.io.*;

class Entrega {
    private String vecino;
    private String material;
    private int kilos;

    public Entrega(String vecino, String material, int kilos) {
        this.vecino = vecino;
        this.material = material;
        this.kilos = kilos;
    }

    public String getVecino() {
        return vecino;
    }

    public String getMaterial() {
        return material;
    }

    public int getKilos() {
        return kilos;
    }
}

class PuntoLimpio {

}

class Red {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Red red = new Red();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("abrir")) {
                if (red.abrir(p[1], Integer.parseInt(p[2]))) {
                    System.out.println(p[1] + " abre con capacidad para " + p[2] + " kg");
                } else {
                    System.out.println(p[1] + " ya está en la red");
                }
            } else if (p[0].equals("dejar")) {
                if (red.recibir(p[1], new Entrega(p[2], p[3], Integer.parseInt(p[4])))) {
                    System.out.println(p[1] + " recibe " + p[4] + " kg de " + p[3]);
                } else {
                    System.out.println("No existe el punto " + p[1]);
                }
            } else if (p[0].equals("camion")) {
                int kilos = red.retirar(p[1]);
                if (kilos == 0) {
                    System.out.println("No hay " + p[1] + " para llevar");
                } else {
                    System.out.println("El camión se lleva " + kilos + " kg de " + p[1]);
                }
            } else if (p[0].equals("vecino")) {
                mostrar(p[1], red.entregasDe(p[1]));
            } else {
                int[] r = red.resumen();
                System.out.println("Sobrepasados: " + r[0] + ", llenos: " + r[1] + ", con espacio: " + r[2]);
            }
            linea = lector.readLine();
        }
    }

    // Va sacando las entregas de la Bolsa a medida que las muestra.
    static void mostrar(String vecino, Bolsa entregas) {
        if (entregas == null) {
            System.out.println(vecino + " no tiene entregas");
            return;
        }
        String texto = "";
        while (entregas.cuantos() > 0) {
            Entrega e = (Entrega) entregas.sacar(0);
            texto += (texto.isEmpty() ? "" : ", ") + e.getKilos() + " kg de " + e.getMaterial();
        }
        System.out.println(vecino + " dejó " + texto);
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Entrega {
    private String vecino;
    private String material;
    private int kilos;

    public Entrega(String vecino, String material, int kilos) {
        this.vecino = vecino;
        this.material = material;
        this.kilos = kilos;
    }

    public String getVecino() {
        return vecino;
    }

    public String getMaterial() {
        return material;
    }

    public int getKilos() {
        return kilos;
    }
}

class PuntoLimpio {
    private int capacidad;
    private Fichero materiales = new Fichero();

    public PuntoLimpio(int capacidad) {
        this.capacidad = capacidad;
    }

    public void recibir(Entrega e) {
        Bolsa entregas = (Bolsa) materiales.buscar(e.getMaterial());
        if (entregas == null) {
            entregas = new Bolsa();
            materiales.archivar(e.getMaterial(), entregas);
        }
        entregas.meter(e);
    }

    private int kilos(Bolsa entregas) {
        int total = 0;
        for (int i = 0; i < entregas.cuantos(); i++) {
            Entrega e = (Entrega) entregas.ver(i);
            total += e.getKilos();
        }
        return total;
    }

    public int retirar(String material) {
        Bolsa entregas = (Bolsa) materiales.botar(material);
        return entregas == null ? 0 : kilos(entregas);
    }

    public Bolsa entregasDe(String vecino) {
        Bolsa suyas = new Bolsa();
        Bolsa todos = materiales.todos();
        for (int i = 0; i < todos.cuantos(); i++) {
            Bolsa entregas = (Bolsa) todos.ver(i);
            for (int k = 0; k < entregas.cuantos(); k++) {
                Entrega e = (Entrega) entregas.ver(k);
                if (e.getVecino().equals(vecino)) {
                    suyas.meter(e);
                }
            }
        }
        return suyas;
    }

    public int estado() {
        int total = 0;
        Bolsa todos = materiales.todos();
        for (int i = 0; i < todos.cuantos(); i++) {
            total += kilos((Bolsa) todos.ver(i));
        }
        if (total > capacidad) {
            return 1;
        }
        return total == capacidad ? 0 : -1;
    }
}

class Red {
    private Fichero puntos = new Fichero();

    public boolean abrir(String nombre, int capacidad) {
        return puntos.archivar(nombre, new PuntoLimpio(capacidad));
    }

    public boolean recibir(String punto, Entrega e) {
        PuntoLimpio p = (PuntoLimpio) puntos.buscar(punto);
        if (p == null) {
            return false;
        }
        p.recibir(e);
        return true;
    }

    public int retirar(String material) {
        int kilos = 0;
        Bolsa todos = puntos.todos();
        for (int i = 0; i < todos.cuantos(); i++) {
            PuntoLimpio p = (PuntoLimpio) todos.ver(i);
            kilos += p.retirar(material);
        }
        return kilos;
    }

    public Bolsa entregasDe(String vecino) {
        Bolsa todas = new Bolsa();
        Bolsa todos = puntos.todos();
        for (int i = 0; i < todos.cuantos(); i++) {
            PuntoLimpio p = (PuntoLimpio) todos.ver(i);
            Bolsa suyas = p.entregasDe(vecino);
            for (int k = 0; k < suyas.cuantos(); k++) {
                todas.meter(suyas.ver(k));
            }
        }
        return todas.cuantos() == 0 ? null : todas;
    }

    public int[] resumen() {
        int[] cuenta = new int[3];
        Bolsa todos = puntos.todos();
        for (int i = 0; i < todos.cuantos(); i++) {
            PuntoLimpio p = (PuntoLimpio) todos.ver(i);
            cuenta[1 - p.estado()]++;
        }
        return cuenta;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Red red = new Red();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("abrir")) {
                if (red.abrir(p[1], Integer.parseInt(p[2]))) {
                    System.out.println(p[1] + " abre con capacidad para " + p[2] + " kg");
                } else {
                    System.out.println(p[1] + " ya está en la red");
                }
            } else if (p[0].equals("dejar")) {
                if (red.recibir(p[1], new Entrega(p[2], p[3], Integer.parseInt(p[4])))) {
                    System.out.println(p[1] + " recibe " + p[4] + " kg de " + p[3]);
                } else {
                    System.out.println("No existe el punto " + p[1]);
                }
            } else if (p[0].equals("camion")) {
                int kilos = red.retirar(p[1]);
                if (kilos == 0) {
                    System.out.println("No hay " + p[1] + " para llevar");
                } else {
                    System.out.println("El camión se lleva " + kilos + " kg de " + p[1]);
                }
            } else if (p[0].equals("vecino")) {
                mostrar(p[1], red.entregasDe(p[1]));
            } else {
                int[] r = red.resumen();
                System.out.println("Sobrepasados: " + r[0] + ", llenos: " + r[1] + ", con espacio: " + r[2]);
            }
            linea = lector.readLine();
        }
    }

    // Va sacando las entregas de la Bolsa a medida que las muestra.
    static void mostrar(String vecino, Bolsa entregas) {
        if (entregas == null) {
            System.out.println(vecino + " no tiene entregas");
            return;
        }
        String texto = "";
        while (entregas.cuantos() > 0) {
            Entrega e = (Entrega) entregas.sacar(0);
            texto += (texto.isEmpty() ? "" : ", ") + e.getKilos() + " kg de " + e.getMaterial();
        }
        System.out.println(vecino + " dejó " + texto);
    }
}
```

<!-- explicacion -->
Lo más difícil es no perderse entre los niveles. `materiales.todos()` entrega una `Bolsa` cuyos elementos también son `Bolsa`, así que hay que convertir dos veces: primero cada grupo y después cada `Entrega`.

`Red` nunca abre esos grupos. Le pregunta a cada punto por su estado, por las entregas de un vecino o por los kilos que retiró, y solo junta las respuestas. Si mañana `PuntoLimpio` guarda sus entregas de otra forma, `Red` no cambia.

En `resumen`, `1 - p.estado()` convierte 1, 0 y -1 en las posiciones 0, 1 y 2. Tres `if` hacen lo mismo y también están bien.
