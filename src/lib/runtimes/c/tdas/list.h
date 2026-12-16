#ifndef LIST_H
#define LIST_H

/*
 * TDA Lista: una secuencia de datos con un elemento actual que sirve para
 * recorrerla. Guarda punteros (void *): no copia los datos ni los libera.
 */
typedef struct List List;

/* Crea una lista vacía. */
List *list_create(void);

/* Retorna el primer dato y lo deja como actual. NULL si la lista está vacía. */
void *list_first(List *L);

/* Avanza al dato que sigue al actual y lo retorna. NULL si ya no quedan. */
void *list_next(List *L);

/* Retorna el último dato y lo deja como actual. NULL si la lista está vacía. */
void *list_last(List *L);

/* Retrocede al dato anterior al actual y lo retorna. NULL si no hay. */
void *list_prev(List *L);

/* Retorna el dato actual sin moverse. NULL si no hay actual. */
void *list_current(List *L);

/* Inserta un dato al comienzo. */
void list_pushFront(List *L, void *data);

/* Inserta un dato al final. */
void list_pushBack(List *L, void *data);

/* Inserta un dato a continuación del actual, o al final si no hay actual. */
void list_pushCurrent(List *L, void *data);

/* Elimina el primer dato y lo retorna. NULL si la lista está vacía. */
void *list_popFront(List *L);

/* Elimina el último dato y lo retorna. NULL si la lista está vacía. */
void *list_popBack(List *L);

/* Elimina el dato actual y lo retorna. El que lo seguía pasa a ser el actual. */
void *list_popCurrent(List *L);

/* Cantidad de datos de la lista. */
int list_size(List *L);

/* Saca todos los datos y deja la lista vacía. */
void list_clean(List *L);

/* Libera la lista. Los datos que guardaba siguen siendo tuyos. */
void list_destroy(List *L);

#endif
