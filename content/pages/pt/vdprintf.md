---
title: vdprintf
summary: escrever em um descritor de arquivo a partir de uma lista de argumentos
header: stdio.h
section: 3
seeAlso: [dprintf, vfprintf, 2/write]
---

# @name

vdprintf - escrever em um descritor de arquivo a partir de uma lista de argumentos

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int vdprintf(int fd, string formato, va_list argumentos);
```

# @description

Esta função é a versão de [dprintf](man:dprintf) que recebe os argumentos empacotados em um `va_list`, de `stdarg.h`.

# @return-value

Devolve quantos caracteres foram escritos, ou um valor negativo em caso de erro.

# @example

```c
#include <stdarg.h>
#include <stdio.h>
#include <unistd.h>

void avisar(const char *formato, ...)
{
    va_list argumentos;
    va_start(argumentos, formato);
    vdprintf(STDERR_FILENO, formato, argumentos);
    va_end(argumentos);
}

int main(void)
{
    avisar("falhou: %s\n", "sem memoria");
}
```
