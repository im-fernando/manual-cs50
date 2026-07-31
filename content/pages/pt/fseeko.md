---
title: fseeko
summary: mudar a posição em um arquivo, com suporte a arquivos grandes
header: stdio.h
section: 3
seeAlso: [fseek, ftello, ftell]
---

# @name

fseeko - mudar a posição em um arquivo, com suporte a arquivos grandes

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int fseeko(FILE *arquivo, off_t deslocamento, int origem);
```

# @description

Esta função faz o mesmo que [fseek](man:fseek), mas recebe o deslocamento como `off_t`, um tipo que dá conta de arquivos maiores que 2 GB mesmo em sistemas de 32 bits.

# @return-value

Devolve `0` em caso de sucesso, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("grande.bin", "rb");
    if (arquivo == NULL)
    {
        return 1;
    }
    fseeko(arquivo, 0, SEEK_END);
    printf("%lli bytes\n", (long long) ftello(arquivo));
    fclose(arquivo);
}
```
