---
title: getopt
summary: ler as opções da linha de comando
header: unistd.h
section: 3
seeAlso: [3/printf, 3/exit]
---

# @name

getopt - ler as opções da linha de comando

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
int getopt(int argc, char *const argv[], string opcoes);
```

# @description

Esta função percorre os argumentos do programa e devolve, uma por vez, cada opção de uma letra que aparecer.

A `string` `opcoes` lista as letras aceitas; uma letra seguida de dois-pontos indica que aquela opção exige um valor, que chega em `optarg`. Ao final, `optind` marca a posição do primeiro argumento que não é opção.

Chame-a em um laço até que devolva `-1`.

# @return-value

Devolve a letra da opção lida, `-1` quando acabam as opções, ou `?` diante de uma opção desconhecida.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(int argc, char *argv[])
{
    int opcao;
    while ((opcao = getopt(argc, argv, "vn:")) != -1)
    {
        if (opcao == 'v')
        {
            printf("modo detalhado\n");
        }
        else if (opcao == 'n')
        {
            printf("n = %s\n", optarg);
        }
    }
}
```
