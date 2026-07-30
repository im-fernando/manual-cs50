---
title: sprintf
summary: escrever texto formatado em uma `string`
header: stdio.h
section: 3
seeAlso: [printf, fprintf]
---

# @name

sprintf - escrever texto formatado em uma `string`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int sprintf(string destino, string formato, ...);
```

# @description

Esta função funciona como [printf](man:printf), mas em vez de escrever na tela, guarda o texto formatado em `destino`.

Cuidado: `destino` precisa ter espaço para o texto inteiro mais o `\0` final. Como é difícil prever esse tamanho, prefira `snprintf`, que recebe o tamanho máximo e nunca escreve além dele.

# @return-value

Devolve quantos caracteres foram escritos, sem contar o `\0` final, ou um valor negativo em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    char nome[32];
    sprintf(nome, "foto_%03i.jpg", 7);
    printf("%s\n", nome);
}
```
