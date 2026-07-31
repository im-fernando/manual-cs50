---
title: dprintf
summary: escrever texto formatado em um descritor de arquivo
header: stdio.h
section: 3
seeAlso: [fprintf, vdprintf, 2/write, fdopen]
---

# @name

dprintf - escrever texto formatado em um descritor de arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int dprintf(int fd, string formato, ...);
```

# @description

Esta função funciona como [fprintf](man:fprintf), mas escreve direto em um descritor de arquivo — aquele número inteiro usado por [write](man:2/write) — em vez de um ponteiro `FILE`.

É prática quando você já tem um descritor em mãos e não quer envolvê-lo com [fdopen](man:fdopen).

# @return-value

Devolve quantos caracteres foram escritos, ou um valor negativo em caso de erro.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    dprintf(STDOUT_FILENO, "%i itens\n", 3);
}
```
