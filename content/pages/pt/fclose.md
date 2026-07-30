---
title: fclose
summary: fechar um arquivo
header: stdio.h
section: 3
seeAlso: [fopen, fwrite, fprintf]
---

# @name

fclose - fechar um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fclose(FILE *arquivo);
```

# @description

Esta função fecha um arquivo aberto com [fopen](man:fopen) e garante que tudo o que estava esperando para ser gravado seja realmente escrito em disco.

Feche cada arquivo assim que terminar de usá-lo. Programas que abrem muitos arquivos sem fechar acabam ficando sem recursos.

# @return-value

Devolve `0` em caso de sucesso, ou `EOF` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("saida.txt", "w");
    if (arquivo == NULL)
    {
        return 1;
    }
    fprintf(arquivo, "ola, mundo\n");
    fclose(arquivo);
}
```
