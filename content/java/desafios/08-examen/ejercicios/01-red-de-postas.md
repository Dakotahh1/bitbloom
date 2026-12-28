---
title: La red de postas
difficulty: dificil
minutes: 45
tags:
  - Fichero
  - FilaPorFecha
  - colección de colecciones
summary: Reparte insumos médicos entre postas rurales, y entrega siempre primero los que vencen antes.
forbid:
  - listas
  - mapas
tests:
  - in: |-
      posta Costa
      posta Valle
      posta Costa
      guardar Costa suero 2027-05-01
      guardar Costa vendas -
      guardar Costa suero 2027-03-10
      guardar Costa vacuna 2027-04-20
      guardar Costa suero 2027-09-30
      guardar Costa suero 2027-01-15
      guardar Cerro suero 2027-01-15
      inventario
      trasladar suero Costa Valle
      trasladar vendas Costa Valle
      trasladar gasas Costa Valle
      revisar Valle
      revisar Cerro
      guardar Costa suero 2027-01-15
      inventario
      fin
    out: |
      Costa entra a la red
      Valle entra a la red
      Costa ya está en la red
      Costa guarda suero
      Costa guarda vendas
      Costa guarda suero
      Costa guarda vacuna
      Costa guarda suero
      No se pudo guardar suero
      No se pudo guardar suero
      La red tiene: suero 2027-03-10, suero 2027-05-01, suero 2027-09-30, vacuna 2027-04-20, vendas
      De Costa a Valle: suero
      De Costa a Valle: vendas
      No se pudo trasladar gasas
      Valle tiene: suero 2027-03-10, vendas
      No existe la posta Cerro
      Costa guarda suero
      La red tiene: suero 2027-01-15, suero 2027-05-01, suero 2027-09-30, vacuna 2027-04-20, suero 2027-03-10, vendas
  - in: |-
      inventario
      posta Norte
      inventario
      revisar Norte
      guardar Norte vendas -
      guardar Norte vendas -
      guardar Norte gasas -
      guardar Norte vendas -
      revisar Norte
      revisar Norte
      trasladar vendas Norte Sur
      trasladar vendas Sur Norte
      inventario
      fin
    out: |
      La red no tiene insumos
      Norte entra a la red
      La red no tiene insumos
      Norte tiene: nada
      Norte guarda vendas
      Norte guarda vendas
      Norte guarda gasas
      Norte guarda vendas
      Norte tiene: vendas, vendas, gasas, vendas
      Norte tiene: vendas, vendas, gasas, vendas
      No se pudo trasladar vendas
      No se pudo trasladar vendas
      La red tiene: vendas, vendas, gasas, vendas
  - in: |-
      posta A
      posta B
      guardar A suero 2027-02-02
      guardar A suero 2027-01-01
      guardar B suero 2027-03-03
      guardar B suero 2027-04-04
      guardar B suero 2027-05-05
      trasladar suero A B
      revisar A
      inventario
      revisar B
      inventario
      trasladar suero B A
      trasladar suero B A
      inventario
      trasladar suero A B
      trasladar suero A B
      trasladar suero A B
      inventario
      fin
    hidden: true
    out: |
      A entra a la red
      B entra a la red
      A guarda suero
      A guarda suero
      B guarda suero
      B guarda suero
      B guarda suero
      No se pudo trasladar suero
      A tiene: suero 2027-01-01, suero 2027-02-02
      La red tiene: suero 2027-01-01, suero 2027-02-02, suero 2027-03-03, suero 2027-04-04, suero 2027-05-05
      B tiene: suero 2027-03-03, suero 2027-04-04, suero 2027-05-05
      La red tiene: suero 2027-01-01, suero 2027-02-02, suero 2027-03-03, suero 2027-04-04, suero 2027-05-05
      De B a A: suero
      No se pudo trasladar suero
      La red tiene: suero 2027-01-01, suero 2027-02-02, suero 2027-03-03, suero 2027-04-04, suero 2027-05-05
      De A a B: suero
      No se pudo trasladar suero
      No se pudo trasladar suero
      La red tiene: suero 2027-02-02, suero 2027-03-03, suero 2027-01-01, suero 2027-04-04, suero 2027-05-05
  - in: |-
      posta A
      posta B
      posta C
      guardar C guantes -
      guardar C suero 2027-06-01
      guardar C jeringas -
      guardar C vacuna 2027-01-01
      guardar A gasas -
      guardar C vacuna 2026-12-31
      inventario
      trasladar jeringas C B
      trasladar vacuna C A
      trasladar guantes C A
      trasladar vacuna C B
      trasladar vacuna C B
      inventario
      revisar C
      guardar C vacuna 2028-01-01
      guardar C guantes -
      inventario
      fin
    hidden: true
    out: |
      A entra a la red
      B entra a la red
      C entra a la red
      C guarda guantes
      C guarda suero
      C guarda jeringas
      C guarda vacuna
      A guarda gasas
      C guarda vacuna
      La red tiene: gasas, suero 2027-06-01, vacuna 2026-12-31, vacuna 2027-01-01, guantes, jeringas
      De C a B: jeringas
      De C a A: vacuna
      De C a A: guantes
      De C a B: vacuna
      No se pudo trasladar vacuna
      La red tiene: vacuna 2026-12-31, gasas, guantes, vacuna 2027-01-01, jeringas, suero 2027-06-01
      C tiene: suero 2027-06-01
      C guarda vacuna
      C guarda guantes
      La red tiene: vacuna 2026-12-31, gasas, guantes, vacuna 2027-01-01, jeringas, suero 2027-06-01, vacuna 2028-01-01, guantes
