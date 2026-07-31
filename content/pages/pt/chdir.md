---
title: chdir
summary: mudar a pasta atual do programa
header: unistd.h
section: 2
seeAlso: [3/getcwd, 2/mkdir, 3/perror]
---

# @name

chdir - mudar a pasta atual do programa

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
int chdir(string caminho);
```

# @description

Esta função muda a pasta em que o programa está trabalhando, de modo que caminhos relativos passem a partir dali.

A mudança vale só para o programa: o terminal de onde você o chamou continua onde estava.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro, registrando o motivo em `errno`.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    if (chdir("/tmp") == -1)
    {
        perror("chdir");
        return 1;
    }

    char pasta[512];
    printf("%s\n", getcwd(pasta, sizeof(pasta)));
}
```
