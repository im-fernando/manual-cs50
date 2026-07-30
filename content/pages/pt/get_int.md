---
title: get_int
summary: pedir um `int` para a pessoa usuária
header: cs50.h
section: 3
seeAlso: [get_char, get_double, get_float, get_long, get_string, printf]
---

# @name

get_int - pedir um `int` para a pessoa usuária

# @synopsis

## Arquivo de cabeçalho

```c
#include <cs50.h>
```

## Protótipo

```c
int get_int(string pergunta, ...);
```

# @description

Esta função mostra uma pergunta na tela e espera a pessoa digitar um número inteiro.

Enquanto o que for digitado não puder ser lido como um `int`, a pergunta é repetida.
Ou seja, a função só devolve o controle ao seu programa quando tiver mesmo um `int`.

A função espera pelo menos um argumento, `pergunta`. Se `pergunta` contiver códigos de
formatação, como em [printf](man:printf), a função aceita argumentos extras, um para cada
código de formatação.

# @return-value

Devolve o número digitado como um `int`.

Se não houver entrada nenhuma (só EOF, ou seja, fim de arquivo), devolve `INT_MAX`.

# @example

```c
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    int idade = get_int("Quantos anos voce tem? ");
    printf("No ano que vem voce tera %i\n", idade + 1);
}
```
