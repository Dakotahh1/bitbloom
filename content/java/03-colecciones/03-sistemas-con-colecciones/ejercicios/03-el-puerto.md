---
title: Los muelles del puerto
difficulty: media
minutes: 20
tags:
  - Fichero
  - delegar
summary: Un puerto con muelles y contenedores, donde cada clase se encarga de su propia colección.
forbid:
  - listas
  - mapas
hints:
  - Puerto no sabe que los contenedores están en una Bolsa. Encuentra el Muelle con muelles.buscar(codigo) y le pide lo demás.
  - text: Muelle necesita su propio buscar(codigo). Con él, agregar revisa si está repetido.
    after: 2
  - text: Para buscar en todo el puerto, recorre la Bolsa que entrega muelles.todos() y pregúntale a cada muelle. Devuelve la primera respuesta que no sea null.
    after: 3
tests:
  - in: |-
      muelle Norte
      muelle Sur
      muelle Norte
      descargar Sur K10 20
      descargar Sur K10 25
      descargar Este K11 5
      descargar Norte K12 8
      buscar K12
      buscar K10
      buscar K11
      total
      fin
    out: |
      Muelle Norte listo
      Muelle Sur listo
      El muelle Norte ya existe
      K10 descargado
      No se pudo descargar K10
      No se pudo descargar K11
      K12 descargado
      K12 pesa 8 t
      K10 pesa 20 t
      K11 no está
      Total: 28 t
  - in: |-
      total
      buscar X
      descargar A X 1
      fin
    out: |
      Total: 0 t
      X no está
      No se pudo descargar X
  - in: |-
      muelle A
      muelle B
      descargar B Z1 4
      descargar A Z1 9
      buscar Z1
      total
      muelle B
      total
      fin
    hidden: true
    out: |
      Muelle A listo
      Muelle B listo
      Z1 descargado
      Z1 descargado
      Z1 pesa 9 t
      Total: 13 t
      El muelle B ya existe
      Total: 13 t
  - in: |-
      muelle 1
      muelle 2
      muelle 3
      descargar 3 a 1
      descargar 3 b 2
      descargar 3 c 3
      buscar c
      buscar a
      descargar 3 c 7
      total
      fin
    hidden: true
    out: |
      Muelle 1 listo
      Muelle 2 listo
      Muelle 3 listo
      a descargado
      b descargado
      c descargado
      c pesa 3 t
      a pesa 1 t
      No se pudo descargar c
      Total: 6 t
---

Un puerto tiene muelles, y en cada muelle hay contenedores. La clase `Contenedor` ya está escrita. Completa `Muelle` y `Puerto`:

```uml
class Puerto
  - muelles: Fichero
  + agregarMuelle(m: Muelle): boolean
  + descargar(muelle: String, c: Contenedor): boolean
  + buscarContenedor(codigo: String): Contenedor
  + toneladas(): int

class Muelle
  - nombre: String
  - contenedores: Bolsa
  + getNombre(): String
  + agregar(c: Contenedor): boolean
  + buscar(codigo: String): Contenedor
  + toneladas(): int

class Contenedor
  - codigo: String
  - toneladas: int

Puerto "1" -- "*" Muelle
Muelle "1" -- "*" Contenedor
```

- `agregarMuelle` devuelve `false` si ya hay un muelle con ese nombre.
- `descargar` deja el contenedor en el muelle indicado. Devuelve `false` si el muelle no existe, o si ese muelle ya tiene un contenedor con el mismo código. Debe usar el método `agregar` de `Muelle`.
- `buscarContenedor` lo busca en todos los muelles, en el orden en que se agregaron, y devuelve `null` si ninguno lo tiene.
- `toneladas` suma las de todos los muelles.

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

`Main` ya está escrito y lee órdenes hasta `fin`. Con esta entrada:

```text
muelle Norte
muelle Sur
muelle Norte
descargar Sur K10 20
descargar Sur K10 25
descargar Este K11 5
descargar Norte K12 8
buscar K12
buscar K10
buscar K11
total
fin
```

la salida es:

```output
Muelle Norte listo
Muelle Sur listo
El muelle Norte ya existe
K10 descargado
No se pudo descargar K10
No se pudo descargar K11
K12 descargado
K12 pesa 8 t
K10 pesa 20 t
K11 no está
Total: 28 t
```

