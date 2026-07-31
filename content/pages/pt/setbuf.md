---
title: setbuf
summary: ligar ou desligar o acúmulo de dados de um arquivo
header: stdio.h
section: 3
seeAlso: [setvbuf, setbuffer, fflush]
---

# @name

setbuf - ligar ou desligar o acúmulo de dados de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
void setbuf(FILE *arquivo, string area);
```

# @description

Esta função é um atalho para [setvbuf](man:setvbuf): passando uma `area`, o arquivo acumula dados nela; passando `NULL`, deixa de acumular e escreve imediatamente.

A área precisa ter `BUFSIZ` bytes e continuar viva enquanto o arquivo estiver aberto.

# @return-value

Não devolve nada.

# @example

```c
#include <stdio.h>

int main(void)
{
    setbuf(stdout, NULL);
    printf("sem acumular\n");
}
```
