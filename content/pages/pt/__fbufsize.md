---
title: __fbufsize
summary: descobrir o tamanho da área de acúmulo de um arquivo
header: stdio_ext.h
section: 3
seeAlso: [stdio_ext, setvbuf, fflush]
---

# @name

__fbufsize - descobrir o tamanho da área de acúmulo de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio_ext.h>
```

## Protótipo

```c
size_t __fbufsize(FILE *arquivo);
```

# @description

Esta função devolve quantos bytes cabem na área que o `arquivo` usa para acumular dados antes de gravar, definida por [setvbuf](man:setvbuf).

Esta função é da família de `stdio_ext.h`, que revela detalhes internos de um `FILE`. São ferramentas de quem escreve bibliotecas ou depura entrada e saída; em um programa comum, raramente fazem falta.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve o tamanho da área, em bytes.

# @example

```c
#include <stdio.h>
#include <stdio_ext.h>

int main(void)
{
    printf("ola");
    printf("\n%lu byte(s) pendentes\n", (unsigned long) __fpending(stdout));
}
```
