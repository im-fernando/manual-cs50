---
title: access
summary: verificar se um arquivo existe ou pode ser acessado
header: unistd.h
section: 2
seeAlso: [3/fopen, 2/unlink, 3/perror]
---

# @name

access - verificar se um arquivo existe ou pode ser acessado

# @synopsis

## Arquivo de cabeçalho

```c
#include <unistd.h>
```

## Protótipo

```c
int access(string caminho, int modo);
```

# @description

Esta função verifica se o arquivo em `caminho` existe e se o programa tem determinada permissão sobre ele.

O `modo` é um destes valores, que podem ser combinados com `|`:

| Modo | Pergunta |
| --- | --- |
| `F_OK` | o arquivo existe? |
| `R_OK` | dá para ler? |
| `W_OK` | dá para escrever? |
| `X_OK` | dá para executar? |

Entre verificar e usar o arquivo, a situação pode mudar; por isso, na prática, costuma ser mais confiável simplesmente tentar abri-lo com [fopen](man:3/fopen) e tratar a falha.

# @return-value

Devolve `0` se a permissão existir, ou `-1` caso contrário, registrando o motivo em `errno`.

# @example

```c
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    if (access("dados.txt", F_OK) == 0)
    {
        printf("O arquivo existe.\n");
    }
}
```
