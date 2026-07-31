---
title: tempnam
summary: inventar um nome de arquivo temporário em uma pasta escolhida (insegura)
header: stdio.h
section: 3
seeAlso: [tmpnam, 3/mkstemp, tmpfile]
---

# @name

tempnam - inventar um nome de arquivo temporário em uma pasta escolhida (insegura)

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
string tempnam(string pasta, string prefixo);
```

# @description

Esta função devolve um nome de arquivo inédito dentro de `pasta`, começando por `prefixo`. A memória devolvida é sua: libere com [free](man:3/free).

Carrega o mesmo problema de [tmpnam](man:tmpnam) — o nome pode ser tomado antes de você criar o arquivo. Prefira [mkstemp](man:3/mkstemp).

# @return-value

Devolve o nome gerado, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *nome = tempnam("/tmp", "cs50");
    if (nome != NULL)
    {
        printf("%s\n", nome);
        free(nome);
    }
}
```