---

Una red de postas rurales reparte insumos médicos. Algunos vencen, como las vacunas, y siempre se entrega primero el que vence antes. Otros, como las vendas, no vencen. La clase `Insumo` ya está escrita. Escribe `Posta` y `RedDePostas`:

```uml
class RedDePostas
  - postas: Fichero
  + abrir(nombre: String): boolean
  + guardar(posta: String, i: Insumo): boolean
  + trasladar(insumo: String, desde: String,
      hasta: String): boolean
  + inventarioDe(posta: String): Bolsa
  + inventario(): Bolsa

class Posta
  - queVencen: Fichero
  - queNoVencen: Bolsa
  + guardar(i: Insumo): boolean
  + entregar(insumo: String): Insumo
  + inventario(): Bolsa

class Insumo
  - nombre: String
  - vencimiento: String
  + getNombre(): String
  + getVencimiento(): String
  + vence(): boolean

RedDePostas "1" *-- "*" Posta
Posta "1" o-- "*" Insumo
```

En `Posta`, los insumos que no vencen van juntos en una `Bolsa`. Los que vencen van en un `Fichero`, con el nombre del insumo como clave y una `FilaPorFecha` con todos los de ese nombre como valor.

- `guardar` pone el insumo donde corresponde. Devuelve `false` si su fila está llena.
- `entregar` saca y devuelve el insumo de ese nombre que vence primero. Si es de los que no vencen, el que llegó antes. Devuelve `null` si no hay.
- `inventario` devuelve una `Bolsa` nueva con todo lo que hay: primero los que vencen, nombre por nombre en el orden en que aparecieron y por fecha, y después los que no vencen, en orden de llegada. La posta queda igual que antes de preguntar.

En `RedDePostas`:

- `abrir` crea una posta. Devuelve `false` si ya existe una con ese nombre.
- `guardar` le pasa el insumo a la posta. Devuelve `false` si la posta no existe o no tiene espacio para él.
- `trasladar` lleva un insumo de una posta a otra, el que toca entregar primero. Devuelve `false` si una de las postas no existe, si en la primera no queda ese insumo o si no cabe en la segunda. En esos casos no cambia nada.
- `inventarioDe` devuelve el inventario de una posta, o `null` si no existe.
- `inventario` reúne el de todas las postas, en el orden en que se abrieron. Devuelve `null` si la red no tiene insumos.

Dispones de tres colecciones que ya existen:

| `FilaPorFecha` | Qué hace |
| --- | --- |
| `static final int CUPO` | cuántos objetos caben: 3 |
| `boolean formar(Object o, String fecha)` | agrega el objeto según su fecha, o devuelve `false` si está llena |
| `Object atender()` | saca y entrega el de la fecha más antigua, o `null` si está vacía |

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
posta Costa
posta Valle
posta Costa
guardar Costa suero 2027-05-01
guardar Costa vendas -
guardar Costa suero 2027-03-10
guardar Costa vacuna 2027-04-20
guardar Costa suero 2027-09-30
guardar Costa suero 2027-01-15
guardar Cerro suero 2027-01-15
inventario
trasladar suero Costa Valle
trasladar vendas Costa Valle
trasladar gasas Costa Valle
revisar Valle
revisar Cerro
guardar Costa suero 2027-01-15
inventario
fin
```

la salida es:

```output
Costa entra a la red
Valle entra a la red
Costa ya está en la red
Costa guarda suero
Costa guarda vendas
Costa guarda suero
Costa guarda vacuna
Costa guarda suero
No se pudo guardar suero
No se pudo guardar suero
La red tiene: suero 2027-03-10, suero 2027-05-01, suero 2027-09-30, vacuna 2027-04-20, vendas
De Costa a Valle: suero
De Costa a Valle: vendas
No se pudo trasladar gasas
Valle tiene: suero 2027-03-10, vendas
No existe la posta Cerro
Costa guarda suero
La red tiene: suero 2027-01-15, suero 2027-05-01, suero 2027-09-30, vacuna 2027-04-20, suero 2027-03-10, vendas
```

<!-- plantilla -->
```java
import java.io.*;

