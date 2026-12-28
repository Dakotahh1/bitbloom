---
title: Excursiones
difficulty: dificil
minutes: 40
tags:
  - composición
  - agregación
summary: Administra excursiones que son dueñas de sus etapas, pero no de su gente.
hints:
  - Excursion crea sus etapas con los datos que recibe, y en cambio recibe a las personas ya creadas. Esa diferencia es la del diagrama.
  - text: 'Quien se encarga de las dos puntas entre Excursion y Persona es Excursion: en inscribir agrega en su lista y le avisa a la persona, y en cancelar lo deshace.'
    after: 2
  - text: 'Para los compañeros hay que ir y volver: de la persona a sus excursiones y de cada una a sus inscritos, sin contar a la misma persona ni repetir.'
    after: 3
tests:
  - in: |-
      excursion Volcan 2
      inscribir Volcan Ana
      etapa Volcan Refugio 6
      inscribir Volcan Ana
      inscribir Volcan Luis
      inscribir Volcan Sol
      etapa Volcan Cumbre 8
      excursion Lago 5
      etapa Lago Muelle 3
      inscribir Lago Sol
      inscribir Lago Ana
      ver Volcan
      persona Ana
      companeros Ana
      cancelar Volcan
      ver Volcan
      persona Ana
      persona Luis
      companeros Ana
    out: |
      Ana no quedó en Volcan
      Ana va a Volcan
      Luis va a Volcan
      Sol no quedó en Volcan
      Sol va a Lago
      Ana va a Lago
      Volcan: Refugio 6 km, Cumbre 8 km (Ana, Luis)
      Ana: Volcan 14 km, Lago 3 km
      Ana va con Luis, Sol
      Se canceló Volcan
      No existe Volcan
      Ana: Lago 3 km
      Luis: sin excursiones
      Ana va con Sol
  - in: |-
      excursion Playa 3
      etapa Playa Faro 2
      ver Playa
      inscribir Playa Leo
      inscribir Playa Leo
      companeros Leo
      persona Eva
    out: |
      Playa: Faro 2 km (nadie)
      Leo va a Playa
      Leo no quedó en Playa
      Leo va sin compañía
      Eva: sin excursiones
  - in: |-
      excursion A 4
      excursion B 4
      etapa A a1 1
      etapa B b1 2
      inscribir A P
      inscribir A Q
      inscribir A R
      inscribir B Q
      inscribir B P
      inscribir B S
      companeros P
      companeros S
      etapa A a2 10
      persona R
      persona P
      cancelar A
      companeros P
      companeros R
      persona R
      excursion A 1
      etapa A a3 7
      inscribir A R
      inscribir A P
      ver A
      ver B
      persona R
    hidden: true
    out: |
      P va a A
      Q va a A
      R va a A
      Q va a B
      P va a B
      S va a B
      P va con Q, R, S
      S va con Q, P
      R: A 11 km
      P: A 11 km, B 2 km
      Se canceló A
      P va con Q, S
      R va sin compañía
      R: sin excursiones
      R va a A
      P no quedó en A
      A: a3 7 km (R)
      B: b1 2 km (Q, P, S)
      R: A 7 km
---

Un club organiza excursiones por etapas. Cada etapa se inventó para su excursión, y las personas del club van a las que quieran:

```uml
class Etapa
  - lugar: String
  - km: int
  + Etapa(lugar: String, km: int)
  + getKm(): int
  + toString(): String

class Excursion
  - nombre: String
  - cupo: int
  + Excursion(nombre: String, cupo: int)
  + agregarEtapa(lugar: String, km: int)
  + inscribir(p: Persona): boolean
  + cancelar()
  + kilometros(): int
  + toString(): String

class Persona
  - nombre: String
  + Persona(nombre: String)
  + companeros(): ArrayList<Persona>
  + toString(): String

Excursion *-- "0..* etapas" Etapa
Excursion "0..*" o-- "0..* inscritos" Persona
```

- `inscribir` devuelve `false` y no cambia nada si la excursión todavía no tiene etapas, si ya se llenó el cupo o si la persona ya estaba inscrita.
- `cancelar` deja la excursión sin etapas ni inscritos. Las personas siguen en el club, sin esa excursión y con las demás.
- `companeros` devuelve, sin repetir, a las otras personas que van a alguna de sus excursiones. Van en orden: primero las de su primera excursión, luego las de la segunda, y así.
- `Excursion.toString` devuelve `Volcan: Refugio 6 km, Cumbre 8 km (Ana, Luis)`, con `(nadie)` si no hay inscritos.
- `Persona.toString` devuelve `Ana: Volcan 14 km, Lago 3 km` en el orden en que se inscribió, con los kilómetros que tiene cada una en ese momento, o `Ana: sin excursiones`.

