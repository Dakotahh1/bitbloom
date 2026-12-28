---
title: Encargos que se repiten
minutes: 25
---

Cambian los nombres, pero los métodos que se piden en estos sistemas son casi siempre los mismos. Aquí van cuatro, sobre el vivero de la lección anterior.

## Eliminar en todas partes

«Elimina la planta de todos los invernaderos y devuelve de cuántos se eliminó.» El invernadero sabe sacar una planta suya, y el vivero cuenta los que dijeron que sí:

```java
// En Invernadero
public boolean quitarPlanta(String nombre) {
    for (int i = 0; i < plantas.cuantos(); i++) {
        Planta p = (Planta) plantas.ver(i);
        if (p.getNombre().equals(nombre)) {
            plantas.sacar(i);
            return true;
        }
    }
    return false;
}

// En Vivero
public int quitarPlanta(String nombre) {
    int veces = 0;
    invernaderos.alInicio();
    while (!invernaderos.seAcabo()) {
        Invernadero i = (Invernadero) invernaderos.actual();
        if (i.quitarPlanta(nombre)) {
            veces++;
        }
        invernaderos.avanzar();
    }
    return veces;
}
```

En el invernadero, el `return true` corta el ciclo justo después de sacar, así que correr las posiciones no molesta. Si hubiera que sacar **varias** del mismo invernadero, no se puede avanzar `i` después de cada `sacar`, porque la siguiente quedó en esa misma posición.

## Contar en un arreglo

«Devuelve cuántos invernaderos tienen más, igual y menos plantas que `n`.» Un método entrega un solo valor, pero ese valor puede ser un arreglo. La entidad responde 1, 0 o -1, y el sistema cuenta:

```java
// En Invernadero
public int comparar(int n) {
    if (plantas.cuantos() > n) {
        return 1;
    }
    if (plantas.cuantos() < n) {
        return -1;
    }
    return 0;
}

// En Vivero
public int[] contarSegun(int n) {
    int[] cuenta = new int[3];
    invernaderos.alInicio();
    while (!invernaderos.seAcabo()) {
        Invernadero i = (Invernadero) invernaderos.actual();
        int r = i.comparar(n);
        if (r == 1) {
            cuenta[0]++;
        } else if (r == 0) {
            cuenta[1]++;
        } else {
            cuenta[2]++;
        }
        invernaderos.avanzar();
    }
    return cuenta;
}
```

Los `if` se pueden resumir en `cuenta[1 - i.comparar(n)]++`, porque 1, 0 y -1 pasan a ser las posiciones 0, 1 y 2.

## Insertar en orden

A veces la colección tiene que quedar siempre ordenada. En lugar de ordenarla después, cada elemento se pone donde le toca. Para eso sirve `Estante`, que deja elegir el lugar:

| `Estante` | Qué hace |
| --- | --- |
| `void poner(Object o)` | agrega el objeto al final |
| `void ponerEn(int lugar, Object o)` | lo pone en ese lugar, contando desde 1, y corre los que siguen |
| `int largo()` | cuántos objetos hay |
| `void ir(int lugar)` | el actual pasa a ser el de ese lugar |
| `Object aqui()` | entrega el actual, o `null` si ese lugar no existe |
| `Object retirar()` | saca y entrega el actual; los que siguen se corren |

Hay que avanzar mientras lo que hay sea menor o igual que lo nuevo. El lugar donde el ciclo se detiene es el que buscabas:

```java run
class Mesa {
    private Estante alturas = new Estante();

    public void agregar(int nueva) {
        int lugar = 1;
        alturas.ir(lugar);
        while (lugar <= alturas.largo() && (int) alturas.aqui() <= nueva) {
            lugar++;
            alturas.ir(lugar);
        }
        alturas.ponerEn(lugar, nueva);
    }

    public String toString() {
        String texto = "";
        for (int i = 1; i <= alturas.largo(); i++) {
            alturas.ir(i);
            texto += alturas.aqui() + " ";
        }
        return texto.trim();
    }
}

public class Main {
    public static void main(String[] args) {
        Mesa m = new Mesa();
        m.agregar(40);
        m.agregar(12);
        m.agregar(85);
        m.agregar(33);
        System.out.println(m);
    }
}
```

