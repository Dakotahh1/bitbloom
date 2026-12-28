---
title: Quién responde
difficulty: dificil
minutes: 40
tags:
  - sobrescritura
  - casting
summary: Imita lo que hacen el compilador y Java cuando se llama a un método.
hints:
  - 'Conviene una clase Clase, con su nombre, su superclase y sus métodos. Con dos métodos basta: es(otra), que sube por la jerarquía, y quienTiene(metodo), que devuelve la primera clase hacia arriba que lo escribe, o null.'
  - text: 'Una variable son dos clases: la de la variable y la del objeto. Para compilar se usa la primera, y para saber quién responde, la segunda.'
    after: 2
  - text: 'Con casting hay tres preguntas en orden: si podría ser cierto, si el objeto lo es de verdad, y si la clase del casting tiene el método.'
    after: 3
tests:
  - in: |-
      Empleado nombre sueldo
      Gerente:Empleado sueldo bono
      Practicante:Empleado tutor
      ---
      crear e Empleado Gerente
      llamar e sueldo
      llamar e nombre
      llamar e bono
      llamar e bono Gerente
      llamar e tutor Practicante
      crear g Gerente Empleado
    out: |
      Responde Gerente
      Responde Empleado
      No compila: Empleado no tiene bono
      Responde Gerente
      ClassCastException: un Gerente no es un Practicante
      No compila: un Empleado no es un Gerente
  - in: |-
      A f
      B:A f
      C:B g
      D:A f
      ---
      crear x B C
      llamar x f
      llamar x f A
      llamar x g D
      llamar x g C
      llamar x h C
    out: |
      Responde B
      Responde B
      No compila: un B nunca es un D
      Responde C
      No compila: C no tiene h
  - in: |-
      Figura area dibujar
      Poligono:Figura area lados
      Cuadrado:Poligono dibujar
      Circulo:Figura area radio
      ---
      crear a Figura Cuadrado
      crear b Poligono Cuadrado
      crear c Figura Circulo
      crear d Circulo Cuadrado
      crear e Figura Figura
      llamar a area
      llamar a dibujar
      llamar a lados
      llamar a lados Poligono
      llamar a lados Cuadrado
      llamar b radio Circulo
      llamar c radio Circulo
      llamar c lados Cuadrado
      llamar c dibujar Circulo
      llamar e area Poligono
      llamar b area Figura
      llamar b lados Figura
    hidden: true
    out: |
      No compila: un Cuadrado no es un Circulo
      Responde Poligono
      Responde Cuadrado
      No compila: Figura no tiene lados
      Responde Poligono
      Responde Poligono
      No compila: un Poligono nunca es un Circulo
      Responde Circulo
      ClassCastException: un Circulo no es un Cuadrado
      Responde Figura
      ClassCastException: un Figura no es un Poligono
      Responde Poligono
      No compila: Figura no tiene lados
---

Escribe un programa que imite lo que pasa cuando se llama a un método, primero en el compilador y después al ejecutar.

La primera parte describe las clases, una por línea: `Gerente:Empleado sueldo bono` es una clase `Gerente` que extiende a `Empleado` y que escribe los métodos `sueldo` y `bono`. Las superclases vienen siempre antes. Tras una línea con `---` vienen las órdenes:

| Orden | Equivale a |
| --- | --- |
| `crear e Empleado Gerente` | `Empleado e = new Gerente();` |
| `llamar e sueldo` | `e.sueldo();` |
| `llamar e bono Gerente` | `((Gerente) e).bono();` |

Con esta entrada:

```text
Empleado nombre sueldo
Gerente:Empleado sueldo bono
Practicante:Empleado tutor
---
crear e Empleado Gerente
llamar e sueldo
llamar e nombre
llamar e bono
llamar e bono Gerente
llamar e tutor Practicante
crear g Gerente Empleado
```

la salida es:

```output
Responde Gerente
Responde Empleado
No compila: Empleado no tiene bono
Responde Gerente
ClassCastException: un Gerente no es un Practicante
No compila: un Empleado no es un Gerente
```

