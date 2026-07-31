---
title: pclose
summary: fechar um `FILE` aberto com `popen`
header: stdio.h
section: 3
seeAlso: [popen, 3/system, fclose]
---

# @name

pclose - fechar um `FILE` aberto com `popen`

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int pclose(FILE *arquivo);
```

# @description

Esta função fecha o canal criado por [popen](man:popen) e espera o comando terminar. Usar [fclose](man:fclose) no lugar dela deixa o processo do comando pendurado.

# @return-value

Devolve o código de saída do comando, ou `-1` em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    FILE *saida = popen("echo ola", "r");
    if (saida == NULL)
    {
        return 1;
    }

    char linha[64];
    fgets(linha, sizeof(linha), saida);
    printf("%s", linha);
    printf("codigo: %i\n", pclose(saida));
}
```
