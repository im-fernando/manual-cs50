---
title: putc
summary: escrever um caractere em um arquivo
header: stdio.h
section: 3
seeAlso: [fputc, getc, putchar]
---

# @name

putc - escrever um caractere em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int putc(int c, FILE *arquivo);
```

# @description

Esta função escreve o caractere `c` no `arquivo`, como [fputc](man:fputc), podendo ser implementada como macro. Pelo mesmo motivo, evite passar como argumento uma expressão com efeito colateral.

# @return-value

Devolve o caractere escrito, ou `EOF` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    putc('!', stdout);
    putc('\n', stdout);
}
```
