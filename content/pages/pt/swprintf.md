---
title: swprintf
summary: escrever texto largo formatado em uma `string` larga
header: stdio.h
section: 3
seeAlso: [snprintf, wprintf, vswprintf]
---

# @name

swprintf - escrever texto largo formatado em uma `string` larga

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
int swprintf(wchar_t *destino, size_t tamanho, const wchar_t *formato, ...);
```

# @description

Esta função é a versão de [snprintf](man:snprintf) para caracteres largos: escreve no máximo `tamanho` caracteres em `destino`, contando o terminador.

Caracteres largos (`wchar_t`) guardam um caractere de qualquer alfabeto em uma unidade só, em vez dos vários bytes que o UTF-8 usa. Para que a conversão funcione, chame `setlocale(LC_ALL, "")` no começo do programa. Um mesmo arquivo não pode misturar as duas formas: depois da primeira operação, ele fica preso ao modo escolhido.

# @return-value

Devolve quantos caracteres largos foram escritos, sem contar o terminador, ou um valor negativo se o texto não coube.

# @example

```c
#include <locale.h>
#include <wchar.h>

int main(void)
{
    setlocale(LC_ALL, "");
    wchar_t texto[32];
    swprintf(texto, 32, L"%ls tem %i anos", L"Ana", 20);
    wprintf(L"%ls\n", texto);
}
```
