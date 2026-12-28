---
title: Mediciones con errores
difficulty: media
minutes: 20
tags:
  - leer archivos
  - excepciones
  - diagrama de clases
summary: Implementa una medición que se construye desde una línea de texto y una clase que separa las líneas buenas de las malas.
hints:
  - desdeLinea corta la línea con trim() y split("\\s+"). Si no hay exactamente dos partes, lanza un NumberFormatException; si la segunda no es un número, Double.parseDouble lo lanza solo.
  - text: procesar llama a desdeLinea dentro de un try. En el catch muestra la línea ignorada; si no falló, escribe la medición en el archivo limpio y pásasela a agregar.
    after: 2
  - text: Para los promedios, dos TreeMap por sensor, uno con la suma y otro con la cantidad.
    after: 3
tests:
  - files:
      mediciones.txt: |
        S1 20.5
        S2 18.0
        S1 21.1
        S2 abc
        S3
        S1 19.9
        S2 18.6
        S3 25.0 extra
    expectedFiles:
      limpio.txt: |
        S1 20.5
        S2 18.0
        S1 21.1
        S1 19.9
        S2 18.6
    out: |
      Línea 4 ignorada: S2 abc
      Línea 5 ignorada: S3
      Línea 8 ignorada: S3 25.0 extra
      S1: 20.50
      S2: 18.30
  - files:
      mediciones.txt: |
        A 1.5
        A 2
    expectedFiles:
      limpio.txt: |
        A 1.5
        A 2.0
    out: |
      A: 1.75
  - files:
      mediciones.txt: |
        B 3,5
        B 4.0
        C 10.0
        C 11.0
        C 12.5
        B 6.1
    expectedFiles:
      limpio.txt: |
        B 4.0
        C 10.0
        C 11.0
        C 12.5
        B 6.1
    hidden: true
    out: |
      Línea 1 ignorada: B 3,5
      B: 5.05
      C: 11.17
---

El archivo `mediciones.txt` tiene una medición por línea: el nombre de un sensor y un valor. Algunas líneas vienen dañadas: una línea sirve solo si tiene exactamente dos partes y la segunda es un número. Implementa este diagrama:

```uml
class Sensores
  - suma: TreeMap<String, Double>
  - cantidad: TreeMap<String, Integer>
  + procesar(entrada: String, salida: String)
  + agregar(m: Medicion)
  + mostrarPromedios()

class Medicion
  - sensor: String
  - valor: double
  + desdeLinea(l: String): Medicion {static}
  + getSensor(): String
  + getValor(): double
  + toString(): String

Sensores ..> Medicion
```

- `Medicion.desdeLinea` es `static`: convierte una línea en una medición, o lanza un `NumberFormatException` si la línea está dañada, igual que `Double.parseDouble` con un texto que no es número.
- Una medición se muestra como el sensor y el valor con un decimal: `S2 18.0`.
- `Sensores.procesar` lee el archivo de entrada. Por cada línea dañada muestra `Línea`, su número, `ignorada:` y su contenido; cada línea buena la escribe en el archivo de salida y la pasa a `agregar`. Deja pasar el `FileNotFoundException`.
- `mostrarPromedios` muestra el promedio de cada sensor con dos decimales, en orden alfabético.

En el `main`, procesa `mediciones.txt` hacia `limpio.txt` y muestra los promedios. Si el archivo no existe, muestra `No existe mediciones.txt`.

Con este archivo:

```txt file=mediciones.txt
S1 20.5
S2 18.0
S1 21.1
S2 abc
S3
S1 19.9
S2 18.6
S3 25.0 extra
```

la salida es:

```output
Línea 4 ignorada: S2 abc
Línea 5 ignorada: S3
Línea 8 ignorada: S3 25.0 extra
S1: 20.50
S2: 18.30
```

y `limpio.txt` queda así:

```text
S1 20.5
S2 18.0
S1 21.1
S1 19.9
S2 18.6
```

<!-- solucion -->
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.Scanner;
import java.util.TreeMap;

class Medicion {
    private String sensor;
    private double valor;

    public Medicion(String sensor, double valor) {
        this.sensor = sensor;
        this.valor = valor;
    }

    public static Medicion desdeLinea(String linea) {
        String[] partes = linea.trim().split("\\s+");
        if (partes.length != 2) {
            throw new NumberFormatException("La línea no tiene dos partes");
        }
        return new Medicion(partes[0], Double.parseDouble(partes[1]));
    }

    public String getSensor() {
        return sensor;
    }

    public double getValor() {
        return valor;
    }

    @Override
    public String toString() {
        return String.format("%s %.1f", sensor, valor);
    }
}

class Sensores {
    private TreeMap<String, Double> suma = new TreeMap<>();
    private TreeMap<String, Integer> cantidad = new TreeMap<>();

    public void procesar(String entrada, String salida) throws FileNotFoundException {
        try (Scanner archivo = new Scanner(new File(entrada));
                PrintWriter limpio = new PrintWriter(salida)) {
            int numero = 0;
            while (archivo.hasNextLine()) {
                String linea = archivo.nextLine();
                numero++;
                try {
                    Medicion m = Medicion.desdeLinea(linea);
                    limpio.println(m);
                    agregar(m);
                } catch (NumberFormatException e) {
                    System.out.println("Línea " + numero + " ignorada: " + linea);
                }
            }
        }
    }

    public void agregar(Medicion m) {
        String s = m.getSensor();
        suma.put(s, suma.getOrDefault(s, 0.0) + m.getValor());
        cantidad.put(s, cantidad.getOrDefault(s, 0) + 1);
    }

    public void mostrarPromedios() {
        for (String s : suma.keySet()) {
            System.out.printf("%s: %.2f%n", s, suma.get(s) / cantidad.get(s));
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Sensores sensores = new Sensores();
        try {
            sensores.procesar("mediciones.txt", "limpio.txt");
            sensores.mostrarPromedios();
        } catch (FileNotFoundException e) {
            System.out.println("No existe mediciones.txt");
        }
    }
}
```

<!-- explicacion -->
`desdeLinea` se usa igual que `Double.parseDouble`: entrega el objeto o lanza una excepción, y quien la llama decide qué hacer. Por eso las dos formas de que una línea falle terminan en el mismo `catch`. Es `static` porque todavía no hay una medición a la que pedírselo: el método la crea. Si `desdeLinea` falla, las dos líneas siguientes del `try` no se ejecutan, así que una línea dañada no llega al archivo limpio ni a los promedios.

<!-- pasos -->
1. La medición guarda su sensor y su valor, y se muestra con un decimal.
2. Para crearla desde una línea, córtala por espacios. Si no son dos partes, lanza la excepción. Si lo son, convierte la segunda.
3. Procesar abre los dos archivos a la vez y lleva el número de línea.
4. Intenta convertir cada línea: si resulta, escríbela y agrégala. Si no, muestra el aviso.
5. Agregar acumula la suma y la cantidad de cada sensor.
6. El promedio divide una por la otra.

<!-- ojo -->
El número que se muestra es el de la línea en el archivo, contando también las dañadas.

<!-- pregunta -->
```quiz
question: ¿Qué pasa con la línea «S1 20.5 ok»?
options:
  - Se usa el 20.5
  - Se ignora
  - Se usa, pero sin el «ok»
answer: 1
explain: Tiene tres partes, y una línea sirve solo si tiene dos.
```
