---
title: __fsetlocking
summary: escolher quem cuida do travamento de um arquivo
header: stdio_ext.h
section: 3
seeAlso: [stdio_ext, setvbuf, fflush]
---

# @name

__fsetlocking - escolher quem cuida do travamento de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio_ext.h>
```

## Protótipo

```c
int __fsetlocking(FILE *arquivo, int tipo);
```

# @description

Esta função define se a biblioteca continua reservando o `arquivo` sozinha a cada operação (`FSETLOCKING_INTERNAL`) ou se essa responsabilidade passa a ser sua (`FSETLOCKING_BYCALLER`), via [flockfile](man:flockfile). Passando `FSETLOCKING_QUERY`, ela apenas informa o estado atual.

Esta função é da família de `stdio_ext.h`, que revela detalhes internos de um `FILE`. São ferramentas de quem escreve bibliotecas ou depura entrada e saída; em um programa comum, raramente fazem falta.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve o tipo de travamento que estava em vigor antes da chamada.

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
