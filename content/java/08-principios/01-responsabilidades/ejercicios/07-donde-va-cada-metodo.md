---
title: Dónde va cada método
difficulty: dificil
minutes: 45
tags:
  - diseño
  - mapas
summary: Revisa un diseño y mueve cada método a la clase que tiene los datos que usa.
hints:
  - 'Con tres clases se ordena bien: Clase, con su nombre, sus atributos y sus métodos; Metodo, con su nombre y los usos de la línea, y Diseno, con un TreeMap de clases.'
  - text: 'Metodo puede responder a qué clase debería ir: cuenta los usos de cada clase con un LinkedHashMap, que conserva el orden de la línea, y parte suponiendo que se queda donde está.'
    after: 2
  - text: Para unir, busca en cada clase sin métodos quiénes usan alguno de sus atributos. Un HashSet con los nombres de esas clases te dice si es una sola.
    after: 3
tests:
  - in: |-
      Caja.cobrar: Caja.dinero Pedido.items
      Caja.precioFinal: Pedido.items Cupon.descuento Pedido.despacho
      Pedido.agregar: Pedido.items
      Caja.despachar: Cliente.direccion Cliente.comuna Cliente.telefono
      Mozo.saludar:
    out: |
      precioFinal pasa de Caja a Pedido
      despachar pasa de Caja a Cliente
      Cupon se une a Pedido

      Caja
        - dinero
        + cobrar()
      Cliente
        - direccion
        - comuna
        - telefono
        + despachar()
      Mozo
        + saludar()
      Pedido
        - items
        - despacho
        - descuento
        + precioFinal()
        + agregar()
  - in: |-
      A.uno: B.x C.y
      A.dos: A.z B.x
      B.tres: D.w
      C.cuatro: D.w
      D.cinco:
    out: |
      uno pasa de A a B
      tres pasa de B a D
      cuatro pasa de C a D
      C se une a B

      A
        - z
        + dos()
      B
        - x
        - y
        + uno()
      D
        - w
        + tres()
        + cuatro()
        + cinco()
  - in: |-
      Sala.reservar: Sala.horas Socio.nombre
      Sala.multar: Socio.deuda Socio.nombre Tarifa.monto
      Socio.pagar: Tarifa.monto Socio.deuda
      Sala.cerrar: Sala.horas Tarifa.monto
      Aviso.enviar: Socio.nombre
    hidden: true
    out: |
      multar pasa de Sala a Socio
      enviar pasa de Aviso a Socio

      Aviso
      Sala
        - horas
        + reservar()
        + cerrar()
      Socio
        - nombre
        - deuda
        + multar()
        + pagar()
        + enviar()
      Tarifa
        - monto
---

Un método debería estar cerca de los datos que usa. Escribe un programa que revise un diseño y proponga mejoras. Cada línea trae un método con los atributos que usa, sean de su clase o de otras. Podría no usar ninguno.

**1. Mover.** Cada método pasa a la clase de la que usa más atributos. Si hay empate, se queda en la suya cuando es una de las empatadas; si no, va a la que aparece primero en la línea.

**2. Unir.** Una clase que quedó sin métodos solo guarda datos. Si los únicos métodos que usan esos datos son de una sola clase, sus atributos pasan a esa clase y ella desaparece. Si los usan dos o más, se queda.

Muestra los movimientos en el orden de la entrada, y las uniones en orden alfabético. Después, una línea en blanco y las clases en orden alfabético, con sus atributos y métodos en el orden en que aparecieron. Los atributos que llegan de otra clase van al final. De una que quedó vacía se muestra solo el nombre.

Con esta entrada:

```text
Caja.cobrar: Caja.dinero Pedido.items
Caja.precioFinal: Pedido.items Cupon.descuento Pedido.despacho
Pedido.agregar: Pedido.items
Caja.despachar: Cliente.direccion Cliente.comuna Cliente.telefono
Mozo.saludar:
```

la salida es:

```output
precioFinal pasa de Caja a Pedido
despachar pasa de Caja a Cliente
Cupon se une a Pedido

Caja
  - dinero
  + cobrar()
Cliente
  - direccion
  - comuna
  - telefono
  + despachar()
Mozo
  + saludar()
Pedido
  - items
  - despacho
  - descuento
  + precioFinal()
  + agregar()
```

`cobrar` usa un atributo de `Caja` y uno de `Pedido`, así que se queda. `Cupon` no tiene métodos, y solo lo usa `precioFinal`, que ahora es de `Pedido`.

