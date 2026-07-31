---
title: static_assert
summary: checar uma suposição durante a compilação
header: assert.h
section: 3
seeAlso: [assert, _Static_assert, assert_perror]
---

# @name

static_assert - checar uma suposição durante a compilação

# @synopsis

## Arquivo de cabeçalho

```c
#include <assert.h>
```

## Protótipo

```c
static_assert(expressao, mensagem);
```

# @description

Esta macro checa uma condição **na hora de compilar**, e não durante a execução como [assert](man:assert). Se a condição for falsa, o compilador para e mostra a `mensagem`.

A expressão precisa ser calculável em tempo de compilação — tipicamente algo sobre tamanhos, como garantir que um `int` tem os 4 bytes que o seu formato de arquivo pressupõe.

Como a checagem não sobra no programa gerado, ela não custa nada em desempenho.

# @return-value

Não se aplica: ou o programa compila, ou não.

# @example

```c
#include <assert.h>
#include <stdio.h>

static_assert(sizeof(int) == 4, "este programa espera int de 4 bytes");

int main(void)
{
    printf("ok\n");
}
```
