#include <stdlib.h>
#include "stack.h"

/* Lista enlazada simple: el tope es el primer nodo, así push y pop son O(1). */
typedef struct StackNode {
    void *data;
    struct StackNode *below;
} StackNode;

struct Stack {
    StackNode *top;
    int size;
};

Stack *stack_create(void) {
    Stack *S = malloc(sizeof(Stack));
    if (S == NULL) abort();
    S->top = NULL;
    S->size = 0;
    return S;
}

void stack_push(Stack *S, void *data) {
    if (S == NULL) return;
    StackNode *n = malloc(sizeof(StackNode));
    if (n == NULL) abort();
    n->data = data;
    n->below = S->top;
    S->top = n;
    S->size++;
}

void *stack_top(Stack *S) {
    if (S == NULL || S->top == NULL) return NULL;
    return S->top->data;
}

void *stack_pop(Stack *S) {
    if (S == NULL || S->top == NULL) return NULL;
    StackNode *n = S->top;
    void *data = n->data;
    S->top = n->below;
    free(n);
    S->size--;
    return data;
}

int stack_size(Stack *S) {
    return S != NULL ? S->size : 0;
}

void stack_clean(Stack *S) {
    if (S == NULL) return;
    while (S->top != NULL) stack_pop(S);
}

void stack_destroy(Stack *S) {
    if (S == NULL) return;
    stack_clean(S);
    free(S);
}