El orden de los métodos es el de la entrada, aunque vengan de otra clase. Todos los atributos tienen nombres distintos, y los métodos también.

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Metodo {
    private String nombre;
    private String clase;
    private ArrayList<String> usos = new ArrayList<>();

    public Metodo(String nombre, String clase) {
        this.nombre = nombre;
        this.clase = clase;
    }

    public void usar(String claseDelAtributo) {
        usos.add(claseDelAtributo);
    }

    public boolean usaDatosDe(String otra) {
        return usos.contains(otra);
    }

    /** La clase de la que usa más atributos. */
    public String deberiaIr() {
        LinkedHashMap<String, Integer> cuenta = new LinkedHashMap<>();
        cuenta.put(clase, 0);
        for (String u : usos) {
            cuenta.put(u, cuenta.getOrDefault(u, 0) + 1);
        }
        String mejor = clase;
        for (String c : cuenta.keySet()) {
            if (cuenta.get(c) > cuenta.get(mejor)) {
                mejor = c;
            }
        }
        return mejor;
    }

    public void mover(String destino) {
        clase = destino;
    }

    public String getClase() {
        return clase;
    }

    public String getNombre() {
        return nombre;
    }
}

class Diseno {
    private TreeMap<String, ArrayList<String>> atributos = new TreeMap<>();
    private ArrayList<Metodo> metodos = new ArrayList<>();

    public void leer(String linea) {
        String[] partes = linea.split(":");
        String[] duenio = partes[0].split("\\.");
        Metodo m = new Metodo(duenio[1], duenio[0]);
        clase(duenio[0]);
        metodos.add(m);
        if (partes.length == 2) {
            for (String uso : partes[1].trim().split(" ")) {
                String[] a = uso.split("\\.");
                m.usar(a[0]);
                if (!clase(a[0]).contains(a[1])) {
                    clase(a[0]).add(a[1]);
                }
            }
        }
    }

    private ArrayList<String> clase(String nombre) {
        if (!atributos.containsKey(nombre)) {
            atributos.put(nombre, new ArrayList<>());
        }
        return atributos.get(nombre);
    }

    public void mover() {
        for (Metodo m : metodos) {
            String destino = m.deberiaIr();
            if (!destino.equals(m.getClase())) {
                System.out.println(m.getNombre() + " pasa de " + m.getClase() + " a " + destino);
                m.mover(destino);
            }
        }
    }

    public void unir() {
        for (String nombre : new ArrayList<>(atributos.keySet())) {
            HashSet<String> usuarios = new HashSet<>();
            for (Metodo m : metodos) {
                if (m.usaDatosDe(nombre)) {
                    usuarios.add(m.getClase());
                }
            }
            if (metodosDe(nombre).isEmpty() && usuarios.size() == 1) {
                String destino = usuarios.iterator().next();
                System.out.println(nombre + " se une a " + destino);
                atributos.get(destino).addAll(atributos.remove(nombre));
            }
        }
    }

    private ArrayList<String> metodosDe(String clase) {
        ArrayList<String> nombres = new ArrayList<>();
        for (Metodo m : metodos) {
            if (m.getClase().equals(clase)) {
                nombres.add(m.getNombre());
            }
        }
        return nombres;
    }

    public void mostrar() {
        for (String nombre : atributos.keySet()) {
            System.out.println(nombre);
            for (String a : atributos.get(nombre)) {
                System.out.println("  - " + a);
            }
            for (String m : metodosDe(nombre)) {
                System.out.println("  + " + m + "()");
            }
        }
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Diseno diseno = new Diseno();
        String linea = lector.readLine();
        while (linea != null) {
            diseno.leer(linea);
            linea = lector.readLine();
        }
        diseno.mover();
        diseno.unir();
        System.out.println();
        diseno.mostrar();
    }
}
```

<!-- explicacion -->
La solución aplica la misma regla que revisa: `deberiaIr` está en `Metodo`, porque ahí están los usos. Partir la cuenta con la clase propia en 0 y reemplazar solo cuando otra tiene *más* resuelve los dos empates, porque un `LinkedHashMap` recorre las claves en orden de llegada. A este problema se le conoce como «envidia de atributos», y los editores como NetBeans traen una opción para mover un método de clase.

<!-- pasos -->
1. Guarda cada método con su clase y con la clase de cada atributo que usa. Los atributos van en su propia clase, sin repetir.
2. Para mover un método, cuenta cuántos atributos usa de cada clase.
3. Parte con la suya como la mejor, y cámbiala solo por una que tenga más. Así los empates se resuelven solos.
4. Cuando todos estén en su lugar, busca las clases que quedaron sin métodos.
5. De cada una, junta las clases de los métodos que usan sus datos. Si es una sola, pásale los atributos y quítala.
6. Muestra en orden alfabético las clases que quedan.

<!-- ojo -->
Las uniones se deciden con los métodos ya instalados en su clase nueva.

<!-- pregunta -->
```quiz
question: "Llega «A.uno: B.x C.y». ¿En qué clase queda el método uno?"
options:
  - En A
  - En B
  - En C
answer: 1
explain: B y C empatan con un atributo, y A no tiene ninguno. Entre ellas gana la que aparece primero.
```
