---
title: Hola, Java
minutes: 10
---

Ya programaste en C y en Python. Java toma cosas de los dos: de C, las llaves, los tipos y el punto y coma; de Python, una biblioteca enorme que trae casi todo hecho. La gran diferencia es que en Java todo el código vive dentro de una **clase**.

```java run
public class Main {
    public static void main(String[] args) {
        System.out.println("Hola, mundo");
    }
}
```

## Las piezas del programa

- `public class Main` declara una clase llamada `Main`. El archivo de una clase pública se llama igual que ella, así que este programa se guarda en `Main.java`.
- `public static void main(String[] args)` es el método donde parte el programa, como `main` en C. Cada palabra tiene su razón y las vas a ir entendiendo en el curso. Por ahora se escribe siempre así.
- `System.out.println` muestra un texto y salta de línea. Cada instrucción termina en `;` y los bloques van entre llaves, igual que en C.

```pip
idea: Todo el código va dentro de una clase, y el programa siempre parte en el método `main`.
question: ¿Qué pasa si escribes un println fuera de la clase?
options:
  - Se ejecuta antes que main
  - El programa no compila
  - Java lo ignora
answer: 1
explain: Las instrucciones van dentro de un método, y los métodos, dentro de una clase.
```

Al principio parece mucho código para mostrar una línea. A cambio, cuando el programa crece, esa estructura ordena todo: cada clase en su archivo, cada método con su tipo.

## print y println

`println` agrega un salto de línea al final y `print` no:

```java run
public class Main {
    public static void main(String[] args) {
        System.out.print("Uno, ");
        System.out.print("dos");
        System.out.println();
        System.out.println("tres");
    }
}
```

```output
Uno, dos
tres
```

## Cómo se ejecuta un programa en Java

En C, el compilador convierte tu archivo en un programa para tu sistema operativo. En Java hay dos pasos:

1. `javac Main.java` compila el código a **bytecode**: un archivo `Main.class` que no depende del sistema operativo.
2. `java Main` le pide a la **máquina virtual de Java** (la JVM) que lo ejecute.

Por eso el mismo `.class` corre en Windows, Linux o macOS. NetBeans, IntelliJ o VS Code hacen los dos pasos cuando presionas ejecutar. En Bitbloom, `javac` corre dentro de tu navegador y te muestra los errores con su línea, como cualquiera de esos editores.

```pip
idea: Se compila una sola vez, a bytecode. Después, la máquina virtual de cada sistema sabe ejecutarlo.
```

## Comentarios

```java
// Un comentario de una línea, como en C.

/* Un comentario
   de varias líneas. */
```

> [!IMPORTANT]
> Java distingue mayúsculas de minúsculas: `System` no es lo mismo que `system`, y `String` va con mayúscula. Si escribes `system.out.println`, el compilador te va a decir que no conoce `system`.

```quiz
question: ¿Cómo debe llamarse el archivo que contiene public class Tienda?
options:
  - Tienda.java
  - tienda.java
  - Main.java
  - Tienda.class
answer: 0
explain: El archivo de una clase pública se llama exactamente como ella, con la extensión .java. Tienda.class es lo que produce javac al compilarlo.
```
