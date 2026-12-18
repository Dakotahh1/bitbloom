---
title: Reproductor multimedia
difficulty: media
minutes: 15
tags:
  - varias interfaces
  - default
summary: Contenidos que se reproducen y, algunos, se descargan.
hints:
  - Reproducible tiene titulo() y duracion(), y un método default resumen(). Descargable tiene megas().
  - text: Cancion y Video implementan las dos interfaces; Podcast solo Reproducible.
    after: 2
  - text: Para sumar los megas, recorre la lista de Reproducible y pregunta con instanceof si cada uno es Descargable.
    after: 3
tests:
  - in: |-
      cancion Aurora 215 8
      podcast Ciencia 1800
      video Tutorial 600 150
      cancion Brisa 182 7
    out: |
      Aurora (3:35)
      Ciencia (30:00)
      Tutorial (10:00)
      Brisa (3:02)
      Duración total: 46:37
      Para descargar: 165 MB
  - in: podcast Noticias 59
    out: |
      Noticias (0:59)
      Duración total: 0:59
      Para descargar: 0 MB
  - in: |-
      video A 3600 900
      podcast B 1
    hidden: true
    out: |
      A (60:00)
      B (0:01)
      Duración total: 60:01
      Para descargar: 900 MB
---

Escribe dos interfaces: `Reproducible`, con un título, una duración en segundos y un método `default resumen()` que entregue `título (m:ss)`; y `Descargable`, con un tamaño en megas. Las canciones y los videos son reproducibles y descargables; los podcasts solo se reproducen.

El diagrama de clases es:

```text
                       +---------------------+
                       | <<interfaz>>        |
                       | Reproducible        |
                       +---------------------+
                       | + titulo(): String  |
                       | + duracion(): int   |
                       | + resumen(): String |
                       +---------------------+
                                  ^
                                  :
          +.......................+.......................+
          :                       :                       :
+--------------------+  +--------------------+  +--------------------+
| Cancion            |  | Video              |  | Podcast            |
+--------------------+  +--------------------+  +--------------------+
| - titulo: String   |  | - titulo: String   |  | - titulo: String   |
| - segundos: int    |  | - segundos: int    |  | - segundos: int    |
| - megas: int       |  | - megas: int       |  +--------------------+
+--------------------+  +--------------------+  | + titulo(): String |
| + titulo(): String |  | + titulo(): String |  | + duracion(): int  |
| + duracion(): int  |  | + duracion(): int  |  +--------------------+
| + megas(): int     |  | + megas(): int     |
+--------------------+  +--------------------+

   +----------------+
   | <<interfaz>>   |
   | Descargable    |
   +----------------+
   | + megas(): int |
   +----------------+
            ^
            :
     +......+......+
     :             :
+----------+  +----------+
| Cancion  |  | Video    |
+----------+  +----------+
```

Lee contenidos hasta que se acabe la entrada: `cancion título segundos megas`, `podcast título segundos` o `video título segundos megas`. Muestra el resumen de cada uno, la duración total en minutos y segundos, y cuántos megas ocupa descargar todo lo descargable.

Con esta entrada:

```text
cancion Aurora 215 8
podcast Ciencia 1800
video Tutorial 600 150
cancion Brisa 182 7
```

la salida es:

```output
Aurora (3:35)
Ciencia (30:00)
Tutorial (10:00)
Brisa (3:02)
Duración total: 46:37
Para descargar: 165 MB
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

interface Reproducible {
    String titulo();

    int duracion();

    default String resumen() {
        return titulo() + " (" + String.format("%d:%02d", duracion() / 60, duracion() % 60) + ")";
    }
}

interface Descargable {
    int megas();
}

class Cancion implements Reproducible, Descargable {
    private String titulo;
    private int segundos;
    private int megas;

    public Cancion(String titulo, int segundos, int megas) {
        this.titulo = titulo;
        this.segundos = segundos;
        this.megas = megas;
    }

    @Override
    public String titulo() {
        return titulo;
    }

    @Override
    public int duracion() {
        return segundos;
    }

    @Override
    public int megas() {
        return megas;
    }
}

class Video implements Reproducible, Descargable {
    private String titulo;
    private int segundos;
    private int megas;

    public Video(String titulo, int segundos, int megas) {
        this.titulo = titulo;
        this.segundos = segundos;
        this.megas = megas;
    }

    @Override
    public String titulo() {
        return titulo;
    }

    @Override
    public int duracion() {
        return segundos;
    }

    @Override
    public int megas() {
        return megas;
    }
}

class Podcast implements Reproducible {
    private String titulo;
    private int segundos;

    public Podcast(String titulo, int segundos) {
        this.titulo = titulo;
        this.segundos = segundos;
    }

    @Override
    public String titulo() {
        return titulo;
    }

    @Override
    public int duracion() {
        return segundos;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Reproducible> lista = new ArrayList<>();
        while (sc.hasNext()) {
            String tipo = sc.next();
            if (tipo.equals("cancion")) {
                lista.add(new Cancion(sc.next(), sc.nextInt(), sc.nextInt()));
            } else if (tipo.equals("video")) {
                lista.add(new Video(sc.next(), sc.nextInt(), sc.nextInt()));
            } else {
                lista.add(new Podcast(sc.next(), sc.nextInt()));
            }
        }
        int segundos = 0;
        int megas = 0;
        for (Reproducible r : lista) {
            System.out.println(r.resumen());
            segundos += r.duracion();
            if (r instanceof Descargable d) {
                megas += d.megas();
            }
        }
        System.out.println("Duración total: " + String.format("%d:%02d", segundos / 60, segundos % 60));
        System.out.println("Para descargar: " + megas + " MB");
    }
}
```

<!-- explicacion -->
Cada interfaz describe una capacidad distinta, y cada clase elige cuáles tiene. El método `default resumen()` se escribe una sola vez y sirve para las tres clases, aunque no compartan una superclase. `instanceof` también funciona con interfaces: pregunta si el objeto cumple ese contrato.
