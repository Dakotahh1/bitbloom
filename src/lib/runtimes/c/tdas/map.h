#ifndef MAP_H
#define MAP_H

/*
 * TDA Mapa: pares (clave, valor) donde las claves no se repiten.
 * Guarda punteros (void *): no copia las claves ni los valores, y no los libera.
 * No insertes ni elimines mientras recorres el mapa con map_first y map_next.
 */
typedef struct {
    void *key;
    void *value;
} MapPair;

typedef struct Map Map;

/*
 * Mapa con tabla hash: insertar, buscar y eliminar toman tiempo constante en
 * promedio. Recibe la función hash de las claves y la que dice si dos claves
 * son iguales. Su recorrido no sigue ningún orden útil.
 */
Map *map_create(long (*hash)(void *key), int (*is_equal)(void *a, void *b));

/*
 * Mapa ordenado con un árbol binario de búsqueda balanceado: insertar, buscar y
 * eliminar toman O(log n), y se recorre de la menor a la mayor clave. Recibe la
 * función que dice si la clave a es menor que la clave b.
 */
Map *sorted_map_create(int (*lower_than)(void *a, void *b));

/* Inserta el par (key, value). Si la clave ya está en el mapa, no hace nada. */
void map_insert(Map *M, void *key, void *value);

/* Retorna el par con esa clave, o NULL si no está. */
MapPair *map_search(Map *M, void *key);

/* Saca del mapa el par con esa clave y lo retorna (puedes liberarlo con free). NULL si no está. */
MapPair *map_remove(Map *M, void *key);

/* Primer par del recorrido. NULL si el mapa está vacío. */
MapPair *map_first(Map *M);

/* Par siguiente del recorrido. NULL cuando no quedan. */
MapPair *map_next(Map *M);

/*
 * Solo en el mapa ordenado: el primer par con clave mayor o igual a key, o NULL
 * si no hay. Después, map_next sigue desde ese par.
 */
MapPair *map_upper_bound(Map *M, void *key);

/* Cantidad de pares del mapa. */
int map_size(Map *M);

/* Saca todos los pares y deja el mapa vacío. */
void map_clean(Map *M);

/* Libera el mapa. Las claves y los valores siguen siendo tuyos. */
void map_destroy(Map *M);

/* Funciones listas para usar con claves de tipo char * (cadenas). */
long hash_string(void *key);
int equal_string(void *a, void *b);
int lower_string(void *a, void *b);

/* Funciones listas para usar con claves de tipo int * (punteros a enteros). */
long hash_int(void *key);
int equal_int(void *a, void *b);
int lower_int(void *a, void *b);

#endif
