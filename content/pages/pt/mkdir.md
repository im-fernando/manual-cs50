---
title: mkdir
summary: criar uma pasta
header: sys/stat.h
section: 2
seeAlso: [2/stat, 2/chdir, 3/perror]
---

# @name

mkdir - criar uma pasta

# @synopsis

## Arquivo de cabeçalho

```c
#include <sys/stat.h>
```

## Protótipo

```c
int mkdir(string caminho, mode_t permissoes);
```

# @description

Esta função cria uma pasta em `caminho`.

As `permissoes` são escritas em octal, como `0755`, que dá permissão total a quem criou e apenas leitura e entrada aos demais. O valor ainda é filtrado pela máscara do sistema.

A pasta que contém `caminho` já precisa existir: esta função não cria uma árvore inteira de uma vez.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro, registrando o motivo em `errno`.

# @example

```c
#include <stdio.h>
#include <sys/stat.h>

int main(void)
{
    if (mkdir("saida", 0755) == -1)
    {
        perror("mkdir");
        return 1;
    }
    printf("pasta criada\n");
}
```
