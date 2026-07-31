---
title: unlocked_stdio
summary: visão geral das versões sem travamento das funções de entrada e saída
header: stdio.h
section: 3
seeAlso: [flockfile, funlockfile, getc_unlocked]
---

# @name

unlocked_stdio - visão geral das versões sem travamento das funções de entrada e saída

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
#include <stdio.h>
```

# @description

Esta é uma página de apresentação, não uma função: ela reúne as variantes terminadas em `_unlocked`.

Por padrão, cada operação em um `FILE` reserva o arquivo antes de mexer nele, para que duas linhas de execução não escrevam ao mesmo tempo. Essas variantes pulam essa reserva: ficam um pouco mais rápidas e deixam a responsabilidade com você, via [flockfile](man:flockfile).

Só valem a pena dentro de um trecho que já reservou o arquivo — tipicamente, um laço apertado lendo caractere a caractere. Em programas de uma linha de execução só, a diferença é pequena.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>

int main(void)
{
    flockfile(stdin);
    int c;
    while ((c = getc_unlocked(stdin)) != EOF)
    {
        putchar(c);
    }
    funlockfile(stdin);
}
```
