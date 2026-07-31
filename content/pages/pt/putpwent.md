---
title: putpwent
summary: escrever uma entrada de usuário em um arquivo
header: pwd.h
section: 3
seeAlso: [fgetpwent, fgetgrent]
---

# @name

putpwent - escrever uma entrada de usuário em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <pwd.h>
```

## Protótipo

```c
int putpwent(const struct passwd *usuario, FILE *arquivo);
```

# @description

Esta função escreve os dados de `usuario` no `arquivo`, no mesmo formato de `/etc/passwd`. É a contrapartida de [fgetpwent](man:fgetpwent).

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#include <pwd.h>
#include <stdio.h>

int main(void)
{
    struct passwd *usuario = getpwuid(getuid());
    if (usuario != NULL)
    {
        putpwent(usuario, stdout);
    }
}
```
