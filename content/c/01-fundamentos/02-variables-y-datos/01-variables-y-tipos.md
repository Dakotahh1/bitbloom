---
title: Variables y tipos de datos
minutes: 10
---

Un programa casi nunca trabaja con valores fijos. Necesita recordar cosas: la edad de alguien, el precio de un producto, cuántas veces se repitió algo. Para eso están las **variables**: un espacio en la memoria con un nombre, donde guardas un valor que puede cambiar.

En C, antes de usar una variable tienes que **declararla**, es decir, decir de qué tipo es y cómo se llama:

```c
int edad;
float estatura;
```

## Los tipos básicos

El tipo le dice al compilador qué clase de dato vas a guardar y cuánto espacio necesita.

| Tipo | Guarda | Ejemplo | En printf |
| --- | --- | --- | --- |
| `int` | números enteros | `int alumnos = 42;` | `%d` |
| `long long` | enteros muy grandes | `long long poblacion = 8000000000;` | `%lld` |
| `float` | números con decimales | `float nota = 5.8;` | `%f` |
| `double` | decimales con más precisión | `double pi = 3.14159265;` | `%f` |
| `char` | un solo carácter | `char letra = 'A';` | `%c` |

Fíjate que un `char` va entre comillas simples (`'A'`) y un texto entre comillas dobles (`"Hola"`). No son lo mismo.

Un `int` también tiene un límite: en los computadores de hoy va de −2.147.483.648 a 2.147.483.647, unos dos mil millones para cada lado. Si una cuenta pasa de ahí, el resultado sale mal y C no te avisa. Para esos casos está `long long`, que alcanza para números de hasta 18 cifras.

```pip
idea: "El tipo decide qué cabe en la variable: un `int` guarda solo la parte entera y pierde los decimales."
question: Escribes int precio = 8.9; ¿Qué queda guardado?
options:
  - "8"
  - "9"
  - "8.9"
answer: 0
explain: "Un int no tiene lugar para los decimales, así que los corta: no redondea. Para conservarlos se usa float o double."
```

## Declarar y dar un valor

Puedes declarar y asignar en pasos separados, o hacer las dos cosas a la vez, que es lo que se llama **inicializar**:

```c run
#include <stdio.h>

int main(void) {
    int pasajes = 2;
    float precio = 870;
    float total;

    total = pasajes * precio;
    printf("Pagaste %.0f pesos por %d pasajes\n", total, pasajes);
    return 0;
}
```

El `%.0f` muestra un `float` sin decimales; `%.2f` mostraría dos. Cada `%` dentro del texto se reemplaza, en orden, por los valores que vienen después de la coma.

> [!WARNING]
> Una variable declarada pero sin valor contiene **basura**: lo que haya quedado en esa parte de la memoria. Si la usas antes de asignarle algo, el resultado es impredecible. Inicializa tus variables.

## Reglas para los nombres

- Pueden tener letras, dígitos y guion bajo, pero no pueden empezar con un dígito.
- C distingue mayúsculas: `nota` y `Nota` son dos variables distintas.
- No puedes usar palabras reservadas como `int`, `if` o `return`.
- Usa nombres que expliquen qué guardan: `totalPagar` se entiende mejor que `tp`.

```quiz
question: ¿Cuál de estas declaraciones es válida en C?
options:
  - "int 2notas = 5;"
  - "float promedio_final = 5.5;"
  - "int return = 0;"
answer: 1
explain: "Un nombre no puede empezar con un dígito ni ser una palabra reservada. promedio_final cumple las reglas."
```
