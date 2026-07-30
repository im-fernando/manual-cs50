---
title: fopen
summary: abrir um arquivo
header: stdio.h
section: 3
seeAlso: [fclose, fread, fwrite, fprintf, fscanf]
---

# @name

fopen - abrir um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
FILE *fopen(string caminho, string modo);
```

# @description

Esta função abre o arquivo em `caminho` e devolve um ponteiro que representa esse arquivo aberto, para ser usado nas demais funções de leitura e escrita.

Os modos mais comuns são:

| Modo | Significado |
| --- | --- |
| `"r"` | ler um arquivo existente |
| `"w"` | escrever, apagando o conteúdo anterior |
| `"a"` | escrever no final, mantendo o conteúdo |
| `"rb"`, `"wb"` | as mesmas coisas, para arquivos binários |

Todo arquivo aberto deve ser fechado com [fclose](man:fclose).

# @return-value

Devolve um ponteiro para o arquivo aberto, ou `NULL` se não for possível abri-lo (por exemplo, se o arquivo não existir). Verifique sempre.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("dados.txt", "r");
    if (arquivo == NULL)
    {
        printf("Nao consegui abrir o arquivo.\n");
        return 1;
    }
    fclose(arquivo);
}
```
