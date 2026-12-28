---
title: Biblioteca con multas
difficulty: media
minutes: 35
tags:
  - clases abstractas
  - polimorfismo
  - Fichero
summary: Presta materiales con distintos plazos y multas, y encuentra los atrasados sin preguntar de qué tipo son.
forbid:
  - listas
  - mapas
tests:
  - in: |-
      libro L1 Rayuela
      revista R1 Cosmos
      pelicula P1 Eclipse
      juego J1 Ludo
      libro L1 Niebla
      prestar L1 1
      prestar R1 2
      prestar L1 3
      prestar J1 4
      devolver R1 7
      atrasados 9
      prestar P1 10
      atrasados 15
      devolver P1 15
      devolver P1 16
      devolver L1 20
      prestar X9 21
      atrasados 21
      fin
    out: |
      Entra Rayuela
      Entra Cosmos
      Entra Eclipse
      Entra Ludo
      Ya hay algo con el código L1
      Se presta Rayuela
      Se presta Cosmos
      No se puede prestar L1
      Se presta Ludo
      Vuelve a tiempo Cosmos
      Nada atrasado
      Se presta Eclipse
      Atrasados: Eclipse (2), Ludo (6)
      Vuelve Eclipse con multa de $1000
      P1 no estaba en préstamo
      Vuelve Rayuela con multa de $1000
      No se puede prestar X9
      Atrasados: Ludo (12)
      Multas: $2000
  - in: |-
      atrasados 100
      devolver L1 5
      revista R1 Mareas
      prestar R1 10
      atrasados 17
      atrasados 18
      devolver R1 17
      prestar R1 17
      devolver R1 25
      atrasados 90
      fin
    out: |
      Nada atrasado
      L1 no estaba en préstamo
      Entra Mareas
      Se presta Mareas
      Nada atrasado
      Atrasados: Mareas (1)
      Vuelve a tiempo Mareas
      Se presta Mareas
      Vuelve Mareas con multa de $100
      Nada atrasado
      Multas: $100
  - in: |-
      pelicula A uno
      pelicula B dos
      libro C tres
      juego D cuatro
      revista E cinco
      prestar A 1
      prestar B 1
      prestar C 1
      prestar D 1
      prestar E 1
      atrasados 4
      atrasados 5
      atrasados 7
      atrasados 9
      atrasados 16
      devolver C 11
      devolver D 7
      prestar C 15
      devolver E 18
      prestar E 18
      devolver A 4
      devolver B 5
      atrasados 30
      devolver C 30
      fin
    hidden: true
    out: |
      Entra uno
      Entra dos
      Entra tres
      Entra cuatro
      Entra cinco
      Se presta uno
      Se presta dos
      Se presta tres
      Se presta cuatro
      Se presta cinco
      Nada atrasado
      Atrasados: uno (1), dos (1)
      Atrasados: uno (3), dos (3), cuatro (1)
      Atrasados: uno (5), dos (5), cuatro (3), cinco (1)
      Atrasados: uno (12), dos (12), tres (1), cuatro (10), cinco (8)
      Vuelve a tiempo tres
      Vuelve cuatro con multa de $300
      Se presta tres
      Vuelve cinco con multa de $1000
      Se presta cinco
      Vuelve a tiempo uno
      Vuelve dos con multa de $500
      Atrasados: tres (1), cinco (5)
      Vuelve tres con multa de $200
      Multas: $2000
  - in: |-
      libro L1 a
      libro L2 b
      prestar L2 0
      prestar L2 0
      devolver L1 3
      devolver L2 114
      devolver L2 114
      prestar L1 200
      prestar L2 200
      atrasados 215
      devolver L2 214
      atrasados 215
      juego L1 c
      devolver L1 216
      fin
    hidden: true
    out: |
      Entra a
      Entra b
      Se presta b
      No se puede prestar L2
      L1 no estaba en préstamo
      Vuelve b con multa de $20000
      L2 no estaba en préstamo
      Se presta a
      Se presta b
      Atrasados: a (1), b (1)
      Vuelve a tiempo b
      Atrasados: a (1)
      Ya hay algo con el código L1
      Vuelve a con multa de $400
      Multas: $20400
