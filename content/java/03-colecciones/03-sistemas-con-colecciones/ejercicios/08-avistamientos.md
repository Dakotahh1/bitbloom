---
title: Aves en los senderos
difficulty: dificil
minutes: 50
tags:
  - cátedra
  - sistema completo
summary: Un problema con el formato y el tiempo de una cátedra, sobre los registros de aves de una reserva.
forbid:
  - listas
  - mapas
hints:
  - Empieza por Avistamiento y Sendero. Reserva solo encuentra senderos en su Fichero y les pide cosas.
  - text: Un registro se identifica por la especie y la fecha juntas. Un método boolean es(String especie, String fecha) en Avistamiento evita repetir esa comparación.
    after: 2
  - text: Para especies, recorre el Riel y mete cada nombre en una Bolsa nueva solo si todavía no está en ella.
    after: 3
tests:
  - in: |-
      sendero Laguna
      sendero Bosque
      ver Laguna garza 2026-05-02 3
      ver Laguna huala 2026-05-02 5
      ver Laguna garza 2026-05-02 1
      ver Laguna garza 2026-05-09 4
      ver Bosque garza 2026-05-02 6
      ver Duna pilpilen 2026-05-02 2
      masvisto garza
      especies Laguna
      corregir garza 2026-05-02
      masvisto garza
      especies Bosque
      masvisto chucao
      fin
    out: |
      Sendero Laguna abierto
      Sendero Bosque abierto
      Anotado
      Anotado
      No se anotó
      Anotado
      Anotado
      No se anotó
      garza se ve más en Laguna (7)
      Laguna: garza, huala
      Registros eliminados: 2
      garza se ve más en Laguna (4)
      Sin registros en Bosque
      Nadie ha visto chucao
  - in: |-
      especies Norte
      corregir loica 2026-01-01
      sendero Norte
      sendero Sur
      sendero Norte
      ver Sur loica 2026-01-01 2
      ver Norte loica 2026-01-05 2
      masvisto loica
      especies Sur
      fin
    out: |
      Sin registros en Norte
      Registros eliminados: 0
      Sendero Norte abierto
      Sendero Sur abierto
      Norte ya existe
      Anotado
      Anotado
      loica se ve más en Norte (2)
      Sur: loica
  - in: |-
      sendero A
      sendero B
      sendero C
      ver A tiuque 2026-03-01 1
      ver A diuca 2026-03-01 1
      ver A tiuque 2026-03-02 1
      ver A diuca 2026-03-02 1
      ver A zorzal 2026-03-02 9
      ver C tiuque 2026-03-02 5
      ver C tiuque 2026-03-03 1
      especies A
      masvisto tiuque
      corregir tiuque 2026-03-02
      masvisto tiuque
      especies A
      ver A tiuque 2026-03-02 8
      masvisto tiuque
      especies A
      corregir zorzal 2026-03-01
      especies B
      fin
    hidden: true
    out: |
      Sendero A abierto
      Sendero B abierto
      Sendero C abierto
      Anotado
      Anotado
      Anotado
      Anotado
      Anotado
      Anotado
      Anotado
      A: tiuque, diuca, zorzal
      tiuque se ve más en C (6)
      Registros eliminados: 2
      tiuque se ve más en A (1)
      A: tiuque, diuca, zorzal
      Anotado
      tiuque se ve más en A (9)
      A: tiuque, diuca, zorzal
      Registros eliminados: 0
      Sin registros en B
---

Una reserva natural lleva el registro de las aves que se ven en sus senderos. Escribe las clases `Avistamiento`, `Sendero` y `Reserva`.

**Avistamiento.** Tiene una especie, una fecha y la cantidad de aves que se vieron. La especie y la fecha, juntas, lo identifican. Se crea con `new Avistamiento(especie, fecha, cantidad)`.

**Sendero.** Tiene un nombre que lo identifica y un `Riel` con sus avistamientos. Se crea con `new Sendero(nombre)`. Sus métodos son:

- `String getNombre()`.
- `boolean agregar(Avistamiento a)`: devuelve `false`, sin agregarlo, si ya hay uno con la misma especie y la misma fecha.
- `boolean quitar(String especie, String fecha)`: elimina ese registro. Devuelve `false` si no estaba.
- `int contar(String especie)`: cuántas aves de esa especie se han visto, sumando las cantidades.
- `Bolsa especies()`: una `Bolsa` nueva con los nombres de las especies vistas, sin repetir y en el orden en que aparecen, o `null` si no hay registros.

**Reserva.** Tiene un `Fichero` con sus senderos. Sus métodos son:

