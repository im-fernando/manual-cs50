---
title: feof
summary: verificar se o fim de um arquivo foi alcançado
header: stdio.h
section: 3
seeAlso: [fgetc, fgets, fread, rewind]
---

# @name

feof - verificar se o fim de um arquivo foi alcançado

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int feof(FILE *arquivo);
```

# @description

Esta função informa se uma leitura anterior já bateu no fim do `arquivo`.

Cuidado com a armadilha clássica: ela só fica verdadeira **depois** de uma leitura que falhou, e não antes. Por isso, `while (!feof(arquivo))` costuma processar o último item duas vezes. Prefira testar o retorno da própria leitura, como em `while (fgets(...) != NULL)`.

# @return-value

Devolve um valor diferente de zero se o fim do arquivo já foi alcançado, e `0` caso contrário.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("dados.txt", "r");
    if (arquivo == NULL)
    {
        return 1;
    }

    int c;
    while ((c = fgetc(arquivo)) != EOF)
    {
        putchar(c);
    }
    if (feof(arquivo))
    {
        printf("\nFim do arquivo.\n");
    }
    fclose(arquivo);
}
```
