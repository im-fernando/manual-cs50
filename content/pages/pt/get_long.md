---
title: get_long
summary: pedir um `long` para a pessoa usuária
header: cs50.h
section: 3
seeAlso: [get_char, get_double, get_float, get_int, get_string, printf]
---

# @name

get_long - pedir um `long` para a pessoa usuária

# @synopsis

## Arquivo de cabeçalho

```c
#include <cs50.h>
```

## Protótipo

```c
long get_long(string pergunta, ...);
```

# @description

Esta função mostra uma pergunta na tela e espera a pessoa digitar um número inteiro.
Use-a no lugar de [get_int](man:get_int) quando o número puder ser grande demais para
caber em um `int`, como o número de um cartão de crédito.

Enquanto o que for digitado não puder ser lido como um `long`, a pergunta é repetida.

A função espera pelo menos um argumento, `pergunta`. Se `pergunta` contiver códigos de
formatação, como em [printf](man:printf), a função aceita argumentos extras, um para cada
código de formatação.

# @return-value

Devolve o número digitado como um `long`.

Se não houver entrada nenhuma (só EOF, ou seja, fim de arquivo), devolve `LONG_MAX`.

# @example

```c
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    long cartao = get_long("Numero do cartao: ");
    printf("%li\n", cartao);
}
```
