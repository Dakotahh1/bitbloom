---
title: Lo que tienen en común
difficulty: media
minutes: 25
tags:
  - superclase
  - reutilizar
summary: Saca el código repetido de dos clases a una superclase y agrega una tercera.
hints:
  - Compara las dos clases línea por línea. Lo que es idéntico se va a Equipo; lo que depende del tipo se queda.
  - text: arrendar tiene una parte igual en todas, sumar las horas, y una distinta, el cobro. Equipo puede ofrecer un método usar(horas) para la primera.
    after: 2
  - text: 'Las noches de la carpa son las horas divididas en 24, hacia arriba: (horas + 23) / 24.'
    after: 3
tests:
  - in: |-
      bicicleta B1 26
      kayak K1 2
      carpa C1 4
      arrendar B1 6
      arrendar K1 3
      arrendar C1 30
      estado B1
      estado C1
      arrendar B1 44
      estado B1
      revisar B1
      estado B1
    out: |
      B1, bicicleta aro 26: $15000
      K1, kayak de 2: $18000
      C1, carpa para 4: $18000
      B1 tiene 6 h de uso
      C1 tiene 30 h de uso
      B1, bicicleta aro 26: $110000
      B1 tiene 50 h de uso, necesita revisión
      B1 tiene 0 h de uso
  - in: |-
      carpa C2 2
      arrendar C2 24
      arrendar C2 25
      estado C2
    out: |
      C2, carpa para 2: $9000
      C2, carpa para 2: $18000
      C2 tiene 49 h de uso
  - in: |-
      kayak K9 1
      bicicleta B9 29
      carpa C9 6
      estado K9
      arrendar K9 49
      estado K9
      arrendar K9 1
      estado K9
      arrendar C9 1
      arrendar C9 48
      arrendar C9 49
      estado C9
      revisar C9
      revisar K9
      estado K9
      arrendar B9 0
      estado B9
    hidden: true
    out: |
      K9 tiene 0 h de uso
      K9, kayak de 1: $199000
      K9 tiene 49 h de uso
      K9, kayak de 1: $7000
      K9 tiene 50 h de uso, necesita revisión
      C9, carpa para 6: $9000
      C9, carpa para 6: $18000
      C9, carpa para 6: $27000
      C9 tiene 98 h de uso, necesita revisión
      K9 tiene 0 h de uso
      B9, bicicleta aro 29: $0
      B9 tiene 0 h de uso
---

Un centro de actividades arrienda bicicletas y kayaks. Quien escribió las clases copió una para hacer la otra, y ahora hay que agregar carpas. Antes de copiar por tercera vez, crea la superclase `Equipo` con todo lo que tienen en común:

```uml
class Equipo
  - codigo: String
  - horas: int
  + getCodigo(): String
  + getHoras(): int
  + necesitaRevision(): boolean
  + revisar()

class Bicicleta
  - rodado: int

class Kayak
  - plazas: int

class Carpa
  - personas: int

Equipo <|-- Bicicleta
Equipo <|-- Kayak
Equipo <|-- Carpa
```

- Haz que `Bicicleta` y `Kayak` extiendan a `Equipo` y no repitan nada. Tienen que seguir funcionando igual, cada una con su propio `arrendar`, que no está en el dibujo porque se cobran distinto.
- Agrega `Carpa`, que se cobra a $9000 por cada noche de 24 horas o parte de ella: 24 horas son una noche y 25 son dos. Su texto es `C1, carpa para 4`.

`Main` ya está escrito, y no compila hasta que exista `Equipo`. Con esta entrada:

```text
bicicleta B1 26
kayak K1 2
carpa C1 4
arrendar B1 6
arrendar K1 3
arrendar C1 30
estado B1
estado C1
arrendar B1 44
estado B1
revisar B1
estado B1
```

la salida es:

