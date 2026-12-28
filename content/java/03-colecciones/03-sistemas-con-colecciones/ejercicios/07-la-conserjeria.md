---
title: Encomiendas en la conserjería
difficulty: dificil
minutes: 30
tags:
  - FilaPorFecha
  - colección de colecciones
summary: Guarda una fila de encomiendas por departamento y cuéntalas usando una colección que no dice su tamaño.
forbid:
  - listas
  - mapas
hints:
  - El Fichero tiene como clave el departamento y como valor su FilaPorFecha. Créala la primera vez que llega algo para ese departamento.
  - text: FilaPorFecha no dice cuántos objetos tiene. Hay que atenderlos todos, contarlos y volver a formarlos.
    after: 2
  - text: Escribe un método privado que vacíe una fila en una Bolsa, los vuelva a formar en el mismo orden y entregue la Bolsa. Sirve para pendientes y para masAntigua.
    after: 3
tests:
  - in: |-
      antigua
      recibir 101 Libreria 2026-05-12
      recibir 101 Zapateria 2026-05-03
      recibir 204 Farmacia 2026-05-08
      recibir 101 Vivero 2026-05-20
      recibir 101 Joyeria 2026-05-01
      pendientes 101
      pendientes 101
      antigua
      entregar 101
      entregar 101
      antigua
      pendientes 101
      entregar 305
      fin
    out: |
      No hay encomiendas
      Recibida para el 101
      Recibida para el 101
      Recibida para el 204
      Recibida para el 101
      El 101 no tiene espacio
      El 101 tiene 3
      El 101 tiene 3
      La más antigua es de Zapateria (2026-05-03)
      El 101 retira la de Zapateria (2026-05-03)
      El 101 retira la de Libreria (2026-05-12)
      La más antigua es de Farmacia (2026-05-08)
      El 101 tiene 1
      El 305 no tiene encomiendas
  - in: |-
      recibir 1 A 2026-01-01
      recibir 1 B 2026-01-01
      antigua
      pendientes 1
      entregar 1
      entregar 1
      entregar 1
      pendientes 1
      antigua
      fin
    out: |
      Recibida para el 1
      Recibida para el 1
      La más antigua es de A (2026-01-01)
      El 1 tiene 2
      El 1 retira la de A (2026-01-01)
      El 1 retira la de B (2026-01-01)
      El 1 no tiene encomiendas
      El 1 tiene 0
      No hay encomiendas
  - in: |-
      recibir 9 Uno 2026-02-10
      recibir 8 Dos 2026-02-10
      antigua
      entregar 9
      antigua
      recibir 9 Tres 2025-12-31
      antigua
      pendientes 7
      recibir 8 Cuatro 2026-02-10
      recibir 8 Cinco 2026-02-09
      recibir 8 Seis 2026-02-08
      antigua
      pendientes 8
      entregar 8
      entregar 8
      entregar 8
      fin
    hidden: true
    out: |
      Recibida para el 9
      Recibida para el 8
      La más antigua es de Uno (2026-02-10)
      El 9 retira la de Uno (2026-02-10)
      La más antigua es de Dos (2026-02-10)
      Recibida para el 9
      La más antigua es de Tres (2025-12-31)
      El 7 tiene 0
      Recibida para el 8
      Recibida para el 8
      El 8 no tiene espacio
      La más antigua es de Tres (2025-12-31)
      El 8 tiene 3
      El 8 retira la de Cinco (2026-02-09)
      El 8 retira la de Dos (2026-02-10)
      El 8 retira la de Cuatro (2026-02-10)
---

La conserjería de un edificio guarda las encomiendas que llegan para cada departamento. Escribe dos clases:

```uml
class Conserjeria
  - filas: Fichero
  + recibir(depto: String, e: Encomienda): boolean
  + entregar(depto: String): Encomienda
  + pendientes(depto: String): int
  + masAntigua(): Encomienda

class Encomienda
  - remitente: String
  - fecha: String
  + getRemitente(): String
  + getFecha(): String

Conserjeria "1" -- "*" Encomienda
```

Las encomiendas de cada departamento van en su propia `FilaPorFecha`, y las filas se guardan en un `Fichero` cuya clave es el departamento.

- `recibir` crea la fila la primera vez que llega algo para el departamento. Devuelve `false` si la fila está llena.
- `entregar` saca y devuelve la encomienda más antigua del departamento, o `null` si no tiene.
- `pendientes` devuelve cuántas tiene guardadas el departamento. No debe cambiar nada: después de preguntar, las encomiendas siguen ahí y en el mismo orden.
- `masAntigua` devuelve la de fecha más antigua de todo el edificio, sin sacarla, o `null` si no hay ninguna. Si dos tienen la misma fecha, la del departamento que recibió algo primero.

Las fechas vienen como `2026-05-12`, así que compararlas con `compareTo` las ordena bien. Dispones de tres colecciones que ya existen:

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

`Main` ya está escrito y lee órdenes hasta `fin`. Con esta entrada:

```text
antigua
recibir 101 Libreria 2026-05-12
recibir 101 Zapateria 2026-05-03
recibir 204 Farmacia 2026-05-08
recibir 101 Vivero 2026-05-20
recibir 101 Joyeria 2026-05-01
pendientes 101
pendientes 101
antigua
entregar 101
entregar 101
antigua
pendientes 101
entregar 305
fin
```

la salida es:

```output
No hay encomiendas
Recibida para el 101
Recibida para el 101
Recibida para el 204
Recibida para el 101
El 101 no tiene espacio
El 101 tiene 3
El 101 tiene 3
La más antigua es de Zapateria (2026-05-03)
El 101 retira la de Zapateria (2026-05-03)
El 101 retira la de Libreria (2026-05-12)
La más antigua es de Farmacia (2026-05-08)
El 101 tiene 1
El 305 no tiene encomiendas
```

