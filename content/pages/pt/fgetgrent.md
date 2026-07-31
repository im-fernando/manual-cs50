---
title: fgetgrent
summary: ler a próxima entrada de um arquivo de grupos
header: grp.h
section: 3
seeAlso: [fgetpwent, putpwent, fopen]
---

# @name

fgetgrent - ler a próxima entrada de um arquivo de grupos

# @synopsis

## Arquivo de cabeçalho

```c
#include <grp.h>
```

## Protótipo

```c
struct group *fgetgrent(FILE *arquivo);
```

# @description

Esta função lê a próxima linha de um arquivo no formato de `/etc/group` e a devolve separada em campos: nome do grupo, identificador e lista de participantes.

A memória é reaproveitada a cada chamada.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para a entrada lida, ou `NULL` quando o arquivo acaba ou ocorre erro.

# @example

```c
#include <grp.h>
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("/etc/group", "r");
    if (arquivo == NULL)
    {
        return 1;
    }

    struct group *grupo;
    while ((grupo = fgetgrent(arquivo)) != NULL)
    {
        printf("%s\n", grupo->gr_name);
    }
    fclose(arquivo);
}
```