- `boolean agregarSendero(Sendero s)`: devuelve `false` si ya hay uno con ese nombre.
- `boolean registrar(String sendero, Avistamiento a)`: devuelve `false` si el sendero no existe o si ya tenía ese registro. Debe usar `agregar` de `Sendero`.
- `int corregir(String especie, String fecha)`: elimina ese registro de todos los senderos y devuelve de cuántos lo eliminó. Debe usar `quitar` de `Sendero`.
- `Sendero masVisto(String especie)`: el sendero donde más aves de esa especie se han visto, o `null` si nadie la ha visto. Si hay empate, el que se agregó primero.
- `Bolsa especies(String sendero)`: las de ese sendero, o `null` si no existe o no tiene registros.

Ningún método público puede entregar la colección interna de una clase. Dispones de tres colecciones que ya existen, y no debes escribirlas ni agregarles métodos:

| `Riel` | Qué hace |
| --- | --- |
| `void enganchar(Object o)` | agrega el objeto al final, sin mover el actual |
| `void alInicio()` | el actual pasa a ser el primero |
| `void avanzar()` | el actual pasa a ser el siguiente |
| `boolean seAcabo()` | dice si ya se pasó del último |
| `Object actual()` | entrega el actual, o `null` si se acabó |
| `Object quitar()` | saca y entrega el actual; el siguiente pasa a ser el actual |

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
sendero Laguna
sendero Bosque
ver Laguna garza 2026-05-02 3
ver Laguna huala 2026-05-02 5
ver Laguna garza 2026-05-02 1
ver Laguna garza 2026-05-09 4
ver Bosque garza 2026-05-02 6
ver Duna pilpilen 2026-05-02 2
masvisto garza
especies Laguna
corregir garza 2026-05-02
masvisto garza
especies Bosque
masvisto chucao
fin
```

la salida es:

```output
Sendero Laguna abierto
Sendero Bosque abierto
Anotado
Anotado
No se anotó
Anotado
Anotado
No se anotó
garza se ve más en Laguna (7)
Laguna: garza, huala
Registros eliminados: 2
garza se ve más en Laguna (4)
Sin registros en Bosque
Nadie ha visto chucao
```

<!-- plantilla -->
```java
import java.io.*;

class Avistamiento {

}

class Sendero {

}

