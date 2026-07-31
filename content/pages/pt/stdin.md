---
title: stdin
summary: a entrada padrão do programa
header: stdio.h
section: 3
seeAlso: [stdout, stderr, fgets, scanf]
---

# @name

stdin - a entrada padrão do programa

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
extern FILE *stdin;
```

# @description

Este é um `FILE` sempre aberto, não uma função: representa de onde o programa lê por padrão — o que você digita no terminal ou o que chega por um redirecionamento como `./programa < dados.txt`.

Funções como [scanf](man:scanf) e [getchar](man:getchar) leem daqui sem que você precise mencioná-lo; já [fgets](man:fgets) e [fscanf](man:fscanf) o recebem explicitamente.

# @return-value

Não se aplica.

# @example

```c
#include <stdio.h>

int main(void)
{
    char linha[64];
    if (fgets(linha, sizeof(linha), stdin) != NULL)
    {
        printf("%s", linha);
    }
}
```
