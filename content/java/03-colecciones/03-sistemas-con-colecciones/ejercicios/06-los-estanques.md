---
title: Los estanques del acuario
difficulty: dificil
minutes: 30
tags:
  - arreglo de contadores
  - colección nueva
summary: Resume en un arreglo qué estanques tienen agua de sobra, traslada peces y busca una especie.
forbid:
  - listas
  - mapas
hints:
  - Estanque necesita buscar(nombre), sacar(nombre), estado() y tieneEspecie(especie). Con esos cuatro, los métodos de Acuario son cortos.
  - text: Un nombre no se repite en todo el acuario. Escribe un método privado que devuelva el estanque donde está un pez, o null, y úsalo en agregarPez y en trasladar.
    after: 2
  - text: En trasladar, busca primero los dos estanques y guárdalos en variables. Saca el pez solo cuando sepas que ambos existen, o se pierde.
    after: 3
tests:
  - in: |-
      estanque E1 100
      estanque E2 50
      estanque E3 30
      pez E1 Tito carpa 40
      pez E1 Rayo trucha 60
      pez E2 Mota carpa 70
      pez E2 Tito carpa 10
      resumen
      especie carpa
      trasladar Tito E3
      resumen
      trasladar Tito E9
      especie trucha
      especie pulpo
      trasladar Tito E1
      resumen
      fin
    out: |
      Estanque E1 listo
      Estanque E2 listo
      Estanque E3 listo
      Tito está en E1
      Rayo está en E1
      Mota está en E2
      No se pudo agregar a Tito
      Sobra: 1, justa: 1, falta: 1
      Con carpa: E1, E2
      Tito está en E3
      Sobra: 1, justa: 0, falta: 2
      No se pudo trasladar a Tito
      Con trucha: E1
      Ningún estanque tiene pulpo
      Tito está en E1
      Sobra: 1, justa: 1, falta: 1
  - in: |-
      resumen
      especie carpa
      estanque A 10
      estanque A 20
      pez B Pio guppy 5
      trasladar Pio A
      resumen
      fin
    out: |
      Sobra: 0, justa: 0, falta: 0
      Ningún estanque tiene carpa
      Estanque A listo
      El estanque A ya existe
      No se pudo agregar a Pio
      No se pudo trasladar a Pio
      Sobra: 1, justa: 0, falta: 0
  - in: |-
      estanque N 20
      estanque S 20
      pez S Uno guppy 5
      pez S Dos guppy 15
      pez N Tres betta 21
      pez N Cuatro guppy 1
      especie guppy
      resumen
      trasladar Dos S
      especie guppy
      resumen
      trasladar Cuatro S
      trasladar Tres S
      trasladar Uno N
      especie guppy
      especie betta
      resumen
      fin
    hidden: true
    out: |
      Estanque N listo
      Estanque S listo
      Uno está en S
      Dos está en S
      Tres está en N
      Cuatro está en N
      Con guppy: N, S
      Sobra: 0, justa: 1, falta: 1
      Dos está en S
      Con guppy: N, S
      Sobra: 0, justa: 1, falta: 1
      Cuatro está en S
      Tres está en S
      Uno está en N
      Con guppy: N, S
      Con betta: S
      Sobra: 1, justa: 0, falta: 1
---

Un acuario tiene estanques, y cada pez necesita cierta cantidad de litros. La clase `Pez` ya está escrita. Escribe `Estanque` y `Acuario`:

```uml
class Acuario
  - estanques: Riel
  + agregarEstanque(e: Estanque): boolean
  + agregarPez(codigo: String, p: Pez): boolean
  + trasladar(pez: String, hasta: String): boolean
  + resumen(): int[]
  + conEspecie(especie: String): Bolsa

class Estanque
  - codigo: String
  - litros: int
  - peces: Bolsa
  + getCodigo(): String
  + estado(): int

class Pez
  - nombre: String
  - especie: String
  - litros: int

Acuario "1" -- "*" Estanque
Estanque "1" -- "*" Pez
```

