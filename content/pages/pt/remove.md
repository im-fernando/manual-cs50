---
title: remove
summary: apagar um arquivo
header: stdio.h
section: 3
seeAlso: [fopen, fclose, perror]
---

# @name

remove - apagar um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int remove(string caminho);
```

# @description

Esta função apaga o arquivo em `caminho`. Não há como desfazer: use com cuidado.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro (por exemplo, se o arquivo não existir ou faltar permissão).

# @example

```c
#include <stdio.h>

int main(void)
{
    if (remove("temporario.txt") != 0)
    {
        perror("temporario.txt");
        return 1;
    }
    printf("Apagado.\n");
}
```
