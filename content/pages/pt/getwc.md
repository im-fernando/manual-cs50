---
title: getwc
summary: ler um caractere largo de um arquivo
header: stdio.h
section: 3
seeAlso: [fgetwc, putwc, getc]
---

# @name

getwc - ler um caractere largo de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
wint_t getwc(FILE *arquivo);
```

# @description

Esta função lê o próximo caractere largo do `arquivo`, como [fgetwc](man:fgetwc). A diferença é que ela pode ser uma macro e, por isso, avaliar o argumento mais de uma vez — evite passar expressões com efeito colateral.

Caracteres largos (`wchar_t`) guardam um caractere de qualquer alfabeto em uma unidade só, em vez dos vários bytes que o UTF-8 usa. Para que a conversão funcione, chame `setlocale(LC_ALL, "")` no começo do programa. Um mesmo arquivo não pode misturar as duas formas: depois da primeira operação, ele fica preso ao modo escolhido.

# @return-value

Devolve o caractere lido, ou `WEOF` no fim do arquivo ou em caso de erro.

# @example

```c
#include <locale.h>
#include <stdio.h>
#include <wchar.h>

int main(void)
{
    setlocale(LC_ALL, "");
    wint_t c = getwc(stdin);
    if (c != WEOF)
    {
        putwc(c, stdout);
    }
}
```