```output
B1, bicicleta aro 26: $15000
K1, kayak de 2: $18000
C1, carpa para 4: $18000
B1 tiene 6 h de uso
C1 tiene 30 h de uso
B1, bicicleta aro 26: $110000
B1 tiene 50 h de uso, necesita revisión
B1 tiene 0 h de uso
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.HashMap;

class Bicicleta {
    private String codigo;
    private int horas;
    private int rodado;

    public Bicicleta(String codigo, int rodado) {
        this.codigo = codigo;
        this.rodado = rodado;
    }

    public String getCodigo() {
        return codigo;
    }

    public int getHoras() {
        return horas;
    }

    public boolean necesitaRevision() {
        return horas >= 50;
    }

    public void revisar() {
        horas = 0;
    }

    public int arrendar(int cuantas) {
        horas += cuantas;
        return 2500 * cuantas;
    }

    @Override
    public String toString() {
        return codigo + ", bicicleta aro " + rodado;
    }
}

class Kayak {
    private String codigo;
    private int horas;
    private int plazas;

    public Kayak(String codigo, int plazas) {
        this.codigo = codigo;
        this.plazas = plazas;
    }

    public String getCodigo() {
        return codigo;
    }

    public int getHoras() {
        return horas;
    }

    public boolean necesitaRevision() {
        return horas >= 50;
    }

    public void revisar() {
        horas = 0;
    }

    public int arrendar(int cuantas) {
        horas += cuantas;
        return 4000 * cuantas + 3000 * plazas;
    }

    @Override
    public String toString() {
        return codigo + ", kayak de " + plazas;
    }
}

public class Main {
    /** Sirve para cualquier equipo: una bicicleta, un kayak y una carpa lo son. */
    static void estado(Equipo e) {
        String aviso = e.necesitaRevision() ? ", necesita revisión" : "";
        System.out.println(e.getCodigo() + " tiene " + e.getHoras() + " h de uso" + aviso);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        HashMap<String, Bicicleta> bicicletas = new HashMap<>();
        HashMap<String, Kayak> kayaks = new HashMap<>();
        HashMap<String, Carpa> carpas = new HashMap<>();
        HashMap<String, Equipo> todos = new HashMap<>();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            String codigo = p[1];
            if (p[0].equals("bicicleta")) {
                bicicletas.put(codigo, new Bicicleta(codigo, Integer.parseInt(p[2])));
                todos.put(codigo, bicicletas.get(codigo));
            } else if (p[0].equals("kayak")) {
                kayaks.put(codigo, new Kayak(codigo, Integer.parseInt(p[2])));
                todos.put(codigo, kayaks.get(codigo));
            } else if (p[0].equals("carpa")) {
                carpas.put(codigo, new Carpa(codigo, Integer.parseInt(p[2])));
                todos.put(codigo, carpas.get(codigo));
            } else if (p[0].equals("arrendar")) {
                int horas = Integer.parseInt(p[2]);
                int cobro;
                if (bicicletas.containsKey(codigo)) {
                    cobro = bicicletas.get(codigo).arrendar(horas);
                } else if (kayaks.containsKey(codigo)) {
                    cobro = kayaks.get(codigo).arrendar(horas);
                } else {
                    cobro = carpas.get(codigo).arrendar(horas);
                }
                System.out.println(todos.get(codigo) + ": $" + cobro);
            } else if (p[0].equals("revisar")) {
                todos.get(codigo).revisar();
            } else {
                estado(todos.get(codigo));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.HashMap;

class Equipo {
    private String codigo;
    private int horas;

    public Equipo(String codigo) {
        this.codigo = codigo;
    }

    public String getCodigo() {
        return codigo;
    }

    public int getHoras() {
        return horas;
    }

    public boolean necesitaRevision() {
        return horas >= 50;
    }

    public void revisar() {
        horas = 0;
    }

    protected void usar(int cuantas) {
        horas += cuantas;
    }
}

class Bicicleta extends Equipo {
    private int rodado;

    public Bicicleta(String codigo, int rodado) {
        super(codigo);
        this.rodado = rodado;
    }

    public int arrendar(int cuantas) {
        usar(cuantas);
        return 2500 * cuantas;
    }

    @Override
    public String toString() {
        return getCodigo() + ", bicicleta aro " + rodado;
    }
}

class Kayak extends Equipo {
    private int plazas;

    public Kayak(String codigo, int plazas) {
        super(codigo);
        this.plazas = plazas;
    }

    public int arrendar(int cuantas) {
        usar(cuantas);
        return 4000 * cuantas + 3000 * plazas;
    }

    @Override
    public String toString() {
        return getCodigo() + ", kayak de " + plazas;
    }
}

class Carpa extends Equipo {
    private int personas;

    public Carpa(String codigo, int personas) {
        super(codigo);
        this.personas = personas;
    }

    public int arrendar(int cuantas) {
        usar(cuantas);
        return 9000 * ((cuantas + 23) / 24);
    }

    @Override
    public String toString() {
        return getCodigo() + ", carpa para " + personas;
    }
}

public class Main {
    /** Sirve para cualquier equipo: una bicicleta, un kayak y una carpa lo son. */
    static void estado(Equipo e) {
        String aviso = e.necesitaRevision() ? ", necesita revisión" : "";
        System.out.println(e.getCodigo() + " tiene " + e.getHoras() + " h de uso" + aviso);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        HashMap<String, Bicicleta> bicicletas = new HashMap<>();
        HashMap<String, Kayak> kayaks = new HashMap<>();
        HashMap<String, Carpa> carpas = new HashMap<>();
        HashMap<String, Equipo> todos = new HashMap<>();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            String codigo = p[1];
            if (p[0].equals("bicicleta")) {
                bicicletas.put(codigo, new Bicicleta(codigo, Integer.parseInt(p[2])));
                todos.put(codigo, bicicletas.get(codigo));
            } else if (p[0].equals("kayak")) {
                kayaks.put(codigo, new Kayak(codigo, Integer.parseInt(p[2])));
                todos.put(codigo, kayaks.get(codigo));
            } else if (p[0].equals("carpa")) {
                carpas.put(codigo, new Carpa(codigo, Integer.parseInt(p[2])));
                todos.put(codigo, carpas.get(codigo));
            } else if (p[0].equals("arrendar")) {
                int horas = Integer.parseInt(p[2]);
                int cobro;
                if (bicicletas.containsKey(codigo)) {
                    cobro = bicicletas.get(codigo).arrendar(horas);
                } else if (kayaks.containsKey(codigo)) {
                    cobro = kayaks.get(codigo).arrendar(horas);
                } else {
                    cobro = carpas.get(codigo).arrendar(horas);
                }
                System.out.println(todos.get(codigo) + ": $" + cobro);
            } else if (p[0].equals("revisar")) {
                todos.get(codigo).revisar();
            } else {
                estado(todos.get(codigo));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Muchas superclases aparecen así: no se inventan primero, sino que se descubren cuando dos clases repiten código. Las 50 horas de la revisión quedaron escritas una sola vez, y la carpa la recibió gratis. `usar` es `protected` porque es para las subclases: si fuera público, cualquiera podría sumar horas sin cobrar. En el siguiente tema vas a poder quitar los tres `if` de `Main`.

<!-- pasos -->
1. Compara las dos clases y marca lo que es idéntico: eso se va a la superclase.
2. Escríbela con su constructor, que recibe el código.
3. Las horas son suyas, y cada arriendo las aumenta. Dale un método para eso, que solo usen las subclases.
4. En cada subclase deja su atributo, su constructor, su cobro y su texto.
5. La carpa es igual, pero cobra por noches: divide las horas en 24 y redondea hacia arriba.

<!-- ojo -->
Al arrendar, las tres suman horas de la misma forma. Lo distinto es cuánto cobran.
