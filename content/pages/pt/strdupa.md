---
title: strdupa
summary: copiar uma `string` usando a memória da própria função
header: string.h
section: 3
seeAlso: [strdup, strndupa, 3/malloc]
---

# @name

strdupa - copiar uma `string` usando a memória da própria função

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strdupa(string s);
```

# @description

Esta macro copia `s` como [strdup](man:strdup), mas reserva o espaço na pilha, dentro da função que a chamou, em vez de no monte.

Duas consequências: a cópia é liberada sozinha quando a função termina — não chame [free](man:3/free) nela — e some junto com a função, então não devolva esse ponteiro. Com textos grandes, ela pode estourar a pilha.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para a cópia.

# @example

```c
#include <stdio.h>
#include <string.h>

void mostrar(const char *texto)
{
    char *copia = strdupa(texto);
    copia[0] = '#';
    printf("%s\n", copia);
}

int main(void)
{
    mostrar("ola");
}
```