```output
12 33 40 85
```

Si lo nuevo va al final, el ciclo termina con `lugar` en `largo() + 1`, y `ponerEn` lo agrega ahí. No hace falta un caso aparte para la lista vacía ni para el último.

```pip
idea: Para insertar en orden, avanza mientras los que hay vayan antes que el nuevo. Donde te detienes, va.
question: La mesa tiene 12, 33 y 85. ¿En qué lugar, contando desde 1, queda el 40?
options:
  - En el 2
  - En el 3
  - En el 4
answer: 1
explain: Pasa el 12 y el 33, y se detiene en el 85, que estaba en el lugar 3.
```

## Una colección por cada clave

`Fichero` es un mapa: guarda cada objeto con una clave de texto. Y ese objeto puede ser otra colección.

| `Fichero` | Qué hace |
| --- | --- |
| `boolean archivar(String clave, Object o)` | guarda el objeto con esa clave, o devuelve `false` si la clave ya está |
| `Object buscar(String clave)` | entrega el objeto de esa clave, o `null` |
| `Object botar(String clave)` | saca y entrega el objeto de esa clave, o `null` |
| `Bolsa todos()` | una `Bolsa` nueva con todos los objetos, en el orden en que llegaron |

Para llevar los riegos de cada planta, la primera vez que aparece una hay que crear su bolsa:

```java run
class Riegos {
    private Fichero porPlanta = new Fichero();

    public void anotar(String planta, int litros) {
        Bolsa riegos = (Bolsa) porPlanta.buscar(planta);
        if (riegos == null) {
            riegos = new Bolsa();
            porPlanta.archivar(planta, riegos);
        }
        riegos.meter(litros);
    }

    public int total(String planta) {
        Bolsa riegos = (Bolsa) porPlanta.buscar(planta);
        if (riegos == null) {
            return 0;
        }
        int suma = 0;
        for (int i = 0; i < riegos.cuantos(); i++) {
            suma += (int) riegos.ver(i);
        }
        return suma;
    }
}

public class Main {
    public static void main(String[] args) {
        Riegos r = new Riegos();
        r.anotar("Copihue", 2);
        r.anotar("Boldo", 5);
        r.anotar("Copihue", 3);
        System.out.println(r.total("Copihue"));
        System.out.println(r.total("Boldo"));
        System.out.println(r.total("Quillay"));
    }
}
```

```output
5
5
0
```

Después de archivar la bolsa no hay que volver a guardarla: el fichero tiene una referencia, y `riegos.meter(litros)` cambia la misma bolsa que está adentro.

```pip
idea: La primera vez que aparece una clave, crea su colección y archívala. Después solo búscala y agrega.
```

Como un `Fichero` ya encuentra por clave, no se recorre para buscar. Se recorre, con `todos()`, solo cuando la pregunta es sobre algo que no es la clave.

```quiz
question: En agregar, alguien cambia el ciclo por while (lugar <= alturas.largo() && (int) alturas.aqui() < nueva), con < en vez de <=. ¿Qué cambia?
options:
  - La lista queda ordenada de mayor a menor
  - Un número repetido queda antes de sus iguales
  - El programa falla con la lista vacía
  - Nada
answer: 1
explain: Con <=, lo nuevo pasa por encima de sus iguales y queda después, respetando el orden de llegada. Con < se detiene en el primero igual y queda antes. Con números no se nota, pero con objetos sí.
```

```quiz
question: En anotar, ¿qué pasa si se borra la línea porPlanta.archivar(planta, riegos);?
options:
  - No compila
  - Falla con NullPointerException
  - total entrega siempre 0
  - total entrega solo el último riego
answer: 2
explain: Cada llamada crea una bolsa, guarda un riego en ella y la pierde al terminar el método. El fichero sigue vacío, así que buscar entrega null y total responde 0.
```
