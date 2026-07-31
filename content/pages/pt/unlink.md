---
title: unlink
summary: apagar um arquivo
header: unistd.h
section: 2
seeAlso: [3/remove, 2/access, 3/perror]
---

# @name

unlink - apagar um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
int unlink(string caminho);
```

# @description

Esta função apaga o arquivo em `caminho`. É o que [remove](man:3/remove) faz por baixo dos panos, com a diferença de que `remove` também sabe apagar pastas vazias.

Não há como desfazer: use com cuidado.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro, registrando o motivo em `errno`.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    if (unlink("temporario.txt") == -1)
    {
        perror("temporario.txt");
        return 1;
    }
    printf("Apagado.\n");
}
```
