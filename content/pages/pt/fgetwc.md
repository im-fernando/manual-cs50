---
title: fgetwc
summary: ler um caractere largo de um arquivo
header: stdio.h
section: 3
seeAlso: [fgetc, getwc, fputwc]
---

# @name

fgetwc - ler um caractere largo de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
wint_t fgetwc(FILE *arquivo);
```

# @description

Esta função lê o próximo caractere largo do `arquivo`, convertendo os bytes conforme o idioma configurado. É a versão de [fgetc](man:fgetc) para texto de qualquer alfabeto.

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
    wint_t c;
    while ((c = fgetwc(stdin)) != WEOF)
    {
        fputwc(c, stdout);
    }
}
```
