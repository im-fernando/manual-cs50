---
title: vprintf
summary: escrever na tela a partir de uma lista de argumentos
header: stdio.h
section: 3
seeAlso: [printf, vfprintf, vsnprintf]
---

# @name

vprintf - escrever na tela a partir de uma lista de argumentos

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int vprintf(string formato, va_list argumentos);
```

# @description

Esta função é a versão de [printf](man:printf) que recebe os argumentos empacotados em um `va_list`, de `stdarg.h`.

Use-a para repassar adiante os argumentos que a sua própria função recebeu com `...`. Depois de percorrer a lista, ela fica gasta: para usar de novo, refaça o `va_start`.

# @return-value

Devolve quantos caracteres foram escritos, ou um valor negativo em caso de erro.

# @example

```c
#include <stdarg.h>
#include <stdio.h>

void aviso(const char *formato, ...)
{
    va_list argumentos;
    va_start(argumentos, formato);
    printf("aviso: ");
    vprintf(formato, argumentos);
    va_end(argumentos);
}

int main(void)
{
    aviso("faltam %i itens\n", 2);
}
```
