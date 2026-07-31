---
title: strerror
summary: descrever um código de erro em palavras
header: string.h
section: 3
seeAlso: [perror, fopen]
---

# @name

strerror - descrever um código de erro em palavras

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strerror(int erro);
```

# @description

Esta função traduz um código de erro, como o valor de `errno`, para uma frase legível. Serve para mostrar por que uma chamada como [fopen](man:fopen) falhou.

O texto vem no idioma configurado no sistema.

# @return-value

Devolve a descrição do erro. Não libere esse ponteiro: a memória é da própria biblioteca.

# @example

```c
#include <errno.h>
#include <stdio.h>
#include <string.h>

int main(void)
{
    FILE *arquivo = fopen("nao-existe.txt", "r");
    if (arquivo == NULL)
    {
        printf("Falhou: %s\n", strerror(errno));
        return 1;
    }
    fclose(arquivo);
}
```
