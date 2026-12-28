---
title: Las carpas del festival
difficulty: media
minutes: 25
tags:
  - Estante
  - insertar en orden
summary: Arma el programa de cada carpa insertando las funciones en orden y sin que se topen.
forbid:
  - listas
  - mapas
hints:
  - Dos funciones se topan si cada una empieza antes de que termine la otra. Si una termina justo cuando empieza la otra, no se topan.
  - text: En Carpa.agregar haz dos recorridos. El primero revisa si se topa con alguna; el segundo busca el primer lugar cuya función empieza después que la nueva.
    after: 2
  - text: En Festival.agregar, si carpas.buscar(nombre) entrega null, crea la carpa y archívala antes de seguir.
    after: 3
tests:
  - in: |-
      agregar Roja Magia 60 30
      agregar Roja Circo 0 45
      agregar Roja Danza 40 10
      agregar Roja Titeres 45 15
      agregar Azul Coro 50 40
      programa Roja
      programa Verde
      minuto 60
      minuto 45
      minuto 300
      fin
    out: |
      Magia en la carpa Roja
      Circo en la carpa Roja
      Danza se topa con otra función
      Titeres en la carpa Roja
      Coro en la carpa Azul
      Circo (0 a 45), Titeres (45 a 60), Magia (60 a 90)
      No existe la carpa Verde
      Ahora: Magia, Coro
      Ahora: Titeres
      Ahora no hay nada
  - in: |-
      minuto 0
      agregar A Uno 10 10
      agregar A Dos 20 10
      agregar A Tres 0 10
      agregar A Todo 5 20
      programa A
      minuto 19
      minuto 20
      fin
    out: |
      Ahora no hay nada
      Uno en la carpa A
      Dos en la carpa A
      Tres en la carpa A
      Todo se topa con otra función
      Tres (0 a 10), Uno (10 a 20), Dos (20 a 30)
      Ahora: Uno
      Ahora: Dos
  - in: |-
      agregar P Tarde 200 50
      agregar P Corta 210 5
      agregar P Larga 100 300
      agregar P Antes 100 100
      agregar P Fin 250 1
      programa P
      agregar Q Larga 100 300
      minuto 220
      minuto 99
      programa Q
      fin
    hidden: true
    out: |
      Tarde en la carpa P
      Corta se topa con otra función
      Larga se topa con otra función
      Antes en la carpa P
      Fin en la carpa P
      Antes (100 a 200), Tarde (200 a 250), Fin (250 a 251)
      Larga en la carpa Q
      Ahora: Tarde, Larga
      Ahora no hay nada
      Larga (100 a 400)
---

En un festival hay varias carpas, y en cada una se presentan funciones. La clase `Funcion` ya está escrita: tiene su título y los minutos, contados desde que abre el festival, en que empieza y termina. Completa `Carpa` y `Festival`:

```uml
class Festival
  - carpas: Fichero
  + agregar(carpa: String, f: Funcion): boolean
  + programa(carpa: String): String
  + enElMinuto(minuto: int): Bolsa

class Carpa
  - funciones: Estante
  + agregar(f: Funcion): boolean
  + programa(): String
  + enElMinuto(minuto: int): Funcion

class Funcion
  - titulo: String
  - inicio: int
  - duracion: int
  + getFin(): int

Festival "1" -- "*" Carpa
Carpa "1" -- "*" Funcion
```

- `Carpa.agregar` deja las funciones siempre ordenadas por la hora de inicio. Devuelve `false`, sin agregar nada, si la nueva se topa con otra de la misma carpa. Una puede empezar justo cuando termina la anterior.
- `Festival.agregar` crea la carpa la primera vez que aparece su nombre.
- `programa` devuelve las funciones como `título (inicio a fin)`, separadas por coma y espacio. El del festival devuelve `null` si la carpa no existe.
- `enElMinuto` de `Carpa` devuelve la función que se está presentando, o `null`. Una función que termina en el minuto 45 ya no está en ese minuto. El de `Festival` devuelve una `Bolsa` nueva con las de todas las carpas, en el orden en que aparecieron, o `null` si no hay ninguna.

