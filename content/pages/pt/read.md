---
title: read
summary: ler bytes de um descritor de arquivo
header: unistd.h
section: 2
seeAlso: [2/write, 2/close, 3/fread]
---

# @name

read - ler bytes de um descritor de arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
ssize_t read(int fd, void *destino, size_t n);
```

# @description

Esta função lê até `n` bytes do descritor `fd` e os guarda em `destino`.

É o nível mais baixo de leitura: descritores são números inteiros, não ponteiros `FILE`, e não há a fila de espera em memória que [fread](man:3/fread) usa. No CS50, o normal é ficar com as funções de `stdio.h`; esta aparece quando se conversa direto com o sistema operacional.

Uma leitura pode devolver menos bytes que o pedido sem que isso seja erro.

# @return-value

Devolve quantos bytes foram lidos, `0` no fim do arquivo, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    char buffer[64];
    ssize_t lidos = read(STDIN_FILENO, buffer, sizeof(buffer) - 1);
    if (lidos > 0)
    {
        buffer[lidos] = '\0';
        printf("li: %s", buffer);
    }
}
```