<!-- plantilla -->
```java
import java.io.*;

class Encomienda {

}

class Conserjeria {

}

public class Main {
    static String datos(Encomienda e) {
        return e.getRemitente() + " (" + e.getFecha() + ")";
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Conserjeria conserjeria = new Conserjeria();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("recibir")) {
                if (conserjeria.recibir(p[1], new Encomienda(p[2], p[3]))) {
                    System.out.println("Recibida para el " + p[1]);
                } else {
                    System.out.println("El " + p[1] + " no tiene espacio");
                }
            } else if (p[0].equals("entregar")) {
                Encomienda e = conserjeria.entregar(p[1]);
                if (e == null) {
                    System.out.println("El " + p[1] + " no tiene encomiendas");
                } else {
                    System.out.println("El " + p[1] + " retira la de " + datos(e));
                }
            } else if (p[0].equals("pendientes")) {
                System.out.println("El " + p[1] + " tiene " + conserjeria.pendientes(p[1]));
            } else {
                Encomienda e = conserjeria.masAntigua();
                System.out.println(e == null ? "No hay encomiendas" : "La más antigua es de " + datos(e));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Encomienda {
    private String remitente;
    private String fecha;

    public Encomienda(String remitente, String fecha) {
        this.remitente = remitente;
        this.fecha = fecha;
    }

    public String getRemitente() {
        return remitente;
    }

    public String getFecha() {
        return fecha;
    }
}

class Conserjeria {
    private Fichero filas = new Fichero();

    private Bolsa mirar(FilaPorFecha fila) {
        Bolsa todas = new Bolsa();
        Encomienda e = (Encomienda) fila.atender();
        while (e != null) {
            todas.meter(e);
            e = (Encomienda) fila.atender();
        }
        for (int i = 0; i < todas.cuantos(); i++) {
            e = (Encomienda) todas.ver(i);
            fila.formar(e, e.getFecha());
        }
        return todas;
    }

    public boolean recibir(String depto, Encomienda e) {
        FilaPorFecha fila = (FilaPorFecha) filas.buscar(depto);
        if (fila == null) {
            fila = new FilaPorFecha();
            filas.archivar(depto, fila);
        }
        return fila.formar(e, e.getFecha());
    }

    public Encomienda entregar(String depto) {
        FilaPorFecha fila = (FilaPorFecha) filas.buscar(depto);
        if (fila == null) {
            return null;
        }
        return (Encomienda) fila.atender();
    }

    public int pendientes(String depto) {
        FilaPorFecha fila = (FilaPorFecha) filas.buscar(depto);
        if (fila == null) {
            return 0;
        }
        return mirar(fila).cuantos();
    }

    public Encomienda masAntigua() {
        Encomienda antigua = null;
        Bolsa todas = filas.todos();
        for (int i = 0; i < todas.cuantos(); i++) {
            Encomienda e = (Encomienda) mirar((FilaPorFecha) todas.ver(i)).ver(0);
            if (e != null && (antigua == null || e.getFecha().compareTo(antigua.getFecha()) < 0)) {
                antigua = e;
            }
        }
        return antigua;
    }
}

public class Main {
    static String datos(Encomienda e) {
        return e.getRemitente() + " (" + e.getFecha() + ")";
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Conserjeria conserjeria = new Conserjeria();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("recibir")) {
                if (conserjeria.recibir(p[1], new Encomienda(p[2], p[3]))) {
                    System.out.println("Recibida para el " + p[1]);
                } else {
                    System.out.println("El " + p[1] + " no tiene espacio");
                }
            } else if (p[0].equals("entregar")) {
                Encomienda e = conserjeria.entregar(p[1]);
                if (e == null) {
                    System.out.println("El " + p[1] + " no tiene encomiendas");
                } else {
                    System.out.println("El " + p[1] + " retira la de " + datos(e));
                }
            } else if (p[0].equals("pendientes")) {
                System.out.println("El " + p[1] + " tiene " + conserjeria.pendientes(p[1]));
            } else {
                Encomienda e = conserjeria.masAntigua();
                System.out.println(e == null ? "No hay encomiendas" : "La más antigua es de " + datos(e));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Una colección que solo deja formar y atender obliga a vaciarla para mirarla, y a devolver todo a su lugar. Para ver la primera parece que bastaría atenderla y formarla de nuevo, pero si hay otra con la misma fecha, la que vuelve queda detrás y el orden cambió. Sacarlas todas y formarlas en el orden en que salieron no tiene ese problema. `mirar` deja la fila igual que antes y entrega una copia, y con ella `pendientes` y `masAntigua` son directos.

<!-- pasos -->
1. Al recibir, busca la fila del departamento. Si no existe, créala y archívala. Después forma la encomienda.
2. Entregar es atender esa fila, si existe.
3. La fila no deja mirar sin sacar. Para contar, saca todo a una bolsa y vuelve a formarlo.
4. Ese mismo método te muestra cuál es la primera de cada fila.
5. Para la más antigua, recorre las filas y quédate con la de fecha menor.

<!-- ojo -->
Después de preguntar, las encomiendas tienen que seguir ahí y en el mismo orden.

<!-- pregunta -->
```quiz
question: Al 101 le llegan encomiendas del 12, del 3 y del 20 de mayo. Preguntas cuántas tiene y después retira una. ¿Cuál se lleva?
options:
  - La del 12
  - La del 3
  - La del 20
answer: 1
explain: Sale la de fecha más antigua, y preguntar no cambia nada.
```
