---
title: snprintf
summary: escrever texto formatado em uma `string`, com limite de tamanho
header: stdio.h
section: 3
seeAlso: [sprintf, printf, sscanf]
---

# @name

snprintf - escrever texto formatado em uma `string`, com limite de tamanho

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int snprintf(string destino, size_t tamanho, string formato, ...);
```

# @description

Esta função funciona como [sprintf](man:sprintf), mas nunca escreve mais que `tamanho` bytes em `destino`, contando o `\0` final. Se o texto não couber, ele é cortado — o que é bem melhor que invadir a memória vizinha.

Prefira sempre esta função a [sprintf](man:sprintf).

# @return-value

Devolve quantos caracteres **caberiam** no texto completo, sem contar o `\0`. Se esse número for maior ou igual a `tamanho`, o texto foi cortado.

# @example

```c
#include <stdio.h>

int main(void)
{
    char nome[16];
    snprintf(nome, sizeof(nome), "foto_%03i.jpg", 7);
    printf("%s\n", nome);
}
```
