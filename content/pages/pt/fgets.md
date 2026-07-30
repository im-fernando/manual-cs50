---
title: fgets
summary: ler uma linha de um arquivo
header: stdio.h
section: 3
seeAlso: [fscanf, fopen, get_string]
---

# @name

fgets - ler uma linha de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
string fgets(string destino, int tamanho, FILE *arquivo);
```

# @description

Esta função lê uma linha do `arquivo` e a guarda em `destino`, incluindo a quebra de linha, se houver. Ela lê no máximo `tamanho - 1` caracteres, reservando espaço para o `\0`, e por isso é uma forma segura de ler texto.

Para ler o que a pessoa digita, passe `stdin` como `arquivo` — mas, no CS50, [get_string](man:get_string) é mais prático.

# @return-value

Devolve `destino` em caso de sucesso, ou `NULL` ao chegar ao fim do arquivo sem ler nada ou em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("texto.txt", "r");
    if (arquivo == NULL)
    {
        return 1;
    }

    char linha[256];
    while (fgets(linha, sizeof(linha), arquivo) != NULL)
    {
        printf("%s", linha);
    }
    fclose(arquivo);
}
```
