---
title: mkdtemp
summary: criar uma pasta temporária com nome único
header: stdlib.h
section: 3
seeAlso: [mkstemp, 3/remove, 2/mkdir]
---

# @name

mkdtemp - criar uma pasta temporária com nome único

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
string mkdtemp(string modelo);
```

# @description

Esta função cria uma pasta com nome único e permissões restritas a quem a criou. É a irmã de [mkstemp](man:mkstemp), para quando você precisa de um lugar inteiro, e não de um arquivo só.

O `modelo` precisa terminar em exatamente seis letras `X` e estar em memória gravável. A pasta não some sozinha: apague-a quando terminar.

# @return-value

Devolve `modelo`, já com o nome definitivo, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char modelo[] = "/tmp/cs50XXXXXX";
    if (mkdtemp(modelo) == NULL)
    {
        perror("mkdtemp");
        return 1;
    }
    printf("pasta: %s\n", modelo);
}
```
