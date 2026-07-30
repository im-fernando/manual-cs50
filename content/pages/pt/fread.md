---
title: fread
summary: ler bytes de um arquivo
header: stdio.h
section: 3
seeAlso: [fwrite, fopen, fclose, malloc]
---

# @name

fread - ler bytes de um arquivo

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
size_t fread(void *destino, size_t tamanho, size_t quantidade, FILE *arquivo);
```

# @description

Esta função lê `quantidade` blocos de `tamanho` bytes cada do `arquivo` e os copia para `destino`. Diferente de [fscanf](man:fscanf), ela não interpreta o conteúdo: copia os bytes como estão, o que é justamente o que você quer ao trabalhar com imagens e outros arquivos binários.

`destino` precisa ter espaço para `tamanho * quantidade` bytes.

# @return-value

Devolve quantos blocos foram lidos de fato. Um número menor que `quantidade` indica fim do arquivo ou erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *entrada = fopen("imagem.bmp", "rb");
    if (entrada == NULL)
    {
        return 1;
    }

    unsigned char bloco[512];
    size_t lidos = fread(bloco, 1, sizeof(bloco), entrada);
    printf("%lu bytes lidos\n", lidos);
    fclose(entrada);
}
```