class Insumo {
    private String nombre;
    private String vencimiento;

    public Insumo(String nombre, String vencimiento) {
        this.nombre = nombre;
        this.vencimiento = vencimiento;
    }

    public String getNombre() {
        return nombre;
    }

    public String getVencimiento() {
        return vencimiento;
    }

    public boolean vence() {
        return !vencimiento.equals("-");
    }
}

class Posta {

}

class RedDePostas {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        RedDePostas red = new RedDePostas();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("posta")) {
                if (red.abrir(p[1])) {
                    System.out.println(p[1] + " entra a la red");
                } else {
                    System.out.println(p[1] + " ya está en la red");
                }
            } else if (p[0].equals("guardar")) {
                if (red.guardar(p[1], new Insumo(p[2], p[3]))) {
                    System.out.println(p[1] + " guarda " + p[2]);
                } else {
                    System.out.println("No se pudo guardar " + p[2]);
                }
            } else if (p[0].equals("trasladar")) {
                if (red.trasladar(p[1], p[2], p[3])) {
                    System.out.println("De " + p[2] + " a " + p[3] + ": " + p[1]);
                } else {
                    System.out.println("No se pudo trasladar " + p[1]);
                }
            } else if (p[0].equals("revisar")) {
                Bolsa insumos = red.inventarioDe(p[1]);
                if (insumos == null) {
                    System.out.println("No existe la posta " + p[1]);
                } else {
                    System.out.println(p[1] + " tiene: " + texto(insumos));
                }
            } else {
                Bolsa insumos = red.inventario();
                if (insumos == null) {
                    System.out.println("La red no tiene insumos");
                } else {
                    System.out.println("La red tiene: " + texto(insumos));
                }
            }
            linea = lector.readLine();
        }
    }

    // Va sacando los insumos de la Bolsa a medida que los anota.
    static String texto(Bolsa insumos) {
        if (insumos.cuantos() == 0) {
            return "nada";
        }
        String texto = "";
        while (insumos.cuantos() > 0) {
            Insumo i = (Insumo) insumos.sacar(0);
            texto += (texto.isEmpty() ? "" : ", ") + i.getNombre() + (i.vence() ? " " + i.getVencimiento() : "");
        }
        return texto;
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Insumo {
    private String nombre;
    private String vencimiento;

    public Insumo(String nombre, String vencimiento) {
        this.nombre = nombre;
        this.vencimiento = vencimiento;
    }

    public String getNombre() {
        return nombre;
    }

    public String getVencimiento() {
        return vencimiento;
    }

    public boolean vence() {
        return !vencimiento.equals("-");
    }
}

class Posta {
    private Fichero queVencen = new Fichero();
    private Bolsa queNoVencen = new Bolsa();

    public boolean guardar(Insumo i) {
        if (!i.vence()) {
            queNoVencen.meter(i);
            return true;
        }
        FilaPorFecha fila = (FilaPorFecha) queVencen.buscar(i.getNombre());
        if (fila == null) {
            fila = new FilaPorFecha();
            queVencen.archivar(i.getNombre(), fila);
        }
        return fila.formar(i, i.getVencimiento());
    }

    public Insumo entregar(String insumo) {
        FilaPorFecha fila = (FilaPorFecha) queVencen.buscar(insumo);
        if (fila != null) {
            return (Insumo) fila.atender();
        }
        for (int k = 0; k < queNoVencen.cuantos(); k++) {
            Insumo i = (Insumo) queNoVencen.ver(k);
            if (i.getNombre().equals(insumo)) {
                return (Insumo) queNoVencen.sacar(k);
            }
        }
        return null;
    }

    // La fila no se puede mirar: hay que vaciarla y volver a formar a todos.
    private Bolsa contenido(FilaPorFecha fila) {
        Bolsa insumos = new Bolsa();
        Object o = fila.atender();
        while (o != null) {
            insumos.meter(o);
            o = fila.atender();
        }
        for (int k = 0; k < insumos.cuantos(); k++) {
            Insumo i = (Insumo) insumos.ver(k);
            fila.formar(i, i.getVencimiento());
        }
        return insumos;
    }

    public Bolsa inventario() {
        Bolsa todo = new Bolsa();
        Bolsa filas = queVencen.todos();
        for (int f = 0; f < filas.cuantos(); f++) {
            Bolsa insumos = contenido((FilaPorFecha) filas.ver(f));
            for (int k = 0; k < insumos.cuantos(); k++) {
                todo.meter(insumos.ver(k));
            }
        }
        for (int k = 0; k < queNoVencen.cuantos(); k++) {
            todo.meter(queNoVencen.ver(k));
        }
        return todo;
    }
}

class RedDePostas {
    private Fichero postas = new Fichero();

    public boolean abrir(String nombre) {
        return postas.archivar(nombre, new Posta());
    }

    public boolean guardar(String posta, Insumo i) {
        Posta p = (Posta) postas.buscar(posta);
        return p != null && p.guardar(i);
    }

    public boolean trasladar(String insumo, String desde, String hasta) {
        Posta origen = (Posta) postas.buscar(desde);
        Posta destino = (Posta) postas.buscar(hasta);
        if (origen == null || destino == null) {
            return false;
        }
        Insumo i = origen.entregar(insumo);
        if (i == null) {
            return false;
        }
        if (!destino.guardar(i)) {
            origen.guardar(i);
            return false;
        }
        return true;
    }

    public Bolsa inventarioDe(String posta) {
        Posta p = (Posta) postas.buscar(posta);
        return p == null ? null : p.inventario();
    }

    public Bolsa inventario() {
        Bolsa todo = new Bolsa();
        Bolsa lista = postas.todos();
        for (int n = 0; n < lista.cuantos(); n++) {
            Posta p = (Posta) lista.ver(n);
            Bolsa suyos = p.inventario();
            for (int k = 0; k < suyos.cuantos(); k++) {
                todo.meter(suyos.ver(k));
            }
        }
        return todo.cuantos() == 0 ? null : todo;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        RedDePostas red = new RedDePostas();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("posta")) {
                if (red.abrir(p[1])) {
                    System.out.println(p[1] + " entra a la red");
                } else {
                    System.out.println(p[1] + " ya está en la red");
                }
            } else if (p[0].equals("guardar")) {
                if (red.guardar(p[1], new Insumo(p[2], p[3]))) {
                    System.out.println(p[1] + " guarda " + p[2]);
                } else {
                    System.out.println("No se pudo guardar " + p[2]);
                }
            } else if (p[0].equals("trasladar")) {
                if (red.trasladar(p[1], p[2], p[3])) {
                    System.out.println("De " + p[2] + " a " + p[3] + ": " + p[1]);
                } else {
                    System.out.println("No se pudo trasladar " + p[1]);
                }
            } else if (p[0].equals("revisar")) {
                Bolsa insumos = red.inventarioDe(p[1]);
                if (insumos == null) {
                    System.out.println("No existe la posta " + p[1]);
                } else {
                    System.out.println(p[1] + " tiene: " + texto(insumos));
                }
            } else {
                Bolsa insumos = red.inventario();
                if (insumos == null) {
                    System.out.println("La red no tiene insumos");
                } else {
                    System.out.println("La red tiene: " + texto(insumos));
                }
            }
            linea = lector.readLine();
        }
    }

    // Va sacando los insumos de la Bolsa a medida que los anota.
    static String texto(Bolsa insumos) {
        if (insumos.cuantos() == 0) {
            return "nada";
        }
        String texto = "";
        while (insumos.cuantos() > 0) {
            Insumo i = (Insumo) insumos.sacar(0);
            texto += (texto.isEmpty() ? "" : ", ") + i.getNombre() + (i.vence() ? " " + i.getVencimiento() : "");
        }
        return texto;
    }
}
```

<!-- explicacion -->
Hay tres trampas:

- `FilaPorFecha` no se puede recorrer. Para saber qué tiene hay que vaciarla y después volver a formar a todos, o el inventario deja la posta sin insumos. Conviene hacerlo en un método privado.
- En `trasladar`, el insumo ya salió de la primera posta cuando se descubre que no cabe en la segunda. Hay que devolverlo antes de responder `false`.
- `inventario` arma una `Bolsa` nueva incluso si la posta solo tiene insumos que no vencen. Si entregara `queNoVencen`, quien la reciba podría vaciarla, y eso es justo lo que hace `Main` al mostrarla.

`RedDePostas` no sabe que existen las filas ni qué insumos vencen: eso lo decide `Posta`, que es la que guarda los datos.
