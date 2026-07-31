---
title: tmpnam
summary: inventar um nome de arquivo temporário (insegura)
header: stdio.h
section: 3
seeAlso: [3/mkstemp, tmpfile, tempnam]
---

# @name

tmpnam - inventar um nome de arquivo temporário (insegura)

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
string tmpnam(string destino);
```

# @description

Esta função devolve um nome de arquivo que não existia no momento da consulta.

O problema é justamente esse "no momento": entre a consulta e a criação do arquivo, outro programa pode criar um arquivo com o mesmo nome. Prefira [mkstemp](man:3/mkstemp), que consulta e cria em uma única operação, ou [tmpfile](man:tmpfile).

# @return-value

Devolve o nome gerado, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    // Prefira mkstemp:
    char modelo[] = "/tmp/cs50XXXXXX";
    int fd = mkstemp(modelo);
    printf("%s\n", modelo);
    close(fd);
    remove(modelo);
}
```
