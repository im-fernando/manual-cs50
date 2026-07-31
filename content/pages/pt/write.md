---
title: write
summary: escrever bytes em um descritor de arquivo
header: unistd.h
section: 2
seeAlso: [2/read, 2/close, 3/fwrite]
---

# @name

write - escrever bytes em um descritor de arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
ssize_t write(int fd, const void *origem, size_t n);
```

# @description

Esta função escreve até `n` bytes de `origem` no descritor `fd`. É a contrapartida de [read](man:2/read) e o nível mais baixo de escrita.

Como ela pode escrever menos bytes que o pedido, um código cuidadoso repete a chamada até dar conta de tudo.

# @return-value

Devolve quantos bytes foram escritos, ou `-1` em caso de erro.

# @example

```c
#include <string.h>
#include <unistd.h>

int main(void)
{
    char *mensagem = "ola, mundo\n";
    write(STDOUT_FILENO, mensagem, strlen(mensagem));
}
```