---

Una biblioteca presta tres tipos de material, cada uno con su plazo y su multa por día de atraso:

| Material | Plazo | Multa por día |
| --- | --- | --- |
| libro | 14 días | $200 |
| revista | 7 días | $100 |
| película | 3 días | $500 |

Escribe la clase abstracta `Material`, sus tres subclases y la clase `Biblioteca`. Los días son números: lo que se presta el día 1 con un plazo de 14 vence el día 15.

```uml
class Biblioteca
  - materiales: Fichero
  - multas: int
  + agregar(codigo: String, m: Material): boolean
  + buscar(codigo: String): Material
  + prestar(codigo: String, dia: int): boolean
  + devolver(codigo: String, dia: int): int
  + atrasados(dia: int): Bolsa
  + getMultas(): int

abstract class Material
  - titulo: String
  - prestado: boolean
  - diaPrestamo: int
  + Material(titulo: String)
  + getTitulo(): String
  + estaPrestado(): boolean
  + plazo(): int {abstracto}
  + multaDiaria(): int {abstracto}
  + prestar(dia: int)
  + atraso(dia: int): int
  + devolver(dia: int): int

class Libro
class Revista
class Pelicula

Biblioteca "1" o-- "*" Material
Material <|-- Libro
Material <|-- Revista
Material <|-- Pelicula

fila: Biblioteca
fila: Material
fila: Libro Revista Pelicula
```

En `Material`:

- `atraso` dice cuántos días de atraso lleva ese día, o 0 si no está prestado o todavía no vence.
- `devolver` registra que volvió y entrega la multa que corresponde, o 0 si llegó a tiempo.

En `Biblioteca`:

- `agregar` devuelve `false` si el código ya existe, y `buscar` devuelve `null` si no existe.
- `prestar` devuelve `false` si el código no existe o si el material ya está prestado.
- `devolver` entrega la multa y la suma al total. Devuelve -1 si el código no existe o si no estaba prestado.
- `atrasados` devuelve una `Bolsa` con los materiales atrasados ese día, en el orden en que entraron a la biblioteca, o `null` si no hay ninguno.

Al lado de `Main` ya está escrita la clase `Juego`, que hereda de tu `Material`. La biblioteca tiene que poder prestar juegos sin mencionarlos: si `Biblioteca` pregunta por el tipo de un material, algo va mal.

Dispones de dos colecciones que ya existen:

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
libro L1 Rayuela
revista R1 Cosmos
pelicula P1 Eclipse
juego J1 Ludo
libro L1 Niebla
prestar L1 1
prestar R1 2
prestar L1 3
prestar J1 4
devolver R1 7
atrasados 9
prestar P1 10
atrasados 15
devolver P1 15
devolver P1 16
devolver L1 20
prestar X9 21
atrasados 21
fin
```

la salida es:

```output
Entra Rayuela
Entra Cosmos
Entra Eclipse
Entra Ludo
Ya hay algo con el código L1
Se presta Rayuela
Se presta Cosmos
No se puede prestar L1
Se presta Ludo
Vuelve a tiempo Cosmos
Nada atrasado
Se presta Eclipse
Atrasados: Eclipse (2), Ludo (6)
Vuelve Eclipse con multa de $1000
P1 no estaba en préstamo
Vuelve Rayuela con multa de $1000
No se puede prestar X9
Atrasados: Ludo (12)
Multas: $2000
```

<!-- plantilla -->
```java
import java.io.*;

abstract class Material {

}

class Biblioteca {

}

class Juego extends Material {
    public Juego(String titulo) {
        super(titulo);
    }

