---
title: popen
summary: executar um comando e conversar com ele por um `FILE`
header: stdio.h
section: 3
seeAlso: [pclose, 3/system, fgets]
---

# @name

popen - executar um comando e conversar com ele por um `FILE`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
FILE *popen(string comando, string modo);
```

# @description

Esta função executa `comando` no interpretador do sistema e devolve um `FILE` ligado à entrada ou à saída dele, conforme o `modo` seja `"w"` ou `"r"`.

Com `"r"`, você lê o que o comando imprime, como se fosse um arquivo. Feche sempre com [pclose](man:pclose), nunca com [fclose](man:fclose).

Nunca monte o comando com texto vindo de quem usa o programa.

# @return-value

Devolve o `FILE` criado, ou `NULL` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *saida = popen("date", "r");
    if (saida == NULL)
    {
        return 1;
    }

    char linha[128];
    while (fgets(linha, sizeof(linha), saida) != NULL)
    {
        printf("%s", linha);
    }
    pclose(saida);
}
```
