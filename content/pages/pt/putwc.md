---
title: putwc
summary: escrever um caractere largo em um arquivo
header: stdio.h
section: 3
seeAlso: [fputwc, getwc, putc]
---

# @name

putwc - escrever um caractere largo em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
wint_t putwc(wchar_t c, FILE *arquivo);
```

# @description

Esta função escreve o caractere largo `c` no `arquivo`, como [fputwc](man:fputwc), podendo ser uma macro — então evite argumentos com efeito colateral.

Caracteres largos (`wchar_t`) guardam um caractere de qualquer alfabeto em uma unidade só, em vez dos vários bytes que o UTF-8 usa. Para que a conversão funcione, chame `setlocale(LC_ALL, "")` no começo do programa. Um mesmo arquivo não pode misturar as duas formas: depois da primeira operação, ele fica preso ao modo escolhido.

# @return-value

Devolve o caractere escrito, ou `WEOF` em caso de erro.

# @example

```c
#include <locale.h>
#include <stdio.h>
#include <wchar.h>

int main(void)
{
    setlocale(LC_ALL, "");
    putwc(L'á', stdout);
    putwc(L'\n', stdout);
}
```