El diagrama muestra lo que usa `Main`. Agrega los atributos y los métodos que necesites para que las dos clases se conozcan. Con esta entrada:

```text
excursion Volcan 2
inscribir Volcan Ana
etapa Volcan Refugio 6
inscribir Volcan Ana
inscribir Volcan Luis
inscribir Volcan Sol
etapa Volcan Cumbre 8
excursion Lago 5
etapa Lago Muelle 3
inscribir Lago Sol
inscribir Lago Ana
ver Volcan
persona Ana
companeros Ana
cancelar Volcan
ver Volcan
persona Ana
persona Luis
companeros Ana
```

la salida es:

```output
Ana no quedó en Volcan
Ana va a Volcan
Luis va a Volcan
Sol no quedó en Volcan
Sol va a Lago
Ana va a Lago
Volcan: Refugio 6 km, Cumbre 8 km (Ana, Luis)
Ana: Volcan 14 km, Lago 3 km
Ana va con Luis, Sol
Se canceló Volcan
No existe Volcan
Ana: Lago 3 km
Luis: sin excursiones
Ana va con Sol
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.*;

class Etapa {

}

class Excursion {

}

class Persona {

}

public class Main {
    static HashMap<String, Persona> personas = new HashMap<>();
    static HashMap<Persona, String> nombres = new HashMap<>();

    static Persona persona(String nombre) {
        if (!personas.containsKey(nombre)) {
            Persona p = new Persona(nombre);
            personas.put(nombre, p);
            nombres.put(p, nombre);
        }
        return personas.get(nombre);
    }

    static String companeros(Persona persona) {
        String texto = "";
        for (Persona p : persona.companeros()) {
            texto += (texto.isEmpty() ? " va con " : ", ") + nombres.get(p);
        }
        return nombres.get(persona) + (texto.isEmpty() ? " va sin compañía" : texto);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        HashMap<String, Excursion> excursiones = new HashMap<>();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("excursion")) {
                excursiones.put(p[1], new Excursion(p[1], Integer.parseInt(p[2])));
            } else if (p[0].equals("etapa")) {
                excursiones.get(p[1]).agregarEtapa(p[2], Integer.parseInt(p[3]));
            } else if (p[0].equals("inscribir")) {
                boolean quedo = excursiones.get(p[1]).inscribir(persona(p[2]));
                System.out.println(p[2] + (quedo ? " va a " : " no quedó en ") + p[1]);
            } else if (p[0].equals("cancelar")) {
                excursiones.remove(p[1]).cancelar();
                System.out.println("Se canceló " + p[1]);
            } else if (p[0].equals("ver")) {
                Excursion e = excursiones.get(p[1]);
                System.out.println(e == null ? "No existe " + p[1] : e);
            } else if (p[0].equals("persona")) {
                System.out.println(persona(p[1]));
            } else {
                System.out.println(companeros(persona(p[1])));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- solucion -->
```java
import java.io.*;
import java.util.*;

class Etapa {
    private String lugar;
    private int km;

    public Etapa(String lugar, int km) {
        this.lugar = lugar;
        this.km = km;
    }

    public int getKm() {
        return km;
    }

    @Override
    public String toString() {
        return lugar + " " + km + " km";
    }
}

class Excursion {
    private String nombre;
    private int cupo;
    private ArrayList<Etapa> etapas = new ArrayList<>();
    private ArrayList<Persona> inscritos = new ArrayList<>();

    public Excursion(String nombre, int cupo) {
        this.nombre = nombre;
        this.cupo = cupo;
    }

    public String getNombre() {
        return nombre;
    }

    public void agregarEtapa(String lugar, int km) {
        etapas.add(new Etapa(lugar, km));
    }

    public boolean inscribir(Persona p) {
        if (etapas.isEmpty() || inscritos.size() == cupo || inscritos.contains(p)) {
            return false;
        }
        inscritos.add(p);
        p.anotar(this);
        return true;
    }

    public void cancelar() {
        for (Persona p : inscritos) {
            p.borrar(this);
        }
        inscritos.clear();
        etapas.clear();
    }

