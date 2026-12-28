---
title: Planilla de notas
difficulty: media
minutes: 15
tags:
  - excepciones propias
  - traducir excepciones
summary: Convierte notas escritas como texto y rechaza las que no sirven.
hints:
  - leerNota llama a Double.parseDouble dentro de un try. En el catch de NumberFormatException, lanza la excepción propia con el mensaje.
  - text: El rango se revisa después de convertir, fuera del try, con otro throw.
    after: 2
  - text: Para separar el nombre de la nota, lee cada línea con nextLine y usa split(" ").
    after: 3
tests:
  - in: |-
      Ana 6.5
      Luis seis
      Sofia 5.8
      Pedro 6,5
      Marta 7.5
      Diego 4.0
    out: |
      Ana: 6.5
      Luis: nota inválida ("seis" no es un número)
      Sofia: 5.8
      Pedro: nota inválida ("6,5" no es un número)
      Marta: nota inválida (7.5 está fuera de rango)
      Diego: 4.0
      Promedio: 5.43 de 3 notas
  - in: Pip 0.9
    out: |
      Pip: nota inválida (0.9 está fuera de rango)
      Sin notas válidas
  - in: |-
      A 1.0
      B 7.0
      C 3.8
      D siete
    hidden: true
    out: |
      A: 1.0
      B: 7.0
      C: 3.8
      D: nota inválida ("siete" no es un número)
      Promedio: 3.93 de 3 notas
---

Las notas de un curso llegaron escritas a mano, y algunas no sirven. Escribe una excepción propia `NotaInvalidaException` y un método `static double leerNota(String texto) throws NotaInvalidaException` que convierta el texto en una nota:

- si el texto no es un número, lanza la excepción con el mensaje `"texto" no es un número`, con el texto entre comillas;
- si la nota está fuera del rango de 1.0 a 7.0, lanza la excepción con el mensaje `texto está fuera de rango`.

Lee líneas hasta que se acabe la entrada, cada una con un nombre y una nota. Muestra cada nota con un decimal o el motivo por el que no sirve, y al final el promedio de las válidas con dos decimales y cuántas eran. Si no hay ninguna válida, muestra `Sin notas válidas`.

Con esta entrada:

```text
Ana 6.5
Luis seis
Sofia 5.8
Pedro 6,5
Marta 7.5
Diego 4.0
```

la salida es:

```output
Ana: 6.5
Luis: nota inválida ("seis" no es un número)
Sofia: 5.8
Pedro: nota inválida ("6,5" no es un número)
Marta: nota inválida (7.5 está fuera de rango)
Diego: 4.0
Promedio: 5.43 de 3 notas
```

<!-- solucion -->
```java
import java.util.Scanner;

class NotaInvalidaException extends Exception {
    public NotaInvalidaException(String mensaje) {
        super(mensaje);
    }
}

public class Main {
    static double leerNota(String texto) throws NotaInvalidaException {
        double nota;
        try {
            nota = Double.parseDouble(texto);
        } catch (NumberFormatException e) {
            throw new NotaInvalidaException("\"" + texto + "\" no es un número");
        }
        if (nota < 1.0 || nota > 7.0) {
            throw new NotaInvalidaException(texto + " está fuera de rango");
        }
        return nota;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double suma = 0;
        int validas = 0;
        while (sc.hasNextLine()) {
            String[] partes = sc.nextLine().split(" ");
            try {
                double nota = leerNota(partes[1]);
                System.out.printf("%s: %.1f%n", partes[0], nota);
                suma += nota;
                validas++;
            } catch (NotaInvalidaException e) {
                System.out.println(partes[0] + ": nota inválida (" + e.getMessage() + ")");
            }
        }
        if (validas == 0) {
            System.out.println("Sin notas válidas");
        } else {
            System.out.printf("Promedio: %.2f de %d notas%n", suma / validas, validas);
        }
    }
}
```

<!-- explicacion -->
`main` no sabe que por dentro se usa `parseDouble` ni que existe `NumberFormatException`: solo conoce `NotaInvalidaException`, y un solo `catch` cubre los dos motivos de rechazo. Los mensajes usan el texto original y no el número convertido, para mostrar exactamente lo que se escribió.

<!-- pasos -->
1. La excepción solo le pasa su mensaje a la superclase.
2. Para leer una nota, intenta convertir el texto. Si no se puede, atrapa ese error y lanza el tuyo.
3. Si es un número, revisa el rango y lanza el otro mensaje si está fuera.
4. En cada línea intenta leer la nota. Si resulta, muéstrala y súmala.
5. Al final hay dos casos: no hubo ninguna válida, o van el promedio y cuántas eran.

<!-- ojo -->
Un número con coma, como 6,5, tampoco sirve.
