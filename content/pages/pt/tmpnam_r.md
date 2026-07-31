---
title: tmpnam_r
summary: inventar um nome de arquivo temporário em uma área sua (insegura)
header: stdio.h
section: 3
seeAlso: [tmpnam, 3/mkstemp, tmpfile]
---

# @name

tmpnam_r - inventar um nome de arquivo temporário em uma área sua (insegura)

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
string tmpnam_r(string destino);
```

# @description

Esta função funciona como [tmpnam](man:tmpnam), mas exige que você forneça a área `destino`, em vez de usar memória interna da biblioteca — o que a torna segura entre várias linhas de execução, mas **não** resolve a corrida entre consultar o nome e criar o arquivo.

Continue preferindo [mkstemp](man:3/mkstemp).

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve `destino`, ou `NULL` se `destino` for `NULL` ou ocorrer erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    char nome[L_tmpnam];
    if (tmpnam_r(nome) != NULL)
    {
        printf("%s\n", nome);
    }
}
```
