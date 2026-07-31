---
title: fread_unlocked
summary: ler bytes de um arquivo, sem travar
header: stdio.h
section: 3
seeAlso: [fread, flockfile, unlocked_stdio]
---

# @name

fread_unlocked - ler bytes de um arquivo, sem travar

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
size_t fread_unlocked(void *destino, size_t tamanho, size_t quantidade, FILE *arquivo);
```

# @description

Esta função faz exatamente o que [fread](man:fread) faz.

Esta é a variante sem travamento: ela pula a reserva do arquivo que a versão comum faz automaticamente a cada operação. A economia só compensa dentro de um laço apertado, e o trecho precisa estar protegido por [flockfile](man:flockfile) se o programa tiver mais de uma linha de execução.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve quantos blocos foram lidos de fato.

# @example

```c
#include <stdio.h>

int main(void)
{
    flockfile(stdin);
    int c;
    while ((c = getc_unlocked(stdin)) != EOF)
    {
        putchar_unlocked(c);
    }
    funlockfile(stdin);
}
```
