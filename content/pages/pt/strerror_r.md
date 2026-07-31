---
title: strerror_r
summary: descrever um código de erro em uma área sua
header: string.h
section: 3
seeAlso: [strerror, strerror_l, 3/perror]
---

# @name

strerror_r - descrever um código de erro em uma área sua

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
int strerror_r(int erro, string destino, size_t tamanho);
```

# @description

Esta função escreve em `destino` a descrição do código `erro`, em vez de devolver um ponteiro para memória da biblioteca, como faz [strerror](man:strerror).

É a escolha certa em programas com várias linhas de execução, em que o texto de `strerror` poderia ser sobrescrito por outra delas no meio do caminho.

Atenção: existem duas versões dela, uma do padrão POSIX e outra do GNU, com retornos diferentes. Qual vale depende das macros definidas antes dos `#include`.

# @return-value

Na versão POSIX, devolve `0` em caso de sucesso ou um código de erro. Na versão GNU, devolve um ponteiro para a descrição, que pode ou não ser `destino`.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char mensagem[128];
    strerror_r(2, mensagem, sizeof(mensagem));
    printf("%s\n", mensagem);
}
```
