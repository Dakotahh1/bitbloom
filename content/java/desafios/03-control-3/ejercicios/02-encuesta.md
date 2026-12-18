---
title: Encuesta con cambio de voto
difficulty: media
minutes: 15
tags:
  - LinkedHashMap
  - listas como valores
summary: Lleva una encuesta en la que cada persona tiene un solo voto y lo puede cambiar.
tests:
  - in: |-
      pizza sushi completos
      Ana pizza
      Luis sushi
      Pip completos
      Ana sushi
      Bea tacos
      Luis sushi
      Bea pizza
      fin
    out: |
      Ana votó por pizza
      Luis votó por sushi
      Pip votó por completos
      Ana cambió de pizza a sushi
      No existe la opción tacos
      Luis ya votó por sushi
      Bea votó por pizza
      pizza: 1 [Bea]
      sushi: 2 [Luis, Ana]
      completos: 1 [Pip]
      Gana: sushi
  - in: |-
      si no
      fin
    out: |
      si: 0 []
      no: 0 []
      Sin votos
  - in: |-
      rojo verde azul
      x azul
      y azul
      x verde
      y verde
      z rojo
      x rojo
      fin
    hidden: true
    out: |
      x votó por azul
      y votó por azul
      x cambió de azul a verde
      y cambió de azul a verde
      z votó por rojo
      x cambió de verde a rojo
      rojo: 2 [z, x]
      verde: 1 [y]
      azul: 0 []
      Gana: rojo
  - in: |-
      uno dos
      p dos
      q uno
      q uno
      r tres
      fin
    hidden: true
    out: |
      p votó por dos
      q votó por uno
      q ya votó por uno
      No existe la opción tres
      uno: 1 [q]
      dos: 1 [p]
      Gana: uno
---

En la primera línea llegan las opciones de una encuesta, separadas por un espacio. Después llegan votos hasta `fin`, cada uno con el nombre de la persona y la opción. Cada persona tiene un solo voto: si vuelve a votar por otra opción, su voto se cambia.

Escribe una clase `Encuesta` que guarde, para cada opción y en el orden en que llegaron las opciones, la lista de las personas que votan por ella. Por cada voto, muestra:

- `nombre votó por opción`, si es su primer voto;
- `nombre cambió de anterior a opción`, si cambió su voto;
- `nombre ya votó por opción`, si repite el mismo voto, que no cambia nada;
- `No existe la opción opción`, si la opción no está en la encuesta.

Al final, muestra cada opción con su cantidad de votos y quiénes votan por ella, en el orden en que votaron, y la opción ganadora; si hay empate, la que aparece primero en la encuesta. Si nadie votó, muestra `Sin votos`.

Con esta entrada:

```text
pizza sushi completos
Ana pizza
Luis sushi
Pip completos
Ana sushi
Bea tacos
Luis sushi
Bea pizza
fin
```

la salida es:

```output
Ana votó por pizza
Luis votó por sushi
Pip votó por completos
Ana cambió de pizza a sushi
No existe la opción tacos
Luis ya votó por sushi
Bea votó por pizza
pizza: 1 [Bea]
sushi: 2 [Luis, Ana]
completos: 1 [Pip]
Gana: sushi
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Scanner;

class Encuesta {
    private LinkedHashMap<String, ArrayList<String>> votos = new LinkedHashMap<>();
    private HashMap<String, String> votoDe = new HashMap<>();

    public Encuesta(String[] opciones) {
        for (String o : opciones) {
            votos.put(o, new ArrayList<>());
        }
    }

    public boolean existe(String opcion) {
        return votos.containsKey(opcion);
    }

    // Registra el voto y devuelve la opción anterior de la persona, o null si es su primer voto.
    public String votar(String persona, String opcion) {
        String anterior = votoDe.get(persona);
        if (opcion.equals(anterior)) {
            return anterior;
        }
        if (anterior != null) {
            votos.get(anterior).remove(persona);
        }
        votos.get(opcion).add(persona);
        votoDe.put(persona, opcion);
        return anterior;
    }

    public boolean sinVotos() {
        return votoDe.isEmpty();
    }

    public String ganadora() {
        String mejor = null;
        for (String o : votos.keySet()) {
            if (mejor == null || votos.get(o).size() > votos.get(mejor).size()) {
                mejor = o;
            }
        }
        return mejor;
    }

    public void mostrar() {
        for (String o : votos.keySet()) {
            System.out.println(o + ": " + votos.get(o).size() + " " + votos.get(o));
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Encuesta encuesta = new Encuesta(sc.nextLine().trim().split(" "));
        String persona = sc.next();
        while (!persona.equals("fin")) {
            String opcion = sc.next();
            if (!encuesta.existe(opcion)) {
                System.out.println("No existe la opción " + opcion);
            } else {
                String anterior = encuesta.votar(persona, opcion);
                if (anterior == null) {
                    System.out.println(persona + " votó por " + opcion);
                } else if (anterior.equals(opcion)) {
                    System.out.println(persona + " ya votó por " + opcion);
                } else {
                    System.out.println(persona + " cambió de " + anterior + " a " + opcion);
                }
            }
            persona = sc.next();
        }
        encuesta.mostrar();
        if (encuesta.sinVotos()) {
            System.out.println("Sin votos");
        } else {
            System.out.println("Gana: " + encuesta.ganadora());
        }
    }
}
```

<!-- explicacion -->
El `LinkedHashMap` recuerda el orden en que se agregaron las opciones, que es el que pide la salida. El segundo mapa dice por qué opción vota cada persona, y así un cambio de voto sabe de qué lista sacarla sin recorrerlas todas. Repetir el mismo voto se revisa antes que nada: si no, la persona saldría de su lista y volvería a entrar al final, y cambiaría el orden.
