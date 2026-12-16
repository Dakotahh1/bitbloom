#include <stdlib.h>
#include <string.h>
#include "map.h"

/*
 * Dos estructuras detrás del mismo TDA:
 *   - map_create: tabla hash con sondeo lineal, borrado con marca y una
 *     capacidad prima que se agranda cuando la ocupación pasa del 70 %.
 *   - sorted_map_create: árbol AVL con puntero al padre para recorrerlo en orden.
 */
typedef struct TreeNode {
    MapPair *pair;
    struct TreeNode *left;
    struct TreeNode *right;
    struct TreeNode *parent;
    int height;
} TreeNode;

struct Map {
    int sorted;
    int size;
    /* Tabla hash. */
    long (*hash)(void *key);
    int (*is_equal)(void *a, void *b);
    MapPair **buckets;
    long capacity;
    long used; /* casillas ocupadas o marcadas como borradas */
    long current;
    /* Árbol AVL. */
    int (*lower_than)(void *a, void *b);
    TreeNode *root;
    TreeNode *cursor;
};

/* Marca de casilla borrada: la búsqueda sigue de largo y la inserción puede ocuparla. */
static MapPair DELETED;

static MapPair *new_pair(void *key, void *value) {
    MapPair *p = malloc(sizeof(MapPair));
    if (p == NULL) abort();
    p->key = key;
    p->value = value;
    return p;
}

static Map *new_map(void) {
    Map *M = calloc(1, sizeof(Map));
    if (M == NULL) abort();
    M->current = -1;
    return M;
}

/* ---------- Tabla hash ---------- */

static int is_prime(long n) {
    if (n < 2) return 0;
    for (long d = 2; d * d <= n; d++)
        if (n % d == 0) return 0;
    return 1;
}

static long next_prime(long n) {
    while (!is_prime(n)) n++;
    return n;
}

static long home(Map *M, void *key) {
    unsigned long h = (unsigned long) M->hash(key);
    return (long) (h % (unsigned long) M->capacity);
}

static int occupied(MapPair *p) {
    return p != NULL && p != &DELETED;
}

/* Índice de la casilla con esa clave, o -1 si no está. */
static long find_slot(Map *M, void *key) {
    long i = home(M, key);
    for (long probes = 0; probes < M->capacity; probes++) {
        MapPair *p = M->buckets[i];
        if (p == NULL) return -1;
        if (p != &DELETED && M->is_equal(p->key, key)) return i;
        i = (i + 1) % M->capacity;
    }
    return -1;
}

/* Deja el par en la primera casilla libre o borrada desde su posición. */
static void place(Map *M, MapPair *pair) {
    long i = home(M, pair->key);
    while (occupied(M->buckets[i])) i = (i + 1) % M->capacity;
    if (M->buckets[i] == NULL) M->used++;
    M->buckets[i] = pair;
}

static void rehash(Map *M, long capacity) {
    MapPair **old = M->buckets;
    long old_capacity = M->capacity;
    M->buckets = calloc((size_t) capacity, sizeof(MapPair *));
    if (M->buckets == NULL) abort();
    M->capacity = capacity;
    M->used = 0;
    M->current = -1;
    for (long i = 0; i < old_capacity; i++)
        if (occupied(old[i])) place(M, old[i]);
    free(old);
}

Map *map_create(long (*hash)(void *key), int (*is_equal)(void *a, void *b)) {
    Map *M = new_map();
    M->hash = hash;
    M->is_equal = is_equal;
    M->capacity = 17;
    M->buckets = calloc((size_t) M->capacity, sizeof(MapPair *));
    if (M->buckets == NULL) abort();
    return M;
}

static void hash_insert(Map *M, void *key, void *value) {
    if (find_slot(M, key) >= 0) return;
    if ((M->used + 1) * 10 > M->capacity * 7) {
        long want = ((long) M->size + 1) * 2;
        rehash(M, next_prime(want < 17 ? 17 : want));
    }
    place(M, new_pair(key, value));
    M->size++;
}

static MapPair *hash_remove(Map *M, void *key) {
    long i = find_slot(M, key);
    if (i < 0) return NULL;
    MapPair *p = M->buckets[i];
    M->buckets[i] = &DELETED;
    M->size--;
    return p;
}

