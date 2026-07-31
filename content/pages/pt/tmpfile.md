---
title: tmpfile
summary: criar um arquivo temporário que some sozinho
header: stdio.h
section: 3
seeAlso: [mkstemp, fopen, fclose]
---

# @name

tmpfile - criar um arquivo temporário que some sozinho

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
FILE *tmpfile(void);
```

# @description

Esta função cria um arquivo temporário, já aberto para leitura e escrita, que é apagado automaticamente quando o programa termina ou o arquivo é fechado.

É mais prático que [mkstemp](man:mkstemp) quando você não precisa saber o nome nem manter o arquivo depois.

# @return-value

Devolve o arquivo aberto, ou `NULL` se não for possível criá-lo.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *temporario = tmpfile();
    if (temporario == NULL)
    {
        return 1;
    }
    fputs("rascunho\n", temporario);
    rewind(temporario);

    char linha[32];
    fgets(linha, sizeof(linha), temporario);
    printf("%s", linha);
    fclose(temporario);
}
```
