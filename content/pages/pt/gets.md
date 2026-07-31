---
title: gets
summary: ler uma linha inteira sem limite de tamanho (perigosa, removida do padrão)
header: stdio.h
section: 3
seeAlso: [fgets, getline, 3/get_string]
---

# @name

gets - ler uma linha inteira sem limite de tamanho (perigosa, removida do padrão)

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
string gets(string destino);
```

# @description

Esta função lê uma linha da entrada padrão e a guarda em `destino`.

**Não use.** Ela não recebe o tamanho de `destino` e, portanto, não tem como parar: uma linha maior que o espaço reservado escreve por cima do que vier depois na memória. Essa é a falha que ficou famosa como "estouro de buffer", e por isso a função foi removida do C11.

No lugar dela, use [fgets](man:fgets), que recebe o tamanho, ou [getline](man:getline), que reserva a memória sozinha.

# @return-value

Devolve `destino` em caso de sucesso, ou `NULL` no fim da entrada ou em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    // Não use gets; prefira fgets:
    char linha[64];
    if (fgets(linha, sizeof(linha), stdin) != NULL)
    {
        printf("%s", linha);
    }
}
```