class Reserva {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Reserva reserva = new Reserva();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("sendero")) {
                if (reserva.agregarSendero(new Sendero(p[1]))) {
                    System.out.println("Sendero " + p[1] + " abierto");
                } else {
                    System.out.println(p[1] + " ya existe");
                }
            } else if (p[0].equals("ver")) {
                Avistamiento a = new Avistamiento(p[2], p[3], Integer.parseInt(p[4]));
                System.out.println(reserva.registrar(p[1], a) ? "Anotado" : "No se anotó");
            } else if (p[0].equals("corregir")) {
                System.out.println("Registros eliminados: " + reserva.corregir(p[1], p[2]));
            } else if (p[0].equals("masvisto")) {
                Sendero s = reserva.masVisto(p[1]);
                if (s == null) {
                    System.out.println("Nadie ha visto " + p[1]);
                } else {
                    System.out.println(p[1] + " se ve más en " + s.getNombre() + " (" + s.contar(p[1]) + ")");
                }
            } else {
                Bolsa especies = reserva.especies(p[1]);
                if (especies == null) {
                    System.out.println("Sin registros en " + p[1]);
                } else {
                    String texto = p[1] + ": ";
                    for (int i = 0; i < especies.cuantos(); i++) {
                        texto += (i > 0 ? ", " : "") + especies.ver(i);
                    }
                    System.out.println(texto);
                }
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Avistamiento {
    private String especie;
    private String fecha;
    private int cantidad;

    public Avistamiento(String especie, String fecha, int cantidad) {
        this.especie = especie;
        this.fecha = fecha;
        this.cantidad = cantidad;
    }

    public String getEspecie() {
        return especie;
    }

    public String getFecha() {
        return fecha;
    }

    public int getCantidad() {
        return cantidad;
    }

    public boolean es(String especie, String fecha) {
        return this.especie.equals(especie) && this.fecha.equals(fecha);
    }
}

class Sendero {
    private String nombre;
    private Riel avistamientos = new Riel();

    public Sendero(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public boolean agregar(Avistamiento a) {
        avistamientos.alInicio();
        while (!avistamientos.seAcabo()) {
            if (((Avistamiento) avistamientos.actual()).es(a.getEspecie(), a.getFecha())) {
                return false;
            }
            avistamientos.avanzar();
        }
        avistamientos.enganchar(a);
        return true;
    }

    public boolean quitar(String especie, String fecha) {
        avistamientos.alInicio();
        while (!avistamientos.seAcabo()) {
            if (((Avistamiento) avistamientos.actual()).es(especie, fecha)) {
                avistamientos.quitar();
                return true;
            }
            avistamientos.avanzar();
        }
        return false;
    }

    public int contar(String especie) {
        int total = 0;
        avistamientos.alInicio();
        while (!avistamientos.seAcabo()) {
            Avistamiento a = (Avistamiento) avistamientos.actual();
            if (a.getEspecie().equals(especie)) {
                total += a.getCantidad();
            }
            avistamientos.avanzar();
        }
        return total;
    }

    private boolean contiene(Bolsa nombres, String especie) {
        for (int i = 0; i < nombres.cuantos(); i++) {
            if (nombres.ver(i).equals(especie)) {
                return true;
            }
        }
        return false;
    }

    public Bolsa especies() {
        Bolsa nombres = new Bolsa();
        avistamientos.alInicio();
        while (!avistamientos.seAcabo()) {
            String especie = ((Avistamiento) avistamientos.actual()).getEspecie();
            if (!contiene(nombres, especie)) {
                nombres.meter(especie);
            }
            avistamientos.avanzar();
        }
        return nombres.cuantos() == 0 ? null : nombres;
    }
}

class Reserva {
    private Fichero senderos = new Fichero();

    public boolean agregarSendero(Sendero s) {
        return senderos.archivar(s.getNombre(), s);
    }

    public boolean registrar(String sendero, Avistamiento a) {
        Sendero s = (Sendero) senderos.buscar(sendero);
        if (s == null) {
            return false;
        }
        return s.agregar(a);
    }

    public int corregir(String especie, String fecha) {
        int eliminados = 0;
        Bolsa todos = senderos.todos();
        for (int i = 0; i < todos.cuantos(); i++) {
            if (((Sendero) todos.ver(i)).quitar(especie, fecha)) {
                eliminados++;
            }
        }
        return eliminados;
    }

    public Sendero masVisto(String especie) {
        Sendero mejor = null;
        int maximo = 0;
        Bolsa todos = senderos.todos();
        for (int i = 0; i < todos.cuantos(); i++) {
            Sendero s = (Sendero) todos.ver(i);
            int vistas = s.contar(especie);
            if (vistas > maximo) {
                maximo = vistas;
                mejor = s;
            }
        }
        return mejor;
    }

    public Bolsa especies(String sendero) {
        Sendero s = (Sendero) senderos.buscar(sendero);
        if (s == null) {
            return null;
        }
        return s.especies();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Reserva reserva = new Reserva();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("sendero")) {
                if (reserva.agregarSendero(new Sendero(p[1]))) {
                    System.out.println("Sendero " + p[1] + " abierto");
                } else {
                    System.out.println(p[1] + " ya existe");
                }
            } else if (p[0].equals("ver")) {
                Avistamiento a = new Avistamiento(p[2], p[3], Integer.parseInt(p[4]));
                System.out.println(reserva.registrar(p[1], a) ? "Anotado" : "No se anotó");
            } else if (p[0].equals("corregir")) {
                System.out.println("Registros eliminados: " + reserva.corregir(p[1], p[2]));
            } else if (p[0].equals("masvisto")) {
                Sendero s = reserva.masVisto(p[1]);
                if (s == null) {
                    System.out.println("Nadie ha visto " + p[1]);
                } else {
                    System.out.println(p[1] + " se ve más en " + s.getNombre() + " (" + s.contar(p[1]) + ")");
                }
            } else {
                Bolsa especies = reserva.especies(p[1]);
                if (especies == null) {
                    System.out.println("Sin registros en " + p[1]);
                } else {
                    String texto = p[1] + ": ";
                    for (int i = 0; i < especies.cuantos(); i++) {
                        texto += (i > 0 ? ", " : "") + especies.ver(i);
                    }
                    System.out.println(texto);
                }
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Las tres clases se reparten el problema: `Avistamiento` sabe si es el de cierta especie y fecha, `Sendero` maneja su lista y `Reserva` junta las respuestas. En `masVisto`, partir con `maximo = 0` y comparar con `>` resuelve dos cosas a la vez: si nadie ha visto la especie, `mejor` se queda en `null`, y en un empate gana el primero. En `contiene` no hace falta un cast, porque `equals` es de los pocos métodos que tiene `Object`, y al ejecutarse compara como texto.

<!-- pasos -->
1. El avistamiento guarda sus datos y puede responder si es de cierta especie y cierta fecha.
2. En el sendero, agregar, quitar y contar son el mismo recorrido con distinta tarea.
3. Las especies se juntan en una bolsa nueva, mirando antes que no estén.
4. En la reserva, el fichero encuentra el sendero por su nombre, y registrar le pasa el trabajo.
5. Para corregir y para el más visto, recorre todos los senderos y pregúntale a cada uno.

<!-- ojo -->
Contar suma las cantidades de aves, no los registros.

<!-- pregunta -->
```quiz
question: Laguna tiene garza el día 2, con 3 aves. Llega garza el día 2, con 1 ave. ¿Qué pasa?
options:
  - Se suman y quedan 4
  - No se anota
  - Reemplaza a la primera
answer: 1
explain: La especie y la fecha juntas identifican el registro, y ese ya está.
```