- `crear` solo muestra algo si no compila. Una variable que no compiló no se vuelve a usar.
- En `llamar`, muestra qué clase responde: la que escribió la versión del método que se ejecuta.
- Un casting no compila si las dos clases no tienen relación, porque ninguna está sobre la otra: `No compila: un B nunca es un D`.
- Si el casting compila pero el objeto no es de esa clase, muestra el `ClassCastException`. Si además el método no existe, gana el error de compilación, porque el programa nunca llega a ejecutarse.

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Clase {
    private String nombre;
    private Clase superclase;
    private ArrayList<String> metodos = new ArrayList<>();

    public Clase(String nombre, Clase superclase) {
        this.nombre = nombre;
        this.superclase = superclase;
    }

    public void agregar(String metodo) {
        metodos.add(metodo);
    }

    /** Si todo objeto de esta clase es también de la otra. */
    public boolean es(Clase otra) {
        return this == otra || superclase != null && superclase.es(otra);
    }

    /** La primera clase que escribe ese método, desde esta hacia arriba, o null. */
    public Clase quienTiene(String metodo) {
        if (metodos.contains(metodo)) {
            return this;
        }
        return superclase == null ? null : superclase.quienTiene(metodo);
    }

    @Override
    public String toString() {
        return nombre;
    }
}

class Variable {
    private Clase tipo;
    private Clase objeto;

    public Variable(Clase tipo, Clase objeto) {
        this.tipo = tipo;
        this.objeto = objeto;
    }

    public String llamar(String metodo) {
        return llamar(metodo, tipo);
    }

    public String llamar(String metodo, Clase como) {
        if (!tipo.es(como) && !como.es(tipo)) {
            return "No compila: un " + tipo + " nunca es un " + como;
        }
        if (como.quienTiene(metodo) == null) {
            return "No compila: " + como + " no tiene " + metodo;
        }
        if (!objeto.es(como)) {
            return "ClassCastException: un " + objeto + " no es un " + como;
        }
        return "Responde " + objeto.quienTiene(metodo);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        HashMap<String, Clase> clases = new HashMap<>();
        HashMap<String, Variable> variables = new HashMap<>();
        String linea = lector.readLine();
        while (!linea.equals("---")) {
            String[] p = linea.split(" ");
            String[] nombres = p[0].split(":");
            Clase nueva = new Clase(nombres[0], nombres.length == 1 ? null : clases.get(nombres[1]));
            for (int i = 1; i < p.length; i++) {
                nueva.agregar(p[i]);
            }
            clases.put(nombres[0], nueva);
            linea = lector.readLine();
        }
        linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("crear")) {
                Clase tipo = clases.get(p[2]);
                Clase objeto = clases.get(p[3]);
                if (objeto.es(tipo)) {
                    variables.put(p[1], new Variable(tipo, objeto));
                } else {
                    System.out.println("No compila: un " + objeto + " no es un " + tipo);
                }
            } else if (p.length == 3) {
                System.out.println(variables.get(p[1]).llamar(p[2]));
            } else {
                System.out.println(variables.get(p[1]).llamar(p[2], clases.get(p[3])));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
El orden de las preguntas en `llamar` es el de la vida real: primero todo lo que revisa el compilador, que solo conoce `tipo` y `como`, y después lo que pasa al ejecutar, que depende de `objeto`. La última línea no usa `como`: el casting decide si se puede llamar, pero quien responde es siempre la clase del objeto. Por eso `((A) x).f()` ejecuta la versión de `B`.

<!-- pasos -->
1. Una clase guarda su nombre, su superclase y los métodos que escribe.
2. Responde dos preguntas subiendo por sus superclases: si es otra clase, y quién escribió un método.
3. Una variable guarda dos clases: la de su tipo y la de su objeto.
4. Al llamar, primero revisa lo que haría el compilador: si el casting es posible y si ese tipo tiene el método.
5. Después mira el objeto: si es de esa clase, busca quién responde partiendo desde la clase del objeto.

<!-- ojo -->
Con casting, el compilador busca el método en esa clase. Quién responde lo sigue decidiendo el objeto.
