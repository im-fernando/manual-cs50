---
title: mkstemp
summary: criar um arquivo temporário com nome único
header: stdlib.h
section: 3
seeAlso: [3/tmpfile, 3/remove, 3/fopen]
---

# @name

mkstemp - criar um arquivo temporário com nome único

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
int mkstemp(string modelo);
```

# @description

Esta função cria um arquivo temporário com nome único e o abre para leitura e escrita.

O `modelo` precisa terminar em exatamente seis letras `X`, que a função substitui pelos caracteres que tornam o nome único — e, por isso, precisa estar em memória gravável, nunca em um texto literal.

Diferente de [tmpfile](man:3/tmpfile), o arquivo continua no disco depois: apague-o com [remove](man:3/remove) quando terminar.

# @return-value

Devolve o descritor do arquivo aberto, ou `-1` em caso de erro.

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
        perror("mkstemp");
        return 1;
    }
    printf("criado: %s\n", modelo);
    close(fd);
    remove(modelo);
}
```
