---
title: wprintf
summary: escrever texto largo formatado na tela
header: stdio.h
section: 3
seeAlso: [printf, fwprintf, swprintf]
---

# @name

wprintf - escrever texto largo formatado na tela

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
int wprintf(const wchar_t *formato, ...);
```

# @description

Esta função é a versão de [printf](man:printf) para caracteres largos: tanto o formato quanto a saída usam `wchar_t`. Os códigos de formatação são os mesmos, com `%ls` para uma `string` larga e `%lc` para um caractere largo.

Caracteres largos (`wchar_t`) guardam um caractere de qualquer alfabeto em uma unidade só, em vez dos vários bytes que o UTF-8 usa. Para que a conversão funcione, chame `setlocale(LC_ALL, "")` no começo do programa. Um mesmo arquivo não pode misturar as duas formas: depois da primeira operação, ele fica preso ao modo escolhido.

# @return-value

Devolve quantos caracteres largos foram escritos, ou um valor negativo em caso de erro.

# @example

```c
#include <locale.h>
#include <wchar.h>

int main(void)
{
    setlocale(LC_ALL, "");
    wprintf(L"olá, %ls\n", L"mundo");
}
```