Dispones de tres colecciones que ya existen:

| `Estante` | Qué hace |
| --- | --- |
| `void poner(Object o)` | agrega el objeto al final |
| `void ponerEn(int lugar, Object o)` | lo pone en ese lugar, contando desde 1, y corre los que siguen |
| `int largo()` | cuántos objetos hay |
| `void ir(int lugar)` | el actual pasa a ser el de ese lugar |
| `Object aqui()` | entrega el actual, o `null` si ese lugar no existe |
| `Object retirar()` | saca y entrega el actual; los que siguen se corren |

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
agregar Roja Magia 60 30
agregar Roja Circo 0 45
agregar Roja Danza 40 10
agregar Roja Titeres 45 15
agregar Azul Coro 50 40
programa Roja
programa Verde
minuto 60
minuto 45
minuto 300
fin
```

la salida es:

```output
Magia en la carpa Roja
Circo en la carpa Roja
Danza se topa con otra función
Titeres en la carpa Roja
Coro en la carpa Azul
Circo (0 a 45), Titeres (45 a 60), Magia (60 a 90)
No existe la carpa Verde
Ahora: Magia, Coro
Ahora: Titeres
Ahora no hay nada
```

<!-- plantilla -->
```java
import java.io.*;

class Funcion {
    private String titulo;
    private int inicio;
    private int duracion;

    public Funcion(String titulo, int inicio, int duracion) {
        this.titulo = titulo;
        this.inicio = inicio;
        this.duracion = duracion;
    }

    public String getTitulo() {
        return titulo;
    }

    public int getInicio() {
        return inicio;
    }

    public int getFin() {
        return inicio + duracion;
    }
}

class Carpa {
    private Estante funciones = new Estante();

    public boolean agregar(Funcion f) {
        return false;
    }

    public String programa() {
        return "";
    }

    public Funcion enElMinuto(int minuto) {
        return null;
    }
}

class Festival {
    private Fichero carpas = new Fichero();

    public boolean agregar(String carpa, Funcion f) {
        return false;
    }

    public String programa(String carpa) {
        return null;
    }

