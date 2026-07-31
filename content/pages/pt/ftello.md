---
title: ftello
summary: descobrir a posição em um arquivo, com suporte a arquivos grandes
header: stdio.h
section: 3
seeAlso: [ftell, fseeko, fseek]
---

# @name

ftello - descobrir a posição em um arquivo, com suporte a arquivos grandes

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
off_t ftello(FILE *arquivo);
```

# @description

Esta função faz o mesmo que [ftell](man:ftell), mas devolve a posição como `off_t`, próprio para arquivos muito grandes.

# @return-value

Devolve a posição atual, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("dados.bin", "rb");
    if (arquivo == NULL)
    {
        return 1;
    }
    printf("%lli\n", (long long) ftello(arquivo));
    fclose(arquivo);
}
```
