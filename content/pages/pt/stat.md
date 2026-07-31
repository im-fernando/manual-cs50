---
title: stat
summary: obter informações sobre um arquivo
header: sys/stat.h
section: 2
seeAlso: [2/mkdir, 2/access, 3/fseek]
---

# @name

stat - obter informações sobre um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <sys/stat.h>
```

## Protótipo

```c
int stat(string caminho, struct stat *informacoes);
```

# @description

Esta função preenche `informacoes` com dados sobre o arquivo em `caminho`: tamanho em bytes (`st_size`), permissões e tipo (`st_mode`), data da última modificação (`st_mtime`), entre outros.

É o jeito direto de descobrir o tamanho de um arquivo sem abri-lo e ir até o fim com [fseek](man:3/fseek). As macros `S_ISDIR` e `S_ISREG` dizem se o caminho é uma pasta ou um arquivo comum.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro, registrando o motivo em `errno`.

# @example

```c
#include <stdio.h>
#include <sys/stat.h>

int main(void)
{
    struct stat informacoes;
    if (stat("dados.txt", &informacoes) == -1)
    {
        perror("stat");
        return 1;
    }
    printf("%li bytes\n", (long) informacoes.st_size);
}
```