    public Bolsa enElMinuto(int minuto) {
        return null;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Festival festival = new Festival();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("agregar")) {
                Funcion f = new Funcion(p[2], Integer.parseInt(p[3]), Integer.parseInt(p[4]));
                if (festival.agregar(p[1], f)) {
                    System.out.println(p[2] + " en la carpa " + p[1]);
                } else {
                    System.out.println(p[2] + " se topa con otra función");
                }
            } else if (p[0].equals("programa")) {
                String programa = festival.programa(p[1]);
                System.out.println(programa == null ? "No existe la carpa " + p[1] : programa);
            } else {
                Bolsa ahora = festival.enElMinuto(Integer.parseInt(p[1]));
                if (ahora == null) {
                    System.out.println("Ahora no hay nada");
                } else {
                    String texto = "Ahora: ";
                    for (int i = 0; i < ahora.cuantos(); i++) {
                        texto += (i > 0 ? ", " : "") + ((Funcion) ahora.ver(i)).getTitulo();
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

class Funcion {
    private String titulo;
    private int inicio;
    private int duracion;

    public Funcion(String titulo, int inicio, int duracion) {
        this.titulo = titulo;
        this.inicio = inicio;
        this.duracion = duracion;
    }

    public String getTitulo() {
        return titulo;
    }

    public int getInicio() {
        return inicio;
    }

    public int getFin() {
        return inicio + duracion;
    }
}

class Carpa {
    private Estante funciones = new Estante();

    private Funcion en(int lugar) {
        funciones.ir(lugar);
        return (Funcion) funciones.aqui();
    }

    public boolean agregar(Funcion f) {
        for (int i = 1; i <= funciones.largo(); i++) {
            Funcion otra = en(i);
            if (f.getInicio() < otra.getFin() && otra.getInicio() < f.getFin()) {
                return false;
            }
        }
        int lugar = 1;
        while (lugar <= funciones.largo() && en(lugar).getInicio() < f.getInicio()) {
            lugar++;
        }
        funciones.ponerEn(lugar, f);
        return true;
    }

    public String programa() {
        String texto = "";
        for (int i = 1; i <= funciones.largo(); i++) {
            Funcion f = en(i);
            if (i > 1) {
                texto += ", ";
            }
            texto += f.getTitulo() + " (" + f.getInicio() + " a " + f.getFin() + ")";
        }
        return texto;
    }

    public Funcion enElMinuto(int minuto) {
        for (int i = 1; i <= funciones.largo(); i++) {
            Funcion f = en(i);
            if (f.getInicio() <= minuto && minuto < f.getFin()) {
                return f;
            }
        }
        return null;
    }
}

class Festival {
    private Fichero carpas = new Fichero();

    public boolean agregar(String carpa, Funcion f) {
        Carpa c = (Carpa) carpas.buscar(carpa);
        if (c == null) {
            c = new Carpa();
            carpas.archivar(carpa, c);
        }
        return c.agregar(f);
    }

    public String programa(String carpa) {
        Carpa c = (Carpa) carpas.buscar(carpa);
        if (c == null) {
            return null;
        }
        return c.programa();
    }

    public Bolsa enElMinuto(int minuto) {
        Bolsa ahora = new Bolsa();
        Bolsa todas = carpas.todos();
        for (int i = 0; i < todas.cuantos(); i++) {
            Funcion f = ((Carpa) todas.ver(i)).enElMinuto(minuto);
            if (f != null) {
                ahora.meter(f);
            }
        }
        return ahora.cuantos() == 0 ? null : ahora;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Festival festival = new Festival();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("agregar")) {
                Funcion f = new Funcion(p[2], Integer.parseInt(p[3]), Integer.parseInt(p[4]));
                if (festival.agregar(p[1], f)) {
                    System.out.println(p[2] + " en la carpa " + p[1]);
                } else {
                    System.out.println(p[2] + " se topa con otra función");
                }
            } else if (p[0].equals("programa")) {
                String programa = festival.programa(p[1]);
                System.out.println(programa == null ? "No existe la carpa " + p[1] : programa);
            } else {
                Bolsa ahora = festival.enElMinuto(Integer.parseInt(p[1]));
                if (ahora == null) {
                    System.out.println("Ahora no hay nada");
                } else {
                    String texto = "Ahora: ";
                    for (int i = 0; i < ahora.cuantos(); i++) {
                        texto += (i > 0 ? ", " : "") + ((Funcion) ahora.ver(i)).getTitulo();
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
El método privado `en(lugar)` junta el `ir`, el `aqui` y el cast, que si no se repetirían en cada recorrido. Para saber si dos funciones se topan basta una condición: cada una empieza antes de que termine la otra. Enumerar los casos por separado, una dentro de otra, por la izquierda, por la derecha, es más largo y se olvida alguno. Como en una carpa nunca hay dos a la vez, `enElMinuto` puede terminar en la primera que encuentra.

<!-- pasos -->
1. Dos funciones se topan si cada una empieza antes de que termine la otra.
2. Al agregar, revisa que no se tope con ninguna. Después avanza mientras las que hay empiecen antes, y ponla ahí.
3. El programa recorre los lugares y junta cada función con una coma entre ellas.
4. En el festival, busca la carpa. Si es su primera función, créala y archívala.
5. Para un minuto, pregúntale a cada carpa y junta en una bolsa nueva las respuestas que no sean null.

<!-- ojo -->
Una función ya no se está presentando en el minuto en que termina.

<!-- pregunta -->
```quiz
question: En una carpa hay una función del minuto 10 al 20. ¿Cuál de estas no se puede agregar?
options:
  - Del 0 al 10
  - Del 20 al 25
  - Del 5 al 30
answer: 2
explain: La cubre entera. Las otras dos solo la tocan en el borde, y eso está permitido.
```