- `agregarEstanque` devuelve `false` si el código ya existe.
- `agregarPez` devuelve `false` si el estanque no existe, o si en todo el acuario ya hay un pez con ese nombre.
- `trasladar` mueve el pez a otro estanque. Devuelve `false`, sin cambiar nada, si el pez o el estanque no existen.
- `estado` devuelve 1 si al estanque le sobra agua para sus peces, 0 si tiene la justa y -1 si le falta.
- `resumen` devuelve un arreglo de tres números: a cuántos estanques les sobra agua, cuántos tienen la justa y a cuántos les falta. Debe usar `estado`.
- `conEspecie` devuelve una `Bolsa` nueva con los estanques que tienen al menos un pez de esa especie, o `null` si no hay ninguno.

A `Estanque` le faltan métodos en el diagrama: agrégale los que necesites. Ningún método público puede entregar la colección interna de una clase.

Dispones de dos colecciones que ya existen:

| `Riel` | Qué hace |
| --- | --- |
| `void enganchar(Object o)` | agrega el objeto al final, sin mover el actual |
| `void alInicio()` | el actual pasa a ser el primero |
| `void avanzar()` | el actual pasa a ser el siguiente |
| `boolean seAcabo()` | dice si ya se pasó del último |
| `Object actual()` | entrega el actual, o `null` si se acabó |
| `Object quitar()` | saca y entrega el actual; el siguiente pasa a ser el actual |

| `Bolsa` | Qué hace |
| --- | --- |
| `void meter(Object o)` | agrega el objeto al final |
| `Object ver(int i)` | entrega el de la posición `i`, contando desde 0 |
| `Object sacar(int i)` | saca y entrega el de la posición `i`; los que siguen se corren |
| `int cuantos()` | cuántos objetos hay |

`Main` ya está escrito y lee órdenes hasta `fin`. Con esta entrada:

```text
estanque E1 100
estanque E2 50
estanque E3 30
pez E1 Tito carpa 40
pez E1 Rayo trucha 60
pez E2 Mota carpa 70
pez E2 Tito carpa 10
resumen
especie carpa
trasladar Tito E3
resumen
trasladar Tito E9
especie trucha
especie pulpo
trasladar Tito E1
resumen
fin
```

la salida es:

```output
Estanque E1 listo
Estanque E2 listo
Estanque E3 listo
Tito está en E1
Rayo está en E1
Mota está en E2
No se pudo agregar a Tito
Sobra: 1, justa: 1, falta: 1
Con carpa: E1, E2
Tito está en E3
Sobra: 1, justa: 0, falta: 2
No se pudo trasladar a Tito
Con trucha: E1
Ningún estanque tiene pulpo
Tito está en E1
Sobra: 1, justa: 1, falta: 1
```

