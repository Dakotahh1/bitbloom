---
title: Batalla por turnos
difficulty: dificil
minutes: 20
tags:
  - polimorfismo
  - simulación
summary: Un guerrero y un mago pelean, cada uno con sus propias reglas.
hints:
  - Personaje tiene nombre, vida y ataque, y métodos atacar(Personaje otro) y recibir(int danio). Las subclases sobrescriben uno de los dos.
  - text: Un guerrero recibe el daño menos su armadura, sin bajar de 1. Un mago lleva la cuenta de sus ataques y cada tercero hace el doble.
    after: 2
  - text: La vida no baja de 0. La pelea sigue mientras los dos tengan vida, y el primero en atacar es el primero que se leyó.
    after: 3
tests:
  - in: |-
      guerrero Brienne 30 6 2
      mago Merlin 22 5
    out: |
      Brienne golpea a Merlin: 6 (16)
      Merlin golpea a Brienne: 3 (27)
      Brienne golpea a Merlin: 6 (10)
      Merlin golpea a Brienne: 3 (24)
      Brienne golpea a Merlin: 6 (4)
      Merlin golpea a Brienne: 8 (16)
      Brienne golpea a Merlin: 6 (0)
      Gana Brienne
  - in: |-
      mago Uno 10 10
      mago Dos 10 10
    out: |
      Uno golpea a Dos: 10 (0)
      Gana Uno
  - in: |-
      guerrero A 50 3 5
      guerrero B 8 7 0
    hidden: true
    out: |
      A golpea a B: 3 (5)
      B golpea a A: 2 (48)
      A golpea a B: 3 (2)
      B golpea a A: 2 (46)
      A golpea a B: 3 (0)
      Gana A
---

Dos personajes pelean por turnos. Cada uno tiene nombre, vida y ataque, y hay dos clases:

- Un `Guerrero` tiene armadura: cada golpe que recibe se reduce en su armadura, pero siempre quita al menos 1.
- Un `Mago` ataca normal, pero cada tercer ataque suyo hace el doble de daño.

Los dos heredan de una clase `Personaje`:

```text
              +----------------------------+
              | Personaje                  |
              +----------------------------+
              | - nombre: String           |
              | - vida: int                |
              | # ataque: int              |
              +----------------------------+
              | + getNombre(): String      |
              | + getVida(): int           |
              | + vive(): boolean          |
              | + recibir(danio: int): int |
              | + fuerzaDelGolpe(): int    |
              | + atacar(otro: Personaje)  |
              +----------------------------+
                             ^
                             |
              +--------------+---------------+
              |                              |
+----------------------------+  +-------------------------+
| Guerrero                   |  | Mago                    |
+----------------------------+  +-------------------------+
| - armadura: int            |  | - ataques: int          |
+----------------------------+  +-------------------------+
| + recibir(danio: int): int |  | + fuerzaDelGolpe(): int |
+----------------------------+  +-------------------------+
```

Lee dos personajes, cada uno como `guerrero nombre vida ataque armadura` o `mago nombre vida ataque`. Ataca primero el que se leyó primero, y se turnan hasta que uno llegue a 0 de vida; la vida no baja de 0. Por cada ataque, muestra `atacante golpea a defensor: daño (vida que le queda)`, y al final `Gana` y el nombre del que quedó con vida.

Con esta entrada:

```text
guerrero Brienne 30 6 2
mago Merlin 22 5
```

la salida es:

```output
Brienne golpea a Merlin: 6 (16)
Merlin golpea a Brienne: 3 (27)
Brienne golpea a Merlin: 6 (10)
Merlin golpea a Brienne: 3 (24)
Brienne golpea a Merlin: 6 (4)
Merlin golpea a Brienne: 8 (16)
Brienne golpea a Merlin: 6 (0)
Gana Brienne
```

<!-- solucion -->
```java
import java.util.Scanner;

class Personaje {
    private String nombre;
    private int vida;
    protected int ataque;

    public Personaje(String nombre, int vida, int ataque) {
        this.nombre = nombre;
        this.vida = vida;
        this.ataque = ataque;
    }

    public String getNombre() {
        return nombre;
    }

    public int getVida() {
        return vida;
    }

    public boolean vive() {
        return vida > 0;
    }

    // Devuelve el daño que de verdad recibió.
    public int recibir(int danio) {
        vida = Math.max(0, vida - danio);
        return danio;
    }

    public int fuerzaDelGolpe() {
        return ataque;
    }

    public void atacar(Personaje otro) {
        int danio = otro.recibir(fuerzaDelGolpe());
        System.out.println(nombre + " golpea a " + otro.getNombre() + ": " + danio + " (" + otro.getVida() + ")");
    }
}

class Guerrero extends Personaje {
    private int armadura;

    public Guerrero(String nombre, int vida, int ataque, int armadura) {
        super(nombre, vida, ataque);
        this.armadura = armadura;
    }

    @Override
    public int recibir(int danio) {
        return super.recibir(Math.max(1, danio - armadura));
    }
}

class Mago extends Personaje {
    private int ataques;

    public Mago(String nombre, int vida, int ataque) {
        super(nombre, vida, ataque);
    }

    @Override
    public int fuerzaDelGolpe() {
        ataques++;
        return ataques % 3 == 0 ? ataque * 2 : ataque;
    }
}

public class Main {
    static Personaje leer(Scanner sc) {
        String tipo = sc.next();
        if (tipo.equals("guerrero")) {
            return new Guerrero(sc.next(), sc.nextInt(), sc.nextInt(), sc.nextInt());
        }
        return new Mago(sc.next(), sc.nextInt(), sc.nextInt());
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Personaje atacante = leer(sc);
        Personaje defensor = leer(sc);
        while (atacante.vive() && defensor.vive()) {
            atacante.atacar(defensor);
            Personaje aux = atacante;
            atacante = defensor;
            defensor = aux;
        }
        Personaje ganador = atacante.vive() ? atacante : defensor;
        System.out.println("Gana " + ganador.getNombre());
    }
}
```

<!-- explicacion -->
Cada regla vive en la clase que la tiene: el guerrero cambia cómo **recibe** y el mago cambia cómo **golpea**. `atacar` está escrito una vez y combina las dos sin saber quién es quién. Intercambiar las variables `atacante` y `defensor` en cada vuelta deja el ciclo en tres líneas. Al terminar el ciclo, el que tiene vida es el ganador.
