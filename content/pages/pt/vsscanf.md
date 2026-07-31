---
title: vsscanf
summary: ler de uma `string` a partir de uma lista de argumentos
header: stdio.h
section: 3
seeAlso: [sscanf, vscanf, vfscanf]
---

# @name

vsscanf - ler de uma `string` a partir de uma lista de argumentos

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int vsscanf(string origem, string formato, va_list argumentos);
```

# @description

Esta função é a versão de [sscanf](man:sscanf) que recebe os endereços de destino empacotados em um `va_list`.

# @return-value

Devolve quantos valores foram lidos, ou `EOF` se nada pôde ser lido.

# @example

```c
#include <stdarg.h>
#include <stdio.h>

int extrair(const char *texto, const char *formato, ...)
{
    va_list argumentos;
    va_start(argumentos, formato);
    int lidos = vsscanf(texto, formato, argumentos);
    va_end(argumentos);
    return lidos;
}

int main(void)
{
    int dia, mes;
    extrair("25/12", "%i/%i", &dia, &mes);
    printf("%i %i\n", dia, mes);
}
```
