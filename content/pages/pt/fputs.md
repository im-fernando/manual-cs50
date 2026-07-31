---
title: fputs
summary: escrever uma `string` em um arquivo
header: stdio.h
section: 3
seeAlso: [puts, fputc, fprintf, fgets]
---

# @name

fputs - escrever uma `string` em um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fputs(string s, FILE *arquivo);
```

# @description

Esta função escreve `s` no `arquivo`, sem acrescentar quebra de linha — diferente de [puts](man:puts), que escreve na tela e quebra a linha.

# @return-value

Devolve um número não negativo em caso de sucesso, ou `EOF` em caso de erro.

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
    fputs("primeira linha\n", arquivo);
    fclose(arquivo);
}
```