<!-- plantilla -->
```java
import java.io.*;

class Contenedor {
    private String codigo;
    private int toneladas;

    public Contenedor(String codigo, int toneladas) {
        this.codigo = codigo;
        this.toneladas = toneladas;
    }

    public String getCodigo() {
        return codigo;
    }

    public int getToneladas() {
        return toneladas;
    }
}

class Muelle {
    private String nombre;
    private Bolsa contenedores = new Bolsa();

    public Muelle(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public Contenedor buscar(String codigo) {
        return null;
    }

    public boolean agregar(Contenedor c) {
        return false;
    }

    public int toneladas() {
        return 0;
    }
}

class Puerto {
    private Fichero muelles = new Fichero();

    public boolean agregarMuelle(Muelle m) {
        return false;
    }

    public boolean descargar(String muelle, Contenedor c) {
        return false;
    }

    public Contenedor buscarContenedor(String codigo) {
        return null;
    }

    public int toneladas() {
        return 0;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Puerto puerto = new Puerto();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("muelle")) {
                if (puerto.agregarMuelle(new Muelle(p[1]))) {
                    System.out.println("Muelle " + p[1] + " listo");
                } else {
                    System.out.println("El muelle " + p[1] + " ya existe");
                }
            } else if (p[0].equals("descargar")) {
                Contenedor c = new Contenedor(p[2], Integer.parseInt(p[3]));
                if (puerto.descargar(p[1], c)) {
                    System.out.println(p[2] + " descargado");
                } else {
                    System.out.println("No se pudo descargar " + p[2]);
                }
            } else if (p[0].equals("buscar")) {
                Contenedor c = puerto.buscarContenedor(p[1]);
                System.out.println(p[1] + (c == null ? " no está" : " pesa " + c.getToneladas() + " t"));
            } else {
                System.out.println("Total: " + puerto.toneladas() + " t");
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Contenedor {
    private String codigo;
    private int toneladas;

    public Contenedor(String codigo, int toneladas) {
        this.codigo = codigo;
        this.toneladas = toneladas;
    }

    public String getCodigo() {
        return codigo;
    }

    public int getToneladas() {
        return toneladas;
    }
}

class Muelle {
    private String nombre;
    private Bolsa contenedores = new Bolsa();

    public Muelle(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public Contenedor buscar(String codigo) {
        for (int i = 0; i < contenedores.cuantos(); i++) {
            Contenedor c = (Contenedor) contenedores.ver(i);
            if (c.getCodigo().equals(codigo)) {
                return c;
            }
        }
        return null;
    }

    public boolean agregar(Contenedor c) {
        if (buscar(c.getCodigo()) != null) {
            return false;
        }
        contenedores.meter(c);
        return true;
    }

    public int toneladas() {
        int total = 0;
        for (int i = 0; i < contenedores.cuantos(); i++) {
            Contenedor c = (Contenedor) contenedores.ver(i);
            total += c.getToneladas();
        }
        return total;
    }
}

class Puerto {
    private Fichero muelles = new Fichero();

    public boolean agregarMuelle(Muelle m) {
        return muelles.archivar(m.getNombre(), m);
    }

    public boolean descargar(String muelle, Contenedor c) {
        Muelle m = (Muelle) muelles.buscar(muelle);
        if (m == null) {
            return false;
        }
        return m.agregar(c);
    }

    public Contenedor buscarContenedor(String codigo) {
        Bolsa todos = muelles.todos();
        for (int i = 0; i < todos.cuantos(); i++) {
            Muelle m = (Muelle) todos.ver(i);
            Contenedor c = m.buscar(codigo);
            if (c != null) {
                return c;
            }
        }
        return null;
    }

    public int toneladas() {
        int total = 0;
        Bolsa todos = muelles.todos();
        for (int i = 0; i < todos.cuantos(); i++) {
            Muelle m = (Muelle) todos.ver(i);
            total += m.toneladas();
        }
        return total;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Puerto puerto = new Puerto();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("muelle")) {
                if (puerto.agregarMuelle(new Muelle(p[1]))) {
                    System.out.println("Muelle " + p[1] + " listo");
                } else {
                    System.out.println("El muelle " + p[1] + " ya existe");
                }
            } else if (p[0].equals("descargar")) {
                Contenedor c = new Contenedor(p[2], Integer.parseInt(p[3]));
                if (puerto.descargar(p[1], c)) {
                    System.out.println(p[2] + " descargado");
                } else {
                    System.out.println("No se pudo descargar " + p[2]);
                }
            } else if (p[0].equals("buscar")) {
                Contenedor c = puerto.buscarContenedor(p[1]);
                System.out.println(p[1] + (c == null ? " no está" : " pesa " + c.getToneladas() + " t"));
            } else {
                System.out.println("Total: " + puerto.toneladas() + " t");
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
`Puerto` y `Muelle` tienen métodos con el mismo nombre y cada uno responde por lo suyo: el muelle suma sus contenedores y el puerto suma lo que le contestan los muelles. `agregarMuelle` cabe en una línea porque `archivar` ya devuelve `false` si la clave está repetida. En cambio, el código de un contenedor no es la clave de nada en el puerto, así que para encontrarlo hay que preguntar muelle por muelle.

<!-- pasos -->
1. En el muelle, escribe la búsqueda de un contenedor por su código.
2. Agregar la usa para no repetir, y las toneladas son la suma de lo que hay.
3. En el puerto, el fichero ya sabe guardar un muelle por su nombre y avisar si estaba.
4. Al descargar, busca el muelle y pídele que agregue el contenedor. Su respuesta es la tuya.
5. Para buscar o sumar en todos, recorre los muelles y pregúntale a cada uno.

<!-- ojo -->
La búsqueda no puede terminar en el primer muelle que no lo tiene.

<!-- pregunta -->
```quiz
question: El K10 está en el muelle Sur. ¿Se puede descargar otro K10 en el muelle Norte?
options:
  - Sí
  - "No"
  - Solo si pesa lo mismo
answer: 0
explain: Se rechaza solo si ese mismo muelle ya tiene uno con ese código.
```