    public int kilometros() {
        int total = 0;
        for (Etapa e : etapas) {
            total += e.getKm();
        }
        return total;
    }

    /** Agrega a esa lista los inscritos que no estén, menos la persona que pregunta. */
    public void juntarSin(Persona quien, ArrayList<Persona> lista) {
        for (Persona p : inscritos) {
            if (p != quien && !lista.contains(p)) {
                lista.add(p);
            }
        }
    }

    @Override
    public String toString() {
        String texto = "";
        for (Etapa e : etapas) {
            texto += (texto.isEmpty() ? "" : ", ") + e;
        }
        String gente = "";
        for (Persona p : inscritos) {
            gente += (gente.isEmpty() ? "" : ", ") + p.getNombre();
        }
        return nombre + ": " + texto + " (" + (gente.isEmpty() ? "nadie" : gente) + ")";
    }
}

class Persona {
    private String nombre;
    private ArrayList<Excursion> excursiones = new ArrayList<>();

    public Persona(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void anotar(Excursion e) {
        excursiones.add(e);
    }

    public void borrar(Excursion e) {
        excursiones.remove(e);
    }

    public ArrayList<Persona> companeros() {
        ArrayList<Persona> lista = new ArrayList<>();
        for (Excursion e : excursiones) {
            e.juntarSin(this, lista);
        }
        return lista;
    }

    @Override
    public String toString() {
        String texto = "";
        for (Excursion e : excursiones) {
            texto += (texto.isEmpty() ? "" : ", ") + e.getNombre() + " " + e.kilometros() + " km";
        }
        return nombre + ": " + (texto.isEmpty() ? "sin excursiones" : texto);
    }
}

public class Main {
    static HashMap<String, Persona> personas = new HashMap<>();
    static HashMap<Persona, String> nombres = new HashMap<>();

    static Persona persona(String nombre) {
        if (!personas.containsKey(nombre)) {
            Persona p = new Persona(nombre);
            personas.put(nombre, p);
            nombres.put(p, nombre);
        }
        return personas.get(nombre);
    }

    static String companeros(Persona persona) {
        String texto = "";
        for (Persona p : persona.companeros()) {
            texto += (texto.isEmpty() ? " va con " : ", ") + nombres.get(p);
        }
        return nombres.get(persona) + (texto.isEmpty() ? " va sin compañía" : texto);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        HashMap<String, Excursion> excursiones = new HashMap<>();
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("excursion")) {
                excursiones.put(p[1], new Excursion(p[1], Integer.parseInt(p[2])));
            } else if (p[0].equals("etapa")) {
                excursiones.get(p[1]).agregarEtapa(p[2], Integer.parseInt(p[3]));
            } else if (p[0].equals("inscribir")) {
                boolean quedo = excursiones.get(p[1]).inscribir(persona(p[2]));
                System.out.println(p[2] + (quedo ? " va a " : " no quedó en ") + p[1]);
            } else if (p[0].equals("cancelar")) {
                excursiones.remove(p[1]).cancelar();
                System.out.println("Se canceló " + p[1]);
            } else if (p[0].equals("ver")) {
                Excursion e = excursiones.get(p[1]);
                System.out.println(e == null ? "No existe " + p[1] : e);
            } else if (p[0].equals("persona")) {
                System.out.println(persona(p[1]));
            } else {
                System.out.println(companeros(persona(p[1])));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
La diferencia entre los dos rombos está en `agregarEtapa` y en `inscribir`. La etapa nace dentro de la excursión, nadie más la conoce y desaparece con ella. La persona llega desde afuera, y al cancelar basta con que las dos se olviden una de otra. Los kilómetros se calculan cada vez que se piden: si `Persona` los hubiera guardado al inscribirse, una etapa agregada después la dejaría con un dato viejo.

<!-- pasos -->
1. La excursión crea sus etapas y guarda dos listas: etapas e inscritos.
2. La persona guarda sus excursiones. Le hacen falta dos métodos más: anotar una y borrarla.
3. Al inscribir, revisa las tres razones para decir que no. Si pasa, anótala en los dos lados.
4. Al cancelar, avísale a cada inscrito que la borre, y vacía las dos listas.
5. Para los compañeros, recorre las excursiones en orden y junta a los inscritos que falten, sin contar a quien pregunta.
6. Los kilómetros pueden cambiar después de inscribirse: pídeselos a la excursión al mostrar.

<!-- ojo -->
Alguien puede ir contigo en dos excursiones, pero aparece una sola vez.
