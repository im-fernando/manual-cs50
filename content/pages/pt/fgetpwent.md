---
title: fgetpwent
summary: ler a próxima entrada de um arquivo de usuários
header: pwd.h
section: 3
seeAlso: [fgetgrent, putpwent, fopen]
---

# @name

fgetpwent - ler a próxima entrada de um arquivo de usuários

# @synopsis

## Arquivo de cabeçalho

```c
#include <pwd.h>
```

## Protótipo

```c
struct passwd *fgetpwent(FILE *arquivo);
```

# @description

Esta função lê a próxima linha de um arquivo no formato de `/etc/passwd` e a devolve separada em campos: nome, identificador, pasta pessoal e interpretador de comandos.

A memória é reaproveitada a cada chamada: copie o que precisar guardar.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para a entrada lida, ou `NULL` quando o arquivo acaba ou ocorre erro.

# @example

```c
#include <pwd.h>
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("/etc/passwd", "r");
    if (arquivo == NULL)
    {
        return 1;
    }

    struct passwd *usuario;
    while ((usuario = fgetpwent(arquivo)) != NULL)
    {
        printf("%s\n", usuario->pw_name);
    }
    fclose(arquivo);
}
```