    @Override
    public int plazo() {
        return 5;
    }

    @Override
    public int multaDiaria() {
        return 300;
    }
}

public class Main {
    static Material crear(String tipo, String titulo) {
        if (tipo.equals("libro")) {
            return new Libro(titulo);
        } else if (tipo.equals("revista")) {
            return new Revista(titulo);
        } else if (tipo.equals("pelicula")) {
            return new Pelicula(titulo);
        }
        return new Juego(titulo);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Biblioteca biblioteca = new Biblioteca();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("prestar")) {
                if (biblioteca.prestar(p[1], Integer.parseInt(p[2]))) {
                    System.out.println("Se presta " + biblioteca.buscar(p[1]).getTitulo());
                } else {
                    System.out.println("No se puede prestar " + p[1]);
                }
            } else if (p[0].equals("devolver")) {
                int multa = biblioteca.devolver(p[1], Integer.parseInt(p[2]));
                if (multa == -1) {
                    System.out.println(p[1] + " no estaba en préstamo");
                } else if (multa == 0) {
                    System.out.println("Vuelve a tiempo " + biblioteca.buscar(p[1]).getTitulo());
                } else {
                    System.out.println("Vuelve " + biblioteca.buscar(p[1]).getTitulo() + " con multa de $" + multa);
                }
            } else if (p[0].equals("atrasados")) {
                mostrar(biblioteca.atrasados(Integer.parseInt(p[1])), Integer.parseInt(p[1]));
            } else if (biblioteca.agregar(p[1], crear(p[0], p[2]))) {
                System.out.println("Entra " + p[2]);
            } else {
                System.out.println("Ya hay algo con el código " + p[1]);
            }
            linea = lector.readLine();
        }
        System.out.println("Multas: $" + biblioteca.getMultas());
    }

    static void mostrar(Bolsa atrasados, int dia) {
        if (atrasados == null) {
            System.out.println("Nada atrasado");
            return;
        }
        String texto = "";
        for (int i = 0; i < atrasados.cuantos(); i++) {
            Material m = (Material) atrasados.ver(i);
            texto += (i > 0 ? ", " : "") + m.getTitulo() + " (" + m.atraso(dia) + ")";
        }
        System.out.println("Atrasados: " + texto);
    }
}
```

<!-- solucion -->
```java
import java.io.*;

abstract class Material {
    private String titulo;
    private boolean prestado;
    private int diaPrestamo;

    public Material(String titulo) {
        this.titulo = titulo;
    }

    public String getTitulo() {
        return titulo;
    }

    public boolean estaPrestado() {
        return prestado;
    }

    public abstract int plazo();

    public abstract int multaDiaria();

    public void prestar(int dia) {
        prestado = true;
        diaPrestamo = dia;
    }

    public int atraso(int dia) {
        if (!prestado) {
            return 0;
        }
        return Math.max(0, dia - diaPrestamo - plazo());
    }

    public int devolver(int dia) {
        int multa = atraso(dia) * multaDiaria();
        prestado = false;
        return multa;
    }
}

class Libro extends Material {
    public Libro(String titulo) {
        super(titulo);
    }

    @Override
    public int plazo() {
        return 14;
    }

    @Override
    public int multaDiaria() {
        return 200;
    }
}

class Revista extends Material {
    public Revista(String titulo) {
        super(titulo);
    }

    @Override
    public int plazo() {
        return 7;
    }

    @Override
    public int multaDiaria() {
        return 100;
    }
}

class Pelicula extends Material {
    public Pelicula(String titulo) {
        super(titulo);
    }

    @Override
    public int plazo() {
        return 3;
    }

    @Override
    public int multaDiaria() {
        return 500;
    }
}

class Biblioteca {
    private Fichero materiales = new Fichero();
    private int multas;

    public boolean agregar(String codigo, Material m) {
        return materiales.archivar(codigo, m);
    }

