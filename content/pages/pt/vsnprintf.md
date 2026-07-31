---
title: vsnprintf
summary: escrever texto formatado em uma `string` a partir de uma lista de argumentos
header: stdio.h
section: 3
seeAlso: [snprintf, sprintf, printf]
---

# @name

vsnprintf - escrever texto formatado em uma `string` a partir de uma lista de argumentos

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int vsnprintf(string destino, size_t tamanho, string formato, va_list argumentos);
```

# @description

Esta função é a versão de [snprintf](man:snprintf) que recebe os argumentos já empacotados em um `va_list`, do cabeçalho `stdarg.h`.

Serve para você escrever suas próprias funções com número variável de argumentos — uma de registro de mensagens, por exemplo — repassando adiante o que recebeu.

# @return-value

Devolve quantos caracteres caberiam no texto completo, sem contar o `\0`. Se esse número for maior ou igual a `tamanho`, o texto foi cortado.

# @example

```c
#include <stdarg.h>
#include <stdio.h>

void registrar(const char *formato, ...)
{
    char mensagem[256];
    va_list argumentos;
    va_start(argumentos, formato);
    vsnprintf(mensagem, sizeof(mensagem), formato, argumentos);
    va_end(argumentos);
    printf("[log] %s\n", mensagem);
}

int main(void)
{
    registrar("processados %i itens", 42);
}
```
