---
title: Reconocer un mal diseño
minutes: 14
---

Los tres principios se necesitan entre sí. El abierto-cerrado dice a dónde llegar: agregar sin modificar. La sustitución dice cómo tienen que portarse las subclases para que resulte. Y la inversión de dependencias dice hacia dónde deben apuntar las flechas.

En la práctica casi nadie parte por los principios. Se parte por una molestia: algo que debería ser fácil no lo es.

| Lo que molesta | Principio que falta | Qué probar |
| --- | --- | --- |
| Para agregar un caso hay que abrir varias clases | abierto-cerrado | una interfaz, y una clase por caso |
| Hay que preguntar de qué subclase es un objeto antes de usarlo | sustitución | prometer menos en la superclase, o no heredar |
| Una clase no se puede usar ni probar sin un archivo, la red o la pantalla | inversión de dependencias | recibir una interfaz en el constructor |
| Un método trabaja casi solo con los datos de otra clase | responsabilidades | mover el método |
| Una clase cambia por motivos que no tienen que ver entre sí | responsabilidades | partirla |

```pip
idea: No hace falta memorizar los nombres. Fíjate en qué te molesta al hacer un cambio, y empieza por ahí.
question: Una clase le pide a un Cliente ocho datos para calcular su descuento. ¿Qué conviene probar?
options:
  - Hacer públicos esos datos
  - Mover el cálculo a Cliente
  - Copiar los datos en la otra clase
answer: 1
explain: Trabaja casi solo con los datos de Cliente, así que ese método es suyo.
```

## Un ejemplo con todo

Este fragmento es de una sala de ensayo que arrienda por horas:

```java
class Sala {
    public String tipo;
    public ArrayList<Integer> horas = new ArrayList<>();

    public void arrendar(int hora, String cliente) throws IOException {
        if (horas.contains(hora)) {
            System.out.println("Ocupada");
            return;
        }
        horas.add(hora);
        int precio = 0;
        if (tipo.equals("chica")) {
            precio = 8000;
        } else if (tipo.equals("grande")) {
            precio = hora >= 18 ? 18000 : 14000;
        }
        new CorreoDelLocal().enviar(cliente, "Son $" + precio);
    }
}
```

Son pocas líneas y hay varias cosas que van a doler:

- **Atributos públicos.** Cualquiera puede hacer `sala.horas.clear()`.
- **Una cadena de `if` por tipo.** Una sala nueva obliga a modificar el método, y si se escribe mal el tipo, el arriendo sale gratis.
- **Un `new CorreoDelLocal()` adentro.** No se puede probar el precio sin mandar un correo.
- **Tres trabajos en un método:** revisar si está libre, calcular el precio y avisar.

Una forma de ordenarlo:

```uml
class Sala
  - horas: ArrayList<Integer>
  + Sala(t: Tarifa, a: Aviso)
  + arrendar(hora: int, cliente: String): boolean

interface Tarifa
  + precio(hora: int): int

interface Aviso
  + enviar(a: String, t: String)

Sala --> "1" Tarifa
Sala --> "1" Aviso
fila: Sala
fila: Tarifa Aviso
```

Cada sala tiene su `Tarifa`, y una tarifa nueva es una clase nueva. El aviso puede ser un correo, un mensaje o una lista donde una prueba revisa qué se envió. Y `arrendar` devuelve si se pudo, para que quien la llame decida qué mostrar.

```pip
idea: "Calcular y mostrar van mejor en métodos distintos: así el cálculo se puede usar y probar solo."
```

## Sin exagerar

Estas ideas son consejos, no leyes. Un programa de cien líneas que se usa una vez no necesita seis interfaces. Los principios se aplican donde hay un cambio que se ve venir, y a veces es mejor esperar a que llegue: con el cambio en la mano se sabe exactamente por dónde separar.

## Qué viene después de los objetos

Un objeto espera. No hace nada hasta que otro llama a uno de sus métodos. Hay otra forma de construir programas, los **agentes**, en que cada pieza tiene objetivos y actúa por su cuenta: observa lo que pasa a su alrededor, decide y se comunica con otros agentes para lograrlo. Por dentro suelen estar hechos con objetos, y todo lo que aprendiste sobre repartir responsabilidades les sirve igual.

```quiz
question: "Para probar una clase que calcula vencimientos hay que cambiar la fecha del computador. ¿Qué conviene?"
options:
  - Hacer públicos sus atributos
  - "Que reciba en el constructor una interfaz que diga qué día es"
  - Convertirla en un Singleton
  - Probarla solo los días que corresponda
answer: 1
explain: La fecha es un detalle del borde del programa. Con una interfaz, la prueba entrega el día que quiera, y el programa real usa el del computador.
```

```quiz
question: "Un programa tiene una interfaz Saludador con una sola clase que la implementa, y nadie espera otra. ¿Qué dirías?"
options:
  - Está bien, siempre hay que tener una interfaz
  - Probablemente sobra; se puede agregar cuando aparezca el segundo caso
  - Falta una clase abstracta en medio
  - Rompe el principio de sustitución
answer: 1
explain: Cada interfaz es algo más que leer. Se justifica cuando hay más de una versión, cuando se espera que la haya o cuando hace falta para probar.
```
