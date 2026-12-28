---
title: Registro de personas
difficulty: facil
minutes: 10
tags:
  - throw
  - IllegalArgumentException
summary: Un constructor que rechaza datos imposibles.
hints:
  - En el constructor, revisa cada condición con un if y, si no se cumple, usa throw new IllegalArgumentException con el mensaje.
  - text: Character.isUpperCase(nombre.charAt(0)) dice si el nombre empieza con mayúscula.
    after: 2
tests:
  - in: |-
      Ana 31
      luis 20
      Marta -4
      Pedro 140
      Sofia 0
    out: |
      Registrado: Ana (31)
      Error: el nombre debe empezar con mayúscula: luis
      Error: edad negativa: -4
      Error: edad imposible: 140
      Registrado: Sofia (0)
      Personas registradas: 2
  - in: Pip 7
    out: |
      Registrado: Pip (7)
      Personas registradas: 1
  - in: |-
      tomas -1
      Ignacia 130
      Bruno 131
    hidden: true
    out: |
      Error: el nombre debe empezar con mayúscula: tomas
      Registrado: Ignacia (130)
      Error: edad imposible: 131
      Personas registradas: 1
---

El `main` ya está escrito. Completa el constructor de `Persona` para que rechace los datos imposibles con un `IllegalArgumentException`, revisando en este orden:

- si el nombre no empieza con mayúscula, el mensaje es `el nombre debe empezar con mayúscula: ` y el nombre;
- si la edad es negativa, `edad negativa: ` y la edad;
- si la edad es mayor que 130, `edad imposible: ` y la edad.

Con esta entrada:

```text
Ana 31
luis 20
Marta -4
Pedro 140
Sofia 0
```

la salida es:

```output
Registrado: Ana (31)
Error: el nombre debe empezar con mayúscula: luis
Error: edad negativa: -4
Error: edad imposible: 140
Registrado: Sofia (0)
Personas registradas: 2
```

<!-- plantilla -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Persona {
    private String nombre;
    private int edad;

    public Persona(String nombre, int edad) {

    }

    @Override
    public String toString() {
        return nombre + " (" + edad + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Persona> registro = new ArrayList<>();
        while (sc.hasNext()) {
            String nombre = sc.next();
            int edad = sc.nextInt();
            try {
                Persona p = new Persona(nombre, edad);
                registro.add(p);
                System.out.println("Registrado: " + p);
            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
        System.out.println("Personas registradas: " + registro.size());
    }
}
```

<!-- solucion -->
```java
import java.util.ArrayList;
import java.util.Scanner;

class Persona {
    private String nombre;
    private int edad;

    public Persona(String nombre, int edad) {
        if (!Character.isUpperCase(nombre.charAt(0))) {
            throw new IllegalArgumentException("el nombre debe empezar con mayúscula: " + nombre);
        }
        if (edad < 0) {
            throw new IllegalArgumentException("edad negativa: " + edad);
        }
        if (edad > 130) {
            throw new IllegalArgumentException("edad imposible: " + edad);
        }
        this.nombre = nombre;
        this.edad = edad;
    }

    @Override
    public String toString() {
        return nombre + " (" + edad + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Persona> registro = new ArrayList<>();
        while (sc.hasNext()) {
            String nombre = sc.next();
            int edad = sc.nextInt();
            try {
                Persona p = new Persona(nombre, edad);
                registro.add(p);
                System.out.println("Registrado: " + p);
            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
        System.out.println("Personas registradas: " + registro.size());
    }
}
```

<!-- explicacion -->
Cuando el constructor lanza la excepción, el objeto no se termina de crear: la línea `registro.add(p)` nunca se ejecuta, así que la lista solo guarda personas válidas. Revisar en el constructor es la forma más segura de que no existan objetos con datos imposibles, porque no hay otra manera de crearlos.

<!-- pasos -->
1. Antes de guardar nada, revisa los tres problemas en el orden del enunciado.
2. En cada uno, lanza la excepción con su mensaje y el dato que falló.
3. Si llegas al final, guarda el nombre y la edad.

<!-- ojo -->
130 todavía es una edad válida.

<!-- pregunta -->
```quiz
question: Llega «luis -5». ¿Qué mensaje se muestra?
options:
  - El del nombre
  - El de la edad negativa
  - Los dos
answer: 0
explain: Se revisa en orden, y el primer problema corta el constructor.
```
