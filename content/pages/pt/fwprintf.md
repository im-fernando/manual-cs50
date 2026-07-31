---
title: fwprintf
summary: escrever texto largo formatado em um arquivo
header: stdio.h
section: 3
seeAlso: [fprintf, wprintf, vfwprintf]
---

# @name

fwprintf - escrever texto largo formatado em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
int fwprintf(FILE *arquivo, const wchar_t *formato, ...);
```

# @description

Esta função é a versão de [fprintf](man:fprintf) para caracteres largos.

Caracteres largos (`wchar_t`) guardam um caractere de qualquer alfabeto em uma unidade só, em vez dos vários bytes que o UTF-8 usa. Para que a conversão funcione, chame `setlocale(LC_ALL, "")` no começo do programa. Um mesmo arquivo não pode misturar as duas formas: depois da primeira operação, ele fica preso ao modo escolhido.

# @return-value

Devolve quantos caracteres largos foram escritos, ou um valor negativo em caso de erro.

# @example

```c
#include <locale.h>
#include <stdio.h>
#include <wchar.h>

int main(void)
{
    setlocale(LC_ALL, "");
    fwprintf(stdout, L"%ls\n", L"olá");
}
```
