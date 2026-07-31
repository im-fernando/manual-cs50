---
title: stderr
summary: a saída de erros do programa
header: stdio.h
section: 3
seeAlso: [stdout, stdin, 3/perror, fprintf]
---

# @name

stderr - a saída de erros do programa

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
extern FILE *stderr;
```

# @description

Este é um `FILE` sempre aberto, não uma função: é o canal reservado a mensagens de erro.

Ele é separado de [stdout](man:stdout) justamente para que, ao redirecionar a saída de um programa para um arquivo, os erros continuem aparecendo na tela. Além disso, ele não acumula: a mensagem sai na hora.

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>

int main(void)
{
    fprintf(stderr, "erro: arquivo nao encontrado\n");
    return 1;
}
```
