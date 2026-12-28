---
title: Concurso de trompos
difficulty: media
minutes: 18
tags:
  - inserción en orden
  - arreglos de objetos
summary: Mantiene un cuadro con los mejores lanzamientos, insertando cada uno en su lugar.
hints:
  - El cuadro siempre está ordenado, de más a menos segundos. Un lanzamiento nuevo va en la primera posición donde haya uno estrictamente menor, o al final si todavía hay espacio.
  - text: Antes de insertar hay que correr a la derecha, empezando por el último. Si empiezas por el principio, copias el mismo objeto en todas partes.
    after: 2
  - text: Si el cuadro está lleno, el último se pierde al correr. La cantidad solo sube cuando había espacio.
    after: 3
tests:
  - in: |-
      3
      Rayo 41
      Pancha 55
      Memo 38
      Yeya 47
      Toño 20
    out: |
      Rayo entra en el lugar 1
      Pancha entra en el lugar 1
      Memo entra en el lugar 3
      Yeya entra en el lugar 2
      Toño queda fuera
      1. Pancha 55 s
      2. Yeya 47 s
      3. Rayo 41 s
  - in: |-
      5
      Lalo 30
    out: |
      Lalo entra en el lugar 1
      1. Lalo 30 s
  - in: |-
      2
      Ada 40
      Beto 40
      Cata 40
      Dani 41
      Ada 41
    hidden: true
    out: |
      Ada entra en el lugar 1
      Beto entra en el lugar 2
      Cata queda fuera
      Dani entra en el lugar 1
      Ada entra en el lugar 2
      1. Dani 41 s
      2. Ada 41 s
  - in: '4'
    hidden: true
    out: |
      Sin lanzamientos
---

En la plaza hay un concurso de trompos y gana el que baila más tiempo. Un cuadro muestra solo los mejores lanzamientos, ordenados de más a menos segundos. Si dos duran lo mismo, va antes el que llegó primero.

La clase `Lanzamiento` y el `main` ya están escritos. Completa la clase `Cuadro`, que guarda los lanzamientos en un arreglo que **siempre está ordenado**:

- `Cuadro(int lugares)`;
- `registrar(Lanzamiento l)` pone el lanzamiento en su lugar y devuelve cuál es, contando desde 1. Si el cuadro está lleno, el último sale. Si el nuevo no alcanza a entrar, devuelve 0;
- `getCantidad()` y `get(int i)`, con posiciones desde 0.

El `main` lee la cantidad de lugares y después un lanzamiento por línea, hasta que se acabe la entrada.

Con esta entrada:

```text
3
Rayo 41
Pancha 55
Memo 38
Yeya 47
Toño 20
```

la salida es:

```output
Rayo entra en el lugar 1
Pancha entra en el lugar 1
Memo entra en el lugar 3
Yeya entra en el lugar 2
Toño queda fuera
1. Pancha 55 s
2. Yeya 47 s
3. Rayo 41 s
```

<!-- plantilla -->
```java
import java.io.*;

class Lanzamiento {
    private String nombre;
    private int segundos;

    public Lanzamiento(String nombre, int segundos) {
        this.nombre = nombre;
        this.segundos = segundos;
    }

    public String getNombre() {
        return nombre;
    }

    public int getSegundos() {
        return segundos;
    }

    @Override
    public String toString() {
        return nombre + " " + segundos + " s";
    }
}

class Cuadro {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Cuadro cuadro = new Cuadro(Integer.parseInt(lector.readLine()));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            Lanzamiento l = new Lanzamiento(p[0], Integer.parseInt(p[1]));
            int lugar = cuadro.registrar(l);
            if (lugar == 0) {
                System.out.println(l.getNombre() + " queda fuera");
            } else {
                System.out.println(l.getNombre() + " entra en el lugar " + lugar);
            }
            linea = lector.readLine();
        }
        if (cuadro.getCantidad() == 0) {
            System.out.println("Sin lanzamientos");
        }
        for (int i = 0; i < cuadro.getCantidad(); i++) {
            System.out.println((i + 1) + ". " + cuadro.get(i));
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;

class Lanzamiento {
    private String nombre;
    private int segundos;

    public Lanzamiento(String nombre, int segundos) {
        this.nombre = nombre;
        this.segundos = segundos;
    }

    public String getNombre() {
        return nombre;
    }

    public int getSegundos() {
        return segundos;
    }

    @Override
    public String toString() {
        return nombre + " " + segundos + " s";
    }
}

class Cuadro {
    private Lanzamiento[] mejores;
    private int cantidad;

    public Cuadro(int lugares) {
        mejores = new Lanzamiento[lugares];
    }

    public int getCantidad() {
        return cantidad;
    }

    public Lanzamiento get(int i) {
        return mejores[i];
    }

    public int registrar(Lanzamiento l) {
        int pos = 0;
        while (pos < cantidad && mejores[pos].getSegundos() >= l.getSegundos()) {
            pos++;
        }
        if (pos == mejores.length) {
            return 0;
        }
        if (cantidad < mejores.length) {
            cantidad++;
        }
        for (int i = cantidad - 1; i > pos; i--) {
            mejores[i] = mejores[i - 1];
        }
        mejores[pos] = l;
        return pos + 1;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Cuadro cuadro = new Cuadro(Integer.parseInt(lector.readLine()));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            Lanzamiento l = new Lanzamiento(p[0], Integer.parseInt(p[1]));
            int lugar = cuadro.registrar(l);
            if (lugar == 0) {
                System.out.println(l.getNombre() + " queda fuera");
            } else {
                System.out.println(l.getNombre() + " entra en el lugar " + lugar);
            }
            linea = lector.readLine();
        }
        if (cuadro.getCantidad() == 0) {
            System.out.println("Sin lanzamientos");
        }
        for (int i = 0; i < cuadro.getCantidad(); i++) {
            System.out.println((i + 1) + ". " + cuadro.get(i));
        }
    }
}
```

<!-- explicacion -->
Como el cuadro ya está ordenado, no hace falta ordenarlo de nuevo: basta encontrar el lugar y abrir un hueco. El ciclo busca mientras el que está sea mayor **o igual**, y así el nuevo queda después de los que empatan con él. Al subir `cantidad` antes de correr, el último tiene dónde ir; si el cuadro estaba lleno, la primera copia lo tapa y sale solo. En la condición del `while`, `pos < cantidad` va primero para no preguntarle nada a una posición en `null`.

<!-- pasos -->
1. Busca su posición: avanza mientras los que ya están duren lo mismo o más que el nuevo.
2. Si esa posición queda fuera del arreglo, no entra.
3. Si queda espacio, ahora hay uno más. Si el cuadro está lleno, el último se pierde.
4. Corre un lugar hacia abajo a los que van después, partiendo por el último.
5. Pon el nuevo en su posición y entrega el lugar, contado desde 1.

<!-- ojo -->
En un empate va antes el que llegó primero.

<!-- pregunta -->
```quiz
question: El cuadro tiene tres lugares, con 55, 47 y 41. Llega uno de 47. ¿En qué lugar queda?
options:
  - En el 2
  - En el 3
  - Queda fuera
answer: 1
explain: Empata con el 47 que ya estaba, así que va justo después. El de 41 sale.
```