    public Material buscar(String codigo) {
        return (Material) materiales.buscar(codigo);
    }

    public boolean prestar(String codigo, int dia) {
        Material m = buscar(codigo);
        if (m == null || m.estaPrestado()) {
            return false;
        }
        m.prestar(dia);
        return true;
    }

    public int devolver(String codigo, int dia) {
        Material m = buscar(codigo);
        if (m == null || !m.estaPrestado()) {
            return -1;
        }
        int multa = m.devolver(dia);
        multas += multa;
        return multa;
    }

    public Bolsa atrasados(int dia) {
        Bolsa resultado = new Bolsa();
        Bolsa todos = materiales.todos();
        for (int i = 0; i < todos.cuantos(); i++) {
            Material m = (Material) todos.ver(i);
            if (m.atraso(dia) > 0) {
                resultado.meter(m);
            }
        }
        return resultado.cuantos() == 0 ? null : resultado;
    }

    public int getMultas() {
        return multas;
    }
}

class Juego extends Material {
    public Juego(String titulo) {
        super(titulo);
    }

    @Override
    public int plazo() {
        return 5;
    }

    @Override
    public int multaDiaria() {
        return 300;
    }
}

public class Main {
    static Material crear(String tipo, String titulo) {
        if (tipo.equals("libro")) {
            return new Libro(titulo);
        } else if (tipo.equals("revista")) {
            return new Revista(titulo);
        } else if (tipo.equals("pelicula")) {
            return new Pelicula(titulo);
        }
        return new Juego(titulo);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Biblioteca biblioteca = new Biblioteca();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("prestar")) {
                if (biblioteca.prestar(p[1], Integer.parseInt(p[2]))) {
                    System.out.println("Se presta " + biblioteca.buscar(p[1]).getTitulo());
                } else {
                    System.out.println("No se puede prestar " + p[1]);
                }
            } else if (p[0].equals("devolver")) {
                int multa = biblioteca.devolver(p[1], Integer.parseInt(p[2]));
                if (multa == -1) {
                    System.out.println(p[1] + " no estaba en préstamo");
                } else if (multa == 0) {
                    System.out.println("Vuelve a tiempo " + biblioteca.buscar(p[1]).getTitulo());
                } else {
                    System.out.println("Vuelve " + biblioteca.buscar(p[1]).getTitulo() + " con multa de $" + multa);
                }
            } else if (p[0].equals("atrasados")) {
                mostrar(biblioteca.atrasados(Integer.parseInt(p[1])), Integer.parseInt(p[1]));
            } else if (biblioteca.agregar(p[1], crear(p[0], p[2]))) {
                System.out.println("Entra " + p[2]);
            } else {
                System.out.println("Ya hay algo con el código " + p[1]);
            }
            linea = lector.readLine();
        }
        System.out.println("Multas: $" + biblioteca.getMultas());
    }

    static void mostrar(Bolsa atrasados, int dia) {
        if (atrasados == null) {
            System.out.println("Nada atrasado");
            return;
        }
        String texto = "";
        for (int i = 0; i < atrasados.cuantos(); i++) {
            Material m = (Material) atrasados.ver(i);
            texto += (i > 0 ? ", " : "") + m.getTitulo() + " (" + m.atraso(dia) + ")";
        }
        System.out.println("Atrasados: " + texto);
    }
}
```

<!-- explicacion -->
El atraso y la multa se calculan una sola vez en `Material`, con `plazo()` y `multaDiaria()`, que define cada subclase. Las subclases son casi solo datos, y está bien: lo único que cambia entre tipos son esos dos números.

`Biblioteca` trabaja con `Material` y por eso acepta un `Juego`, una clase que no conoce. Es el polimorfismo en acción: `m.atraso(dia)` usa el plazo del objeto real.

En `devolver` hay que calcular la multa antes de marcar que volvió. Al revés, `atraso` ya encuentra el material en su lugar y la multa sale 0.
