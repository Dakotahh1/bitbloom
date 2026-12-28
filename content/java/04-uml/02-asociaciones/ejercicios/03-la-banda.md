---
title: La banda
difficulty: media
minutes: 20
tags:
  - asociación en dos sentidos
summary: Mantén de acuerdo las dos puntas de una asociación entre bandas y músicos.
hints:
  - 'Reparte los papeles: Banda solo agrega o quita de su lista, y Musico.irseA se encarga de que las dos puntas cambien juntas.'
  - text: 'irseA tiene tres pasos: salir de la banda actual si hay una, guardar la nueva y entrar en ella si no es null.'
    after: 2
  - text: Si entrar y irseA se llaman entre sí, el programa no termina nunca. Solo uno de los dos puede llamar al otro.
    after: 3
tests:
  - in: |-
      unir Ana Faro
      unir Luis Faro
      unir Sol Marea
      banda Faro
      unir Ana Marea
      banda Faro
      banda Marea
      musico Ana
      dejar Luis
      musico Luis
      banda Faro
    out: |
      Faro: Ana, Luis
      Faro: Luis
      Marea: Sol, Ana
      Ana toca en Marea
      Luis no tiene banda
      Faro: sin integrantes
  - in: |-
      unir Eva Duna
      unir Eva Duna
      banda Duna
      dejar Eva
      dejar Eva
      banda Duna
    out: |
      Duna: Eva
      Duna: sin integrantes
  - in: |-
      musico Leo
      banda Eco
      unir Leo Eco
      unir Mia Eco
      unir Teo Eco
      unir Mia Sal
      unir Mia Eco
      banda Eco
      banda Sal
      dejar Leo
      unir Leo Sal
      banda Sal
      musico Teo
    hidden: true
    out: |
      Leo no tiene banda
      Eco: sin integrantes
      Eco: Leo, Teo, Mia
      Sal: sin integrantes
      Sal: Leo
      Teo toca en Eco
---

Un músico toca a lo más en una banda, y una banda tiene los integrantes que sean. Desde cada lado se llega al otro:

```uml
class Banda
  - nombre: String
  + Banda(nombre: String)
  + getNombre(): String
  + entrar(m: Musico)
  + salir(m: Musico)
  + toString(): String

class Musico
  - nombre: String
  + Musico(nombre: String)
  + getNombre(): String
  + irseA(nueva: Banda)
  + toString(): String

Banda "0..1 banda" -- "0..* integrantes" Musico
```

- `irseA` cambia al músico de banda. Si recibe `null`, el músico se queda sin banda. Después de llamarlo, las dos clases tienen que contar lo mismo: el músico aparece en su banda nueva y ya no en la anterior.
- Irse a la misma banda en que ya está lo deja al final de la lista, sin repetirlo.
- `Banda.toString` muestra a los integrantes en orden de llegada: `Faro: Ana, Luis`, o `Faro: sin integrantes`.
- `Musico.toString` devuelve `Ana toca en Marea` o `Luis no tiene banda`.

`Main` crea las bandas y los músicos la primera vez que se nombran, y solo llama a `irseA`. Con esta entrada:

```text
unir Ana Faro
unir Luis Faro
unir Sol Marea
banda Faro
unir Ana Marea
banda Faro
banda Marea
musico Ana
dejar Luis
musico Luis
banda Faro
```

la salida es:

```output
Faro: Ana, Luis
Faro: Luis
Marea: Sol, Ana
Ana toca en Marea
Luis no tiene banda
Faro: sin integrantes
```

<!-- plantilla -->
```java
import java.io.*;
import java.util.*;

class Banda {

}

class Musico {

}

public class Main {
    static HashMap<String, Banda> bandas = new HashMap<>();
    static HashMap<String, Musico> musicos = new HashMap<>();

    static Banda banda(String nombre) {
        if (!bandas.containsKey(nombre)) {
            bandas.put(nombre, new Banda(nombre));
        }
        return bandas.get(nombre);
    }

    static Musico musico(String nombre) {
        if (!musicos.containsKey(nombre)) {
            musicos.put(nombre, new Musico(nombre));
        }
        return musicos.get(nombre);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("unir")) {
                musico(p[1]).irseA(banda(p[2]));
            } else if (p[0].equals("dejar")) {
                musico(p[1]).irseA(null);
            } else if (p[0].equals("banda")) {
                System.out.println(banda(p[1]));
            } else {
                System.out.println(musico(p[1]));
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

class Banda {
    private String nombre;
    private ArrayList<Musico> integrantes = new ArrayList<>();

    public Banda(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void entrar(Musico m) {
        integrantes.add(m);
    }

    public void salir(Musico m) {
        integrantes.remove(m);
    }

    @Override
    public String toString() {
        if (integrantes.isEmpty()) {
            return nombre + ": sin integrantes";
        }
        String texto = "";
        for (Musico m : integrantes) {
            texto += (texto.isEmpty() ? "" : ", ") + m.getNombre();
        }
        return nombre + ": " + texto;
    }
}

class Musico {
    private String nombre;
    private Banda banda;

    public Musico(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public void irseA(Banda nueva) {
        if (banda != null) {
            banda.salir(this);
        }
        banda = nueva;
        if (nueva != null) {
            nueva.entrar(this);
        }
    }

    @Override
    public String toString() {
        return nombre + (banda == null ? " no tiene banda" : " toca en " + banda.getNombre());
    }
}

public class Main {
    static HashMap<String, Banda> bandas = new HashMap<>();
    static HashMap<String, Musico> musicos = new HashMap<>();

    static Banda banda(String nombre) {
        if (!bandas.containsKey(nombre)) {
            bandas.put(nombre, new Banda(nombre));
        }
        return bandas.get(nombre);
    }

    static Musico musico(String nombre) {
        if (!musicos.containsKey(nombre)) {
            musicos.put(nombre, new Musico(nombre));
        }
        return musicos.get(nombre);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader lector = new BufferedReader(new InputStreamReader(System.in));
        String linea = lector.readLine();
        while (linea != null) {
            String[] p = linea.split(" ");
            if (p[0].equals("unir")) {
                musico(p[1]).irseA(banda(p[2]));
            } else if (p[0].equals("dejar")) {
                musico(p[1]).irseA(null);
            } else if (p[0].equals("banda")) {
                System.out.println(banda(p[1]));
            } else {
                System.out.println(musico(p[1]));
            }
            linea = lector.readLine();
        }
    }
}
```

<!-- explicacion -->
La relación está escrita en dos lugares, el atributo `banda` y la lista `integrantes`, y el riesgo es que uno cambie sin el otro. Por eso `irseA` es la única puerta: hace las dos cosas, y `entrar` y `salir` solo tocan su lista. `remove(m)` busca al músico en la lista y lo quita, y `this` es el músico que se está cambiando.

<!-- pasos -->
1. La banda guarda su nombre y una lista de músicos. Entrar agrega y salir quita.
2. El músico guarda su nombre y su banda, que parte en null.
3. Al irse, si tenía banda, primero avísale que sale.
4. Después cambia su banda por la nueva. Si hay una nueva, avísale que entra.
5. Cada texto revisa antes su caso vacío: sin integrantes, o sin banda.

<!-- ojo -->
La banda nueva puede ser null. Y si es la misma de antes, el músico no puede quedar dos veces.
