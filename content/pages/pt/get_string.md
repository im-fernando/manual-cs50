---
title: get_string
summary: pedir uma `string` para a pessoa usuária
header: cs50.h
section: 3
seeAlso: [get_char, get_double, get_float, get_int, get_long, printf]
---

# @name

get_string - pedir uma `string` para a pessoa usuária

# @synopsis

## Arquivo de cabeçalho

```c
#include <cs50.h>
```

## Protótipo

```c
string get_string(string pergunta, ...);
```

# @description

Esta função mostra uma pergunta na tela e espera a pessoa digitar uma linha de texto,
devolvendo o que foi digitado como uma `string`.

A função espera pelo menos um argumento, `pergunta`. Se `pergunta` contiver códigos de
formatação, como em [printf](man:printf), a função aceita argumentos extras, um para cada
código de formatação.

O texto digitado é guardado na memória pela própria biblioteca do CS50, que libera essa
memória sozinha quando o programa termina. Ou seja, você não precisa chamar
[free](man:free) no resultado.

# @return-value

Devolve o que a pessoa digitou como uma `string`, sem a quebra de linha do final.

Se a pessoa apenas apertar Enter, o retorno é `""` (uma string vazia), não `NULL`.
Em caso de erro, ou se não houver entrada nenhuma (só EOF, ou seja, fim de arquivo),
devolve `NULL`.

# @example

```c
#include <cs50.h>
#include <stdio.h>

int main(void)
{
    string nome = get_string("Qual e o seu nome? ");
    printf("Ola, %s\n", nome);
}
```
