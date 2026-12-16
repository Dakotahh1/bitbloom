#ifndef STACK_H
#define STACK_H

/*
 * TDA Pila: el último dato que entra es el primero que sale (LIFO).
 * Guarda punteros (void *): no copia los datos ni los libera.
 */
typedef struct Stack Stack;

/* Crea una pila vacía. */
Stack *stack_create(void);

/* Pone un dato en el tope. */
void stack_push(Stack *S, void *data);

/* Retorna el dato del tope sin sacarlo. NULL si la pila está vacía. */
void *stack_top(Stack *S);

/* Saca el dato del tope y lo retorna. NULL si la pila está vacía. */
void *stack_pop(Stack *S);

/* Cantidad de datos de la pila. */
int stack_size(Stack *S);

/* Saca todos los datos y deja la pila vacía. */
void stack_clean(Stack *S);

/* Libera la pila. Los datos que guardaba siguen siendo tuyos. */
void stack_destroy(Stack *S);

#endif
