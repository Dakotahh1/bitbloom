---
title: if, else y switch
minutes: 15
---

Las decisiones en Java se escriben igual que en C. La condición va entre paréntesis y el bloque entre llaves:

```java run
public class Main {
    public static void main(String[] args) {
        double nota = 4.2;
        if (nota >= 4.0) {
            System.out.println("Aprobado");
        } else if (nota >= 3.5) {
            System.out.println("Con derecho a examen");
        } else {
            System.out.println("Reprobado");
        }
    }
}
```

```output
Aprobado
```

Los operadores también son los de C: `==`, `!=`, `<`, `>`, `<=`, `>=` para comparar, y `&&` (y), `||` (o) y `!` (no) para combinar condiciones. La diferencia es que una condición tiene que ser un `boolean`: `if (n)` con un `int` no compila, como sí pasaba en C. Escribe `if (n != 0)`.

> [!TIP]
> Las llaves son opcionales cuando el bloque tiene una sola instrucción, pero conviene ponerlas siempre. Si después agregas una segunda línea, sin llaves quedaría fuera del `if`.

## Comparar textos: equals, no ==

Con números, `==` compara valores. Con un `String`, compara si las dos variables apuntan al **mismo objeto**, y dos textos iguales pueden ser objetos distintos:

```java run
public class Main {
    public static void main(String[] args) {
        String guardada = "si";
        String escrita = "SI".toLowerCase();
        System.out.println(escrita);
        System.out.println(escrita == guardada);
        System.out.println(escrita.equals(guardada));
    }
}
```

```output
si
false
true
```

Pasa lo mismo con lo que se lee del teclado: cada texto llega en un objeto nuevo. Para preguntar si dos textos tienen las mismas letras, usa siempre `equals`. Si no importan las mayúsculas, `equalsIgnoreCase`.

```pip
idea: Para saber si dos textos dicen lo mismo, usa `equals`. El `==` pregunta si son el mismo objeto.
question: ¿Cómo preguntas si un char es la letra a?
options:
  - letra.equals('a')
  - letra == 'a'
  - letra = 'a'
answer: 1
explain: "Un char es un tipo primitivo: se compara con == y no tiene métodos."
```

## switch

Cuando una variable se compara con varios valores fijos, `switch` se lee mejor que una cadena de `else if`. Funciona con `int`, `char` y también con `String`:

```java run
public class Main {
    public static void main(String[] args) {
        String dia = "sabado";
        switch (dia) {
            case "sabado":
            case "domingo":
                System.out.println("Fin de semana");
                break;
            case "viernes":
                System.out.println("Casi fin de semana");
                break;
            default:
                System.out.println("Día de semana");
        }
    }
}
```

```output
Fin de semana
```

Como en C, cada `case` necesita su `break`; sin él, la ejecución sigue en el `case` de abajo. Aquí eso se usa a propósito: `"sabado"` cae en el bloque de `"domingo"`.

```pip
idea: Sin `break`, la ejecución sigue en el `case` de abajo, aunque su valor no coincida.
question: Un switch recibe 1. El case 1 muestra A, sin break, y el case 2 muestra B, con break. ¿Qué sale?
options:
  - A
  - A y B
  - B
answer: 1
explain: Entra en el 1, muestra A y sigue de largo hasta el break del 2.
```

Desde Java 14 existe una forma más corta, con flechas y sin `break`: `case "sabado", "domingo" -> System.out.println("Fin de semana");`. Si en tu computador usas una versión anterior, como Java 8 u 11, no la vas a tener; la forma clásica funciona en todas.

## El operador ternario

Para elegir entre dos valores en una sola línea está `condición ? si_es_verdad : si_es_falsa`:

```java run
public class Main {
    public static void main(String[] args) {
        int edad = 16;
        String tipo = edad >= 18 ? "adulto" : "menor";
        System.out.println(tipo);
    }
}
```

```output
menor
```

```quiz
question: Tienes String r = lector.readLine(); y el usuario escribe "si". ¿Qué condición es verdadera?
options:
  - r == "si"
  - r.equals("si")
  - r = "si"
  - Las tres
answer: 1
explain: El texto leído es un objeto nuevo, así que == compara referencias distintas y da false. equals compara las letras. Y un solo = asigna, no compara.
```