<!-- plantilla -->
```java
import java.io.*;

class Pez {
    private String nombre;
    private String especie;
    private int litros;

    public Pez(String nombre, String especie, int litros) {
        this.nombre = nombre;
        this.especie = especie;
        this.litros = litros;
    }

    public String getNombre() {
        return nombre;
    }

    public String getEspecie() {
        return especie;
    }

    public int getLitros() {
        return litros;
    }
}

class Estanque {

}

class Acuario {

}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Acuario acuario = new Acuario();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("estanque")) {
                if (acuario.agregarEstanque(new Estanque(p[1], Integer.parseInt(p[2])))) {
                    System.out.println("Estanque " + p[1] + " listo");
                } else {
                    System.out.println("El estanque " + p[1] + " ya existe");
                }
            } else if (p[0].equals("pez")) {
                if (acuario.agregarPez(p[1], new Pez(p[2], p[3], Integer.parseInt(p[4])))) {
                    System.out.println(p[2] + " está en " + p[1]);
                } else {
                    System.out.println("No se pudo agregar a " + p[2]);
                }
            } else if (p[0].equals("trasladar")) {
                if (acuario.trasladar(p[1], p[2])) {
                    System.out.println(p[1] + " está en " + p[2]);
                } else {
                    System.out.println("No se pudo trasladar a " + p[1]);
                }
            } else if (p[0].equals("resumen")) {
                int[] r = acuario.resumen();
                System.out.println("Sobra: " + r[0] + ", justa: " + r[1] + ", falta: " + r[2]);
            } else {
                Bolsa encontrados = acuario.conEspecie(p[1]);
                if (encontrados == null) {
                    System.out.println("Ningún estanque tiene " + p[1]);
                } else {
                    String texto = "Con " + p[1] + ": ";
                    for (int i = 0; i < encontrados.cuantos(); i++) {
                        texto += (i > 0 ? ", " : "") + ((Estanque) encontrados.ver(i)).getCodigo();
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

class Pez {
    private String nombre;
    private String especie;
    private int litros;

    public Pez(String nombre, String especie, int litros) {
        this.nombre = nombre;
        this.especie = especie;
        this.litros = litros;
    }

    public String getNombre() {
        return nombre;
    }

    public String getEspecie() {
        return especie;
    }

    public int getLitros() {
        return litros;
    }
}

class Estanque {
    private String codigo;
    private int litros;
    private Bolsa peces = new Bolsa();

    public Estanque(String codigo, int litros) {
        this.codigo = codigo;
        this.litros = litros;
    }

    public String getCodigo() {
        return codigo;
    }

    private int posicion(String nombre) {
        for (int i = 0; i < peces.cuantos(); i++) {
            if (((Pez) peces.ver(i)).getNombre().equals(nombre)) {
                return i;
            }
        }
        return -1;
    }

    public boolean tiene(String nombre) {
        return posicion(nombre) != -1;
    }

    public void agregar(Pez p) {
        peces.meter(p);
    }

    public Pez sacar(String nombre) {
        return (Pez) peces.sacar(posicion(nombre));
    }

    public int estado() {
        int necesarios = 0;
        for (int i = 0; i < peces.cuantos(); i++) {
            necesarios += ((Pez) peces.ver(i)).getLitros();
        }
        if (litros > necesarios) {
            return 1;
        }
        return litros == necesarios ? 0 : -1;
    }

    public boolean tieneEspecie(String especie) {
        for (int i = 0; i < peces.cuantos(); i++) {
            if (((Pez) peces.ver(i)).getEspecie().equals(especie)) {
                return true;
            }
        }
        return false;
    }
}

class Acuario {
    private Riel estanques = new Riel();

    private Estanque buscar(String codigo) {
        estanques.alInicio();
        while (!estanques.seAcabo()) {
            Estanque e = (Estanque) estanques.actual();
            if (e.getCodigo().equals(codigo)) {
                return e;
            }
            estanques.avanzar();
        }
        return null;
    }

    private Estanque dondeEsta(String pez) {
        estanques.alInicio();
        while (!estanques.seAcabo()) {
            Estanque e = (Estanque) estanques.actual();
            if (e.tiene(pez)) {
                return e;
            }
            estanques.avanzar();
        }
        return null;
    }

    public boolean agregarEstanque(Estanque e) {
        if (buscar(e.getCodigo()) != null) {
            return false;
        }
        estanques.enganchar(e);
        return true;
    }

    public boolean agregarPez(String codigo, Pez p) {
        Estanque e = buscar(codigo);
        if (e == null || dondeEsta(p.getNombre()) != null) {
            return false;
        }
        e.agregar(p);
        return true;
    }

    public boolean trasladar(String pez, String hasta) {
        Estanque origen = dondeEsta(pez);
        Estanque destino = buscar(hasta);
        if (origen == null || destino == null) {
            return false;
        }
        destino.agregar(origen.sacar(pez));
        return true;
    }

    public int[] resumen() {
        int[] cuenta = new int[3];
        estanques.alInicio();
        while (!estanques.seAcabo()) {
            Estanque e = (Estanque) estanques.actual();
            cuenta[1 - e.estado()]++;
            estanques.avanzar();
        }
        return cuenta;
    }

    public Bolsa conEspecie(String especie) {
        Bolsa encontrados = new Bolsa();
        estanques.alInicio();
        while (!estanques.seAcabo()) {
            Estanque e = (Estanque) estanques.actual();
            if (e.tieneEspecie(especie)) {
                encontrados.meter(e);
            }
            estanques.avanzar();
        }
        return encontrados.cuantos() == 0 ? null : encontrados;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        Acuario acuario = new Acuario();
        String linea = lector.readLine();
        while (!linea.equals("fin")) {
            String[] p = linea.split(" ");
            if (p[0].equals("estanque")) {
                if (acuario.agregarEstanque(new Estanque(p[1], Integer.parseInt(p[2])))) {
                    System.out.println("Estanque " + p[1] + " listo");
                } else {
                    System.out.println("El estanque " + p[1] + " ya existe");
                }
            } else if (p[0].equals("pez")) {
                if (acuario.agregarPez(p[1], new Pez(p[2], p[3], Integer.parseInt(p[4])))) {
                    System.out.println(p[2] + " está en " + p[1]);
                } else {
                    System.out.println("No se pudo agregar a " + p[2]);
                }
            } else if (p[0].equals("trasladar")) {
                if (acuario.trasladar(p[1], p[2])) {
                    System.out.println(p[1] + " está en " + p[2]);
                } else {
                    System.out.println("No se pudo trasladar a " + p[1]);
                }
            } else if (p[0].equals("resumen")) {
                int[] r = acuario.resumen();
                System.out.println("Sobra: " + r[0] + ", justa: " + r[1] + ", falta: " + r[2]);
            } else {
                Bolsa encontrados = acuario.conEspecie(p[1]);
                if (encontrados == null) {
                    System.out.println("Ningún estanque tiene " + p[1]);
                } else {
                    String texto = "Con " + p[1] + ": ";
                    for (int i = 0; i < encontrados.cuantos(); i++) {
                        texto += (i > 0 ? ", " : "") + ((Estanque) encontrados.ver(i)).getCodigo();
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
`trasladar` busca los dos estanques antes de tocar nada. Si sacara el pez y después descubriera que el destino no existe, el pez ya no estaría en ninguna parte. También importa que las dos búsquedas terminen antes de seguir: las dos usan el mismo `Riel`, que tiene un solo elemento actual, y una dentro del recorrido de la otra lo dejaría en cualquier lugar. La `Bolsa` de `conEspecie` guarda los mismos objetos `Estanque` del acuario, no copias, pero quien la recibe no puede cambiar qué estanques tiene el acuario.

<!-- pasos -->
1. El estanque sabe agregar un pez, sacarlo, decir si lo tiene y si tiene una especie.
2. Su estado compara los litros con lo que necesitan todos sus peces juntos.
3. En el acuario, escribe dos búsquedas: un estanque por su código, y el estanque donde está un pez.
4. Agregar y trasladar las usan, y revisan todo antes de cambiar algo.
5. El resumen les pregunta su estado a los estanques y cuenta las respuestas en un arreglo de tres.
6. Para una especie, junta en una bolsa nueva los estanques que la tienen.

<!-- ojo -->
El nombre de un pez no se puede repetir en todo el acuario, no solo en su estanque.

<!-- pregunta -->
```quiz
question: E1 tiene 100 litros y dos peces que necesitan 40 y 60. ¿Qué devuelve estado?
options:
  - "1"
  - "0"
  - "-1"
answer: 1
explain: Entre los dos necesitan 100, que es justo lo que hay.
```
