---
title: Tus propios tipos con struct
minutes: 14
---

Un estudiante tiene un rol, un nombre y un promedio. Con lo que sabes hasta ahora, tendrías que guardar esos datos en variables o arreglos separados y cuidar que no se desordenen. Un `struct` permite agruparlos en un solo tipo de dato.

```c run
#include <stdio.h>

typedef struct {
    int rol;
    char nombre[40];
    float promedio;
} Estudiante;

int main(void) {
    Estudiante e = {202301, "Valentina Rojas", 5.8};

    printf("%s (%d): %.1f\n", e.nombre, e.rol, e.promedio);

    e.promedio = 6.1;
    printf("Nuevo promedio: %.1f\n", e.promedio);
    return 0;
}
```

## Cómo se lee

- `typedef struct { ... } Estudiante;` define un tipo nuevo llamado `Estudiante`.
- Lo que va entre llaves son los **campos**: cada uno con su tipo y su nombre.
- Después puedes declarar variables de ese tipo como con cualquier otro: `Estudiante e;`.
- Para acceder a un campo se usa el punto: `e.rol`, `e.promedio`.

El campo `nombre` es una cadena de caracteres. Las cadenas tienen su propio tema más adelante. Por ahora basta saber que se muestran con `%s` y que una sola palabra se lee con `scanf("%39s", e.nombre)`, sin `&`. El 39 es la cantidad máxima de letras que se leen: una menos que el tamaño del arreglo.

## Leer un struct

Cada campo se lee como una variable normal:

```c
Estudiante e;
scanf("%d %39s %f", &e.rol, e.nombre, &e.promedio);
```

## Copiar y pasar structs

A diferencia de los arreglos, un struct sí se puede copiar con `=`, y se pasa por valor a las funciones: la función recibe una copia completa.

```c run
#include <stdio.h>

typedef struct {
    float x;
    float y;
} Punto;

Punto puntoMedio(Punto a, Punto b) {
    Punto m;
    m.x = (a.x + b.x) / 2;
    m.y = (a.y + b.y) / 2;
    return m;
}

int main(void) {
    Punto p = {1, 2};
    Punto q = {5, 8};
    Punto m = puntoMedio(p, q);
    printf("Punto medio: (%.1f, %.1f)\n", m.x, m.y);
    return 0;
}
```

Una función también puede **devolver** un struct, como `puntoMedio`. Es una forma limpia de entregar varios valores juntos.

```pip
idea: Una función recibe una copia completa del struct. Si tiene que cambiar el original, entrégale su dirección.
question: La función void subir(Estudiante e) hace e.promedio = 7.0;. ¿Qué pasa con el estudiante de main?
options:
  - Queda con 7.0
  - Sigue igual
  - Pierde sus otros campos
answer: 1
explain: La función cambió su copia. Para cambiar el original tiene que recibir un puntero y usar la flecha.
```

## Punteros a struct

Si una función tiene que modificar un struct, recibe un puntero. Para acceder a un campo a través de un puntero se usa la flecha `->`:

```c run
#include <stdio.h>

typedef struct {
    char titular[30];
    int saldo;
} Cuenta;

void depositar(Cuenta *c, int monto) {
    c->saldo += monto;
}

int main(void) {
    Cuenta cuenta = {"Matías", 15000};
    depositar(&cuenta, 5000);
    printf("%s tiene %d\n", cuenta.titular, cuenta.saldo);
    return 0;
}
```

`c->saldo` es una forma abreviada de escribir `(*c).saldo`.

```quiz
question: Si p es un puntero a un struct Producto, ¿cómo accedes a su campo precio?
options:
  - "p.precio"
  - "p->precio"
  - "*p->precio"
answer: 1
explain: "Con un puntero a struct se usa la flecha: p->precio, que equivale a (*p).precio."
```
