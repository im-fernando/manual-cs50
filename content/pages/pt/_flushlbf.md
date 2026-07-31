---
title: _flushlbf
summary: gravar tudo que está pendente nos arquivos de linha
header: stdio_ext.h
section: 3
seeAlso: [stdio_ext, setvbuf, fflush]
---

# @name

_flushlbf - gravar tudo que está pendente nos arquivos de linha

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio_ext.h>
```

## Protótipo

```c
void _flushlbf(void);
```

# @description

Esta função grava o conteúdo pendente de todos os arquivos configurados para entregar dados a cada linha, sem tocar nos demais. É uma versão mais cirúrgica de `fflush(NULL)`.

Esta função é da família de `stdio_ext.h`, que revela detalhes internos de um `FILE`. São ferramentas de quem escreve bibliotecas ou depura entrada e saída; em um programa comum, raramente fazem falta.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Não devolve nada.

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
