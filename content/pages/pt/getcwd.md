---
title: getcwd
summary: descobrir a pasta atual do programa
header: unistd.h
section: 3
seeAlso: [2/access, 3/perror]
---

# @name

getcwd - descobrir a pasta atual do programa

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
string getcwd(string destino, size_t tamanho);
```

# @description

Esta função escreve em `destino` o caminho completo da pasta em que o programa está sendo executado, sem passar de `tamanho` bytes.

# @return-value

Devolve `destino` em caso de sucesso, ou `NULL` se o caminho não couber ou ocorrer outro erro.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    char pasta[512];
    if (getcwd(pasta, sizeof(pasta)) == NULL)
    {
        perror("getcwd");
        return 1;
    }
    printf("%s\n", pasta);
}
```