static MapPair *hash_next(Map *M) {
    for (long i = M->current + 1; i < M->capacity; i++) {
        if (occupied(M->buckets[i])) {
            M->current = i;
            return M->buckets[i];
        }
    }
    M->current = M->capacity;
    return NULL;
}

/* ---------- Árbol AVL ---------- */

static int height(TreeNode *n) {
    return n != NULL ? n->height : 0;
}

static void update_height(TreeNode *n) {
    int l = height(n->left);
    int r = height(n->right);
    n->height = (l > r ? l : r) + 1;
}

/* Hace que el padre (o la raíz) apunte a fresh en vez de a old. */
static void set_child(Map *M, TreeNode *parent, TreeNode *old, TreeNode *fresh) {
    if (parent == NULL) M->root = fresh;
    else if (parent->left == old) parent->left = fresh;
    else parent->right = fresh;
}

static TreeNode *rotate_right(Map *M, TreeNode *y) {
    TreeNode *x = y->left;
    TreeNode *parent = y->parent;
    y->left = x->right;
    if (x->right != NULL) x->right->parent = y;
    x->right = y;
    y->parent = x;
    x->parent = parent;
    set_child(M, parent, y, x);
    update_height(y);
    update_height(x);
    return x;
}

static TreeNode *rotate_left(Map *M, TreeNode *y) {
    TreeNode *x = y->right;
    TreeNode *parent = y->parent;
    y->right = x->left;
    if (x->left != NULL) x->left->parent = y;
    x->left = y;
    y->parent = x;
    x->parent = parent;
    set_child(M, parent, y, x);
    update_height(y);
    update_height(x);
    return x;
}

/* Sube desde n hasta la raíz corrigiendo alturas y rotando donde se desequilibra. */
static void rebalance(Map *M, TreeNode *n) {
    while (n != NULL) {
        update_height(n);
        int balance = height(n->left) - height(n->right);
        if (balance > 1) {
            if (height(n->left->left) < height(n->left->right)) rotate_left(M, n->left);
            n = rotate_right(M, n);
        } else if (balance < -1) {
            if (height(n->right->right) < height(n->right->left)) rotate_right(M, n->right);
            n = rotate_left(M, n);
        }
        n = n->parent;
    }
}

static TreeNode *tree_find(Map *M, void *key) {
    TreeNode *n = M->root;
    while (n != NULL) {
        if (M->lower_than(key, n->pair->key)) n = n->left;
        else if (M->lower_than(n->pair->key, key)) n = n->right;
        else return n;
    }
    return NULL;
}

static TreeNode *tree_min(TreeNode *n) {
    while (n != NULL && n->left != NULL) n = n->left;
    return n;
}

static TreeNode *successor(TreeNode *n) {
    if (n->right != NULL) return tree_min(n->right);
    TreeNode *p = n->parent;
    while (p != NULL && n == p->right) {
        n = p;
        p = p->parent;
    }
    return p;
}

Map *sorted_map_create(int (*lower_than)(void *a, void *b)) {
    Map *M = new_map();
    M->sorted = 1;
    M->lower_than = lower_than;
    return M;
}

static void tree_insert(Map *M, void *key, void *value) {
    TreeNode *parent = NULL;
    TreeNode *n = M->root;
    int left = 0;
    while (n != NULL) {
        parent = n;
        if (M->lower_than(key, n->pair->key)) {
            n = n->left;
            left = 1;
        } else if (M->lower_than(n->pair->key, key)) {
            n = n->right;
            left = 0;
        } else {
            return;
        }
    }
    TreeNode *fresh = malloc(sizeof(TreeNode));
    if (fresh == NULL) abort();
    fresh->pair = new_pair(key, value);
    fresh->left = NULL;
    fresh->right = NULL;
    fresh->parent = parent;
    fresh->height = 1;
    if (parent == NULL) M->root = fresh;
    else if (left) parent->left = fresh;
    else parent->right = fresh;
    M->size++;
    rebalance(M, parent);
}

