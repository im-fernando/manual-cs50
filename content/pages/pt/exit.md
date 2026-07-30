---
title: exit
summary: encerrar o programa
header: stdlib.h
section: 3
seeAlso: [malloc, fclose]
---

# @name

exit - encerrar o programa

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdlib.h>
```

## Protótipo

```c
void exit(int status);
```

# @description

Esta função encerra o programa imediatamente, de onde quer que seja chamada, devolvendo `status` ao sistema operacional. Por convenção, `0` (ou `EXIT_SUCCESS`) significa sucesso e qualquer outro valor indica erro.

Antes de encerrar, os arquivos abertos são fechados e o que estava na fila para ser impresso é escrito de verdade.

# @return-value

Não devolve nada: o programa termina.

# @example

```c
#include <stdio.h>
#include <stdlib.h>

int main(int argc, string argv[])
{
    if (argc != 2)
    {
        printf("Uso: ./programa arquivo\n");
        exit(1);
    }
    printf("Lendo %s\n", argv[1]);
}
```
