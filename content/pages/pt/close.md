---
title: close
summary: fechar um descritor de arquivo
header: unistd.h
section: 2
seeAlso: [2/read, 2/write, 3/fclose]
---

# @name

close - fechar um descritor de arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
int close(int fd);
```

# @description

Esta função libera o descritor `fd`, devolvendo ao sistema os recursos associados a ele. É o equivalente de [fclose](man:3/fclose) no nível mais baixo.

Um programa que abre descritores sem fechar acaba esbarrando no limite do sistema.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

int main(void)
{
    char modelo[] = "/tmp/cs50XXXXXX";
    int fd = mkstemp(modelo);
    if (fd == -1)
    {
        return 1;
    }
    close(fd);
    remove(modelo);
}
```