static MapPair *tree_remove(Map *M, void *key) {
    TreeNode *n = tree_find(M, key);
    if (n == NULL) return NULL;
    MapPair *pair = n->pair;
    TreeNode *start;
    if (n->left != NULL && n->right != NULL) {
        /* El sucesor (mínimo del subárbol derecho) toma el lugar de n. */
        TreeNode *s = tree_min(n->right);
        if (s->parent != n) {
            start = s->parent;
            s->parent->left = s->right;
            if (s->right != NULL) s->right->parent = s->parent;
            s->right = n->right;
            s->right->parent = s;
        } else {
            start = s;
        }
        s->left = n->left;
        s->left->parent = s;
        s->parent = n->parent;
        set_child(M, n->parent, n, s);
    } else {
        TreeNode *child = n->left != NULL ? n->left : n->right;
        if (child != NULL) child->parent = n->parent;
        set_child(M, n->parent, n, child);
        start = n->parent;
    }
    if (M->cursor == n) M->cursor = NULL;
    free(n);
    M->size--;
    rebalance(M, start);
    return pair;
}

static void free_tree(TreeNode *n) {
    if (n == NULL) return;
    free_tree(n->left);
    free_tree(n->right);
    free(n->pair);
    free(n);
}

/* ---------- Operaciones del TDA ---------- */

void map_insert(Map *M, void *key, void *value) {
    if (M == NULL) return;
    if (M->sorted) tree_insert(M, key, value);
    else hash_insert(M, key, value);
}

MapPair *map_search(Map *M, void *key) {
    if (M == NULL) return NULL;
    if (M->sorted) {
        TreeNode *n = tree_find(M, key);
        return n != NULL ? n->pair : NULL;
    }
    long i = find_slot(M, key);
    return i >= 0 ? M->buckets[i] : NULL;
}

MapPair *map_remove(Map *M, void *key) {
    if (M == NULL) return NULL;
    return M->sorted ? tree_remove(M, key) : hash_remove(M, key);
}

MapPair *map_first(Map *M) {
    if (M == NULL) return NULL;
    if (M->sorted) {
        M->cursor = tree_min(M->root);
        return M->cursor != NULL ? M->cursor->pair : NULL;
    }
    M->current = -1;
    return hash_next(M);
}

MapPair *map_next(Map *M) {
    if (M == NULL) return NULL;
    if (M->sorted) {
        if (M->cursor == NULL) return NULL;
        M->cursor = successor(M->cursor);
        return M->cursor != NULL ? M->cursor->pair : NULL;
    }
    return hash_next(M);
}

MapPair *map_upper_bound(Map *M, void *key) {
    if (M == NULL || !M->sorted) return NULL;
    TreeNode *n = M->root;
    TreeNode *best = NULL;
    while (n != NULL) {
        if (M->lower_than(n->pair->key, key)) {
            n = n->right;
        } else {
            best = n;
            n = n->left;
        }
    }
    M->cursor = best;
    return best != NULL ? best->pair : NULL;
}

int map_size(Map *M) {
    return M != NULL ? M->size : 0;
}

void map_clean(Map *M) {
    if (M == NULL) return;
    if (M->sorted) {
        free_tree(M->root);
        M->root = NULL;
        M->cursor = NULL;
    } else {
        for (long i = 0; i < M->capacity; i++) {
            if (occupied(M->buckets[i])) free(M->buckets[i]);
            M->buckets[i] = NULL;
        }
        M->used = 0;
        M->current = -1;
    }
    M->size = 0;
}

void map_destroy(Map *M) {
    if (M == NULL) return;
    map_clean(M);
    free(M->buckets);
    free(M);
}

/* ---------- Claves de uso común ---------- */

long hash_string(void *key) {
    unsigned long h = 5381;
    for (const unsigned char *s = key; *s != '\0'; s++) h = h * 33 + *s;
    return (long) (h >> 1);
}

int equal_string(void *a, void *b) {
    return strcmp(a, b) == 0;
}

int lower_string(void *a, void *b) {
    return strcmp(a, b) < 0;
}

long hash_int(void *key) {
    unsigned long x = (unsigned long) *(int *) key;
    return (long) ((x * 2654435761u) >> 1);
}

int equal_int(void *a, void *b) {
    return *(int *) a == *(int *) b;
}

int lower_int(void *a, void *b) {
    return *(int *) a < *(int *) b;
}
