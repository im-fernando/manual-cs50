---
title: get_double
summary: pedir um `double` para a pessoa usuária
header: cs50.h
section: 3
seeAlso: [get_char, get_float, get_int, get_long, get_string, printf]
---

# @name

get_double - pedir um `double` para a pessoa usuária

# @synopsis

## Arquivo de cabeçalho

```c
#include <cs50.h>
```

## Protótipo

```c
double get_double(string pergunta, ...);
```

# @description

Esta função mostra uma pergunta na tela e espera a pessoa digitar um número real, isto é,
um número que pode ter casas decimais.

Enquanto o que for digitado não puder ser lido como um `double`, a pergunta é repetida.

A função espera pelo menos um argumento, `pergunta`. Se `pergunta` contiver códigos de
formatação, como em [printf](man:printf), a função aceita argumentos extras, um para cada
código de formatação.

# @return-value

Devolve o número digitado como um `double`.

Se não houver entrada nenhuma (só EOF, ou seja, fim de arquivo), devolve `DBL_MAX`.

# @example

```c
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    double preco = get_double("Preco: ");
    printf("Com 10%% de desconto: %.2f\n", preco * 0.9);
}
```
