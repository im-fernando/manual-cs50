---
title: vasprintf
summary: montar um texto formatado, a partir de uma lista de argumentos, reservando a memória
header: stdio.h
section: 3
seeAlso: [asprintf, vsnprintf, vprintf]
---

# @name

vasprintf - montar um texto formatado, a partir de uma lista de argumentos, reservando a memória

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int vasprintf(char **destino, string formato, va_list argumentos);
```

# @description

Esta função é a versão de [asprintf](man:asprintf) que recebe os argumentos já empacotados em um `va_list`, de `stdarg.h`. Serve para escrever suas próprias funções de formatação com número variável de argumentos.

Libere `destino` com [free](man:3/free).

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve quantos caracteres foram escritos, ou `-1` em caso de erro.

# @example

```c
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>

void registrar(const char *formato, ...)
{
    char *mensagem;
    va_list argumentos;
    va_start(argumentos, formato);
    vasprintf(&mensagem, formato, argumentos);
    va_end(argumentos);
    printf("[log] %s\n", mensagem);
    free(mensagem);
}

int main(void)
{
    registrar("%i itens", 3);
}
```
