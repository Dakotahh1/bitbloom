---
title: Objetos perdidos
difficulty: facil
minutes: 15
tags:
  - Object
  - instanceof
  - casting
summary: Reconoce y usa objetos de distintas clases guardados en una misma lista.
hints:
  - La lista es un ArrayList<Object>. Al recorrerla, cada elemento es un Object, y hay que preguntar qué es antes de usarlo.
  - text: Con instanceof reconoces una llave, y con el casting (Llave) puedes llamar a getPuerta.
    after: 2
  - text: En reclamarLlave, si la encuentras, quítala de la lista y devuélvela de inmediato. Quitar y seguir recorriendo con for-each detiene el programa.
    after: 3
tests:
  - in: |-
      paraguas rojo
      llave 14
      nota devolver el libro
      paraguas negro
      llave 7
      colores
      reclamar 7
      reclamar 7
      notas
      quedan
    out: |
      Paraguas: rojo, negro
      Se entregó la llave de la puerta 7
      No hay una llave de la puerta 7
      "devolver el libro"
      Quedan 4 cosas
  - in: |-
      colores
      notas
      quedan
      nota hola
      nota chao
      notas
      quedan
    out: |
      Paraguas: ninguno
      Quedan 0 cosas
      "hola"
      "chao"
      Quedan 2 cosas
  - in: |-
      llave 3
      llave 3
      paraguas 3
      nota 3
      reclamar 3
      quedan
      colores
      reclamar 3
      reclamar 3
      quedan
      notas
    hidden: true
    out: |
      Se entregó la llave de la puerta 3
      Quedan 3 cosas
      Paraguas: 3
      Se entregó la llave de la puerta 3
      No hay una llave de la puerta 3
      Quedan 2 cosas
      "3"
---

En la caja de objetos perdidos de una biblioteca hay de todo: paraguas, llaves y notas de papel. No tienen nada en común, salvo que son objetos, así que se guardan en una lista de `Object`:

```uml
class ObjetosPerdidos
  - cosas: ArrayList<Object>
  + dejar(cosa: Object)
  + reclamarLlave(puerta: int): Llave
  + colores(): String
  + notas(): ArrayList<String>
  + cuantas(): int

class Paraguas
  + getColor(): String

class Llave
  + getPuerta(): int

fila: ObjetosPerdidos
fila: Paraguas Llave
```

`Paraguas` y `Llave` ya están escritas, y una nota es un `String`. Escribe `ObjetosPerdidos`:

- `dejar` guarda cualquier objeto al final.
- `reclamarLlave` saca de la caja la primera llave de esa puerta y la devuelve, o devuelve `null` si no hay.
- `colores` devuelve los colores de los paraguas en orden, separados por coma y espacio, o `ninguno`.
- `notas` devuelve una lista nueva con los textos.
- `cuantas` dice cuántas cosas quedan.

`Main` ya está escrito. Con esta entrada:

```text
paraguas rojo
llave 14
nota devolver el libro
paraguas negro
llave 7
colores
reclamar 7
reclamar 7
notas
quedan
```

la salida es:

```output
Paraguas: rojo, negro
Se entregó la llave de la puerta 7
No hay una llave de la puerta 7
"devolver el libro"
Quedan 4 cosas
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.ArrayList;

class Paraguas {
    private String color;

    public Paraguas(String color) {
        this.color = color;
    }

    public String getColor() {
        return color;
    }
}

class Llave {
    private int puerta;

    public Llave(int puerta) {
        this.puerta = puerta;
    }

    public int getPuerta() {
        return puerta;
    }
}

class ObjetosPerdidos {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        ObjetosPerdidos caja = new ObjetosPerdidos();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("paraguas")) {
                caja.dejar(new Paraguas(p[1]));
            } else if (p[0].equals("llave")) {
                caja.dejar(new Llave(Integer.parseInt(p[1])));
            } else if (p[0].equals("nota")) {
                caja.dejar(linea.substring(5));
            } else if (p[0].equals("reclamar")) {
                Llave llave = caja.reclamarLlave(Integer.parseInt(p[1]));
                System.out.println((llave == null ? "No hay una" : "Se entregó la") + " llave de la puerta " + p[1]);
            } else if (p[0].equals("colores")) {
                System.out.println("Paraguas: " + caja.colores());
            } else if (p[0].equals("notas")) {
                for (String nota : caja.notas()) {
                    System.out.println("\"" + nota + "\"");
                }
            } else {
                System.out.println("Quedan " + caja.cuantas() + " cosas");
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.ArrayList;

class Paraguas {
    private String color;

    public Paraguas(String color) {
        this.color = color;
    }

    public String getColor() {
        return color;
    }
}

class Llave {
    private int puerta;

    public Llave(int puerta) {
        this.puerta = puerta;
    }

    public int getPuerta() {
        return puerta;
    }
}

class ObjetosPerdidos {
    private ArrayList<Object> cosas = new ArrayList<>();

    public void dejar(Object cosa) {
        cosas.add(cosa);
    }

    public Llave reclamarLlave(int puerta) {
        for (Object cosa : cosas) {
            if (cosa instanceof Llave) {
                Llave llave = (Llave) cosa;
                if (llave.getPuerta() == puerta) {
                    cosas.remove(llave);
                    return llave;
                }
            }
        }
        return null;
    }

    public String colores() {
        String texto = "";
        for (Object cosa : cosas) {
            if (cosa instanceof Paraguas) {
                texto += (texto.isEmpty() ? "" : ", ") + ((Paraguas) cosa).getColor();
            }
        }
        return texto.isEmpty() ? "ninguno" : texto;
    }

    public ArrayList<String> notas() {
        ArrayList<String> textos = new ArrayList<>();
        for (Object cosa : cosas) {
            if (cosa instanceof String) {
                textos.add((String) cosa);
            }
        }
        return textos;
    }

    public int cuantas() {
        return cosas.size();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        ObjetosPerdidos caja = new ObjetosPerdidos();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("paraguas")) {
                caja.dejar(new Paraguas(p[1]));
            } else if (p[0].equals("llave")) {
                caja.dejar(new Llave(Integer.parseInt(p[1])));
            } else if (p[0].equals("nota")) {
                caja.dejar(linea.substring(5));
            } else if (p[0].equals("reclamar")) {
                Llave llave = caja.reclamarLlave(Integer.parseInt(p[1]));
                System.out.println((llave == null ? "No hay una" : "Se entregó la") + " llave de la puerta " + p[1]);
            } else if (p[0].equals("colores")) {
                System.out.println("Paraguas: " + caja.colores());
            } else if (p[0].equals("notas")) {
                for (String nota : caja.notas()) {
                    System.out.println("\"" + nota + "\"");
                }
            } else {
                System.out.println("Quedan " + caja.cuantas() + " cosas");
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
Este es un buen lugar para `instanceof`: las cosas no comparten ningún método que se les pueda pedir a todas. La solución usa las dos formas del casting, guardando el resultado en una variable y convirtiendo en la misma expresión. En `reclamarLlave`, el `return` justo después de quitar es lo que permite hacerlo dentro del `for`, porque el recorrido no sigue.

<!-- pasos -->
1. Guarda todo en una lista de Object.
2. Para la llave, recorre la lista: si la cosa es una llave, conviértela y mira su puerta.
3. Cuando encuentras la que buscas, sácala de la lista y entrégala de inmediato.
4. Los colores y las notas son el mismo recorrido con otra pregunta: si es un paraguas, o si es un texto.
5. Las notas van en una lista nueva. Los colores, en un texto con comas.

<!-- ojo -->
Una llave reclamada sale de la caja. Las notas y los paraguas se quedan.
