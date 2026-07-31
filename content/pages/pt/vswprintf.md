---
title: vswprintf
summary: escrever texto largo em uma `string` a partir de uma lista de argumentos
header: stdio.h
section: 3
seeAlso: [swprintf, vwprintf, vsnprintf]
---

# @name

vswprintf - escrever texto largo em uma `string` a partir de uma lista de argumentos

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
int vswprintf(wchar_t *destino, size_t tamanho, const wchar_t *formato,
              va_list argumentos);
```

# @description

Esta função é a versão de [swprintf](man:swprintf) que recebe os argumentos empacotados em um `va_list`.

Caracteres largos (`wchar_t`) guardam um caractere de qualquer alfabeto em uma unidade só, em vez dos vários bytes que o UTF-8 usa. Para que a conversão funcione, chame `setlocale(LC_ALL, "")` no começo do programa. Um mesmo arquivo não pode misturar as duas formas: depois da primeira operação, ele fica preso ao modo escolhido.

# @return-value

Devolve quantos caracteres largos foram escritos, ou um valor negativo se o texto não coube.

# @example

```c
#include <locale.h>
#include <stdarg.h>
#include <wchar.h>

void montar(wchar_t *destino, size_t n, const wchar_t *formato, ...)
{
    va_list argumentos;
    va_start(argumentos, formato);
    vswprintf(destino, n, formato, argumentos);
    va_end(argumentos);
}

int main(void)
{
    setlocale(LC_ALL, "");
    wchar_t texto[32];
    montar(texto, 32, L"%i%%", 80);
    wprintf(L"%ls\n", texto);
}
```
