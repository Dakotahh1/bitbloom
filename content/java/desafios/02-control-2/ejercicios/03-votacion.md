---
title: Votación
difficulty: media
minutes: 18
tags:
  - composición
  - arreglos de objetos
summary: Cuenta votos por candidato, los nulos y el ganador.
tests:
  - in: |-
      3
      Ana Beto Carla
      Ana Carla Ana Diego Beto Ana fin
    out: |
      Ana: 3 votos
      Beto: 1 voto
      Carla: 1 voto
      Nulos: 1
      Ganador: Ana
  - in: |-
      2
      Si No
      Si No fin
    out: |
      Si: 1 voto
      No: 1 voto
      Nulos: 0
      Empate
  - in: |-
      2
      Uno Dos
      fin
    out: |
      Uno: 0 votos
      Dos: 0 votos
      Nulos: 0
      Sin votos
  - in: |-
      4
      Rojo Azul Verde Gris
      Verde Gris Verde azul Gris Verde fin
    hidden: true
    out: |
      Rojo: 0 votos
      Azul: 0 votos
      Verde: 3 votos
      Gris: 2 votos
      Nulos: 1
      Ganador: Verde
---

Escribe una clase `Candidato`, con nombre y votos, y una clase `Eleccion` que guarde los candidatos en un arreglo, reciba votos por nombre y sepa quién ganó.

Lee la cantidad de candidatos, sus nombres de una palabra y después los votos hasta `fin`. Un voto con un nombre que no es de un candidato es nulo, y las mayúsculas cuentan: `azul` no es `Azul`. Muestra los votos de cada candidato, en el orden en que llegaron, los nulos y el ganador. Si el máximo de votos lo comparten dos o más candidatos, muestra `Empate`, y si nadie tiene votos, `Sin votos`. Escribe `1 voto` en singular.

Con esta entrada:

```text
3
Ana Beto Carla
Ana Carla Ana Diego Beto Ana fin
```

la salida es:

```output
Ana: 3 votos
Beto: 1 voto
Carla: 1 voto
Nulos: 1
Ganador: Ana
```

<!-- plantilla -->
```java
import java.util.Scanner;

class Candidato {

}

class Eleccion {

}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

    }
}
```

<!-- solucion -->
```java
import java.util.Scanner;

class Candidato {
    private String nombre;
    private int votos;

    public Candidato(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public int getVotos() {
        return votos;
    }

    public void sumarVoto() {
        votos++;
    }

    @Override
    public String toString() {
        return nombre + ": " + votos + (votos == 1 ? " voto" : " votos");
    }
}

class Eleccion {
    private Candidato[] candidatos;
    private int cantidad;
    private int nulos;

    public Eleccion(int maximo) {
        candidatos = new Candidato[maximo];
    }

    public void agregar(String nombre) {
        candidatos[cantidad] = new Candidato(nombre);
        cantidad++;
    }

    public void votar(String nombre) {
        for (int i = 0; i < cantidad; i++) {
            if (candidatos[i].getNombre().equals(nombre)) {
                candidatos[i].sumarVoto();
                return;
            }
        }
        nulos++;
    }

    public String ganador() {
        Candidato mejor = candidatos[0];
        boolean empate = false;
        for (int i = 1; i < cantidad; i++) {
            if (candidatos[i].getVotos() > mejor.getVotos()) {
                mejor = candidatos[i];
                empate = false;
            } else if (candidatos[i].getVotos() == mejor.getVotos()) {
                empate = true;
            }
        }
        if (mejor.getVotos() == 0) {
            return "Sin votos";
        }
        return empate ? "Empate" : "Ganador: " + mejor.getNombre();
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < cantidad; i++) {
            sb.append(candidatos[i]).append('\n');
        }
        sb.append("Nulos: ").append(nulos).append('\n');
        sb.append(ganador());
        return sb.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Eleccion e = new Eleccion(n);
        for (int i = 0; i < n; i++) {
            e.agregar(sc.next());
        }
        String voto = sc.next();
        while (!voto.equals("fin")) {
            e.votar(voto);
            voto = sc.next();
        }
        System.out.println(e);
    }
}
```

<!-- explicacion -->
El empate se descubre en la misma pasada que busca al mejor. Cuando aparece uno con más votos, el empate anterior deja de importar y se borra; cuando aparece uno con los mismos votos que el mejor, se marca. Si nadie tiene votos, todos empatan en 0, y por eso esa revisión va primero.
