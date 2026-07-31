---
title: vwprintf
summary: escrever texto largo na tela a partir de uma lista de argumentos
header: stdio.h
section: 3
seeAlso: [wprintf, vfwprintf, vprintf]
---

# @name

vwprintf - escrever texto largo na tela a partir de uma lista de argumentos

# @synopsis

## Arquivo de cabeçalho

```c
#include <wchar.h>
```

## Protótipo

```c
int vwprintf(const wchar_t *formato, va_list argumentos);
```

# @description

Esta função é a versão de [wprintf](man:wprintf) que recebe os argumentos empacotados em um `va_list`, de `stdarg.h`.

Caracteres largos (`wchar_t`) guardam um caractere de qualquer alfabeto em uma unidade só, em vez dos vários bytes que o UTF-8 usa. Para que a conversão funcione, chame `setlocale(LC_ALL, "")` no começo do programa. Um mesmo arquivo não pode misturar as duas formas: depois da primeira operação, ele fica preso ao modo escolhido.

# @return-value

Devolve quantos caracteres largos foram escritos, ou um valor negativo em caso de erro.

# @example

```c
#include <locale.h>
#include <stdarg.h>
#include <wchar.h>

void aviso(const wchar_t *formato, ...)
{
    va_list argumentos;
    va_start(argumentos, formato);
    vwprintf(formato, argumentos);
    va_end(argumentos);
}

int main(void)
{
    setlocale(LC_ALL, "");
    aviso(L"faltam %i itens\n", 2);
}
```
