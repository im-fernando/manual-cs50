---
title: asprintf
summary: montar um texto formatado reservando a memória necessária
header: stdio.h
section: 3
seeAlso: [snprintf, vasprintf, sprintf]
---

# @name

asprintf - montar um texto formatado reservando a memória necessária

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int asprintf(char **destino, string formato, ...);
```

# @description

Esta função monta o texto como [printf](man:printf), mas reserva sozinha a memória do tamanho exato e guarda o endereço em `destino` — sem você precisar adivinhar o tamanho, como em [snprintf](man:snprintf).

Libere `destino` com [free](man:3/free) quando terminar.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve quantos caracteres foram escritos, ou `-1` em caso de erro (e aí `destino` fica indefinido).

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *mensagem;
    if (asprintf(&mensagem, "%s tem %i anos", "Ana", 20) == -1)
    {
        return 1;
    }
    printf("%s\n", mensagem);
    free(mensagem);
}
```
