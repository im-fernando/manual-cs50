---
title: vsprintf
summary: escrever em uma `string` a partir de uma lista de argumentos
header: stdio.h
section: 3
seeAlso: [vsnprintf, sprintf, vasprintf]
---

# @name

vsprintf - escrever em uma `string` a partir de uma lista de argumentos

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int vsprintf(string destino, string formato, va_list argumentos);
```

# @description

Esta função é a versão de [sprintf](man:sprintf) que recebe os argumentos empacotados em um `va_list`.

Como `sprintf`, ela não conhece o tamanho de `destino` e pode escrever além dele: prefira [vsnprintf](man:vsnprintf).

# @return-value

Devolve quantos caracteres foram escritos, sem contar o `\0`, ou um valor negativo em caso de erro.

# @example

```c
#include <stdarg.h>
#include <stdio.h>

void montar(char *destino, const char *formato, ...)
{
    va_list argumentos;
    va_start(argumentos, formato);
    vsprintf(destino, formato, argumentos);
    va_end(argumentos);
}

int main(void)
{
    char texto[64];
    montar(texto, "%i%%", 80);
    printf("%s\n", texto);
}
```
