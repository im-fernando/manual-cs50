---
title: _Static_assert
summary: checar uma suposição durante a compilação (palavra-chave)
header: assert.h
section: 3
seeAlso: [static_assert, assert]
---

# @name

_Static_assert - checar uma suposição durante a compilação (palavra-chave)

# @synopsis

## Arquivo de cabeçalho

```c
#include <assert.h>
```

## Protótipo

```c
_Static_assert(expressao, mensagem);
```

# @description

Esta é a palavra-chave da linguagem que [static_assert](man:static_assert) apenas apelida — a macro existe para o nome ficar mais agradável de ler.

Em C23, a mensagem passou a ser opcional. Prefira escrever `static_assert` no seu código.

# @return-value

Não se aplica: ou o programa compila, ou não.

# @example

```c
#include <stdio.h>

_Static_assert(sizeof(long) >= 8, "este programa espera long de 8 bytes ou mais");

int main(void)
{
    printf("ok\n");
}
```
