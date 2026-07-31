---
title: setvbuf
summary: escolher como um arquivo acumula dados antes de gravar
header: stdio.h
section: 3
seeAlso: [setbuf, setbuffer, setlinebuf, fflush]
---

# @name

setvbuf - escolher como um arquivo acumula dados antes de gravar

# @synopsis

## Arquivo de cabeçalho

```c
#include <stdio.h>
```

## Protótipo

```c
int setvbuf(FILE *arquivo, string area, int modo, size_t tamanho);
```

# @description

Esta função define como o `arquivo` acumula dados antes de entregá-los ao sistema. Os modos são:

| Modo | Comportamento |
| --- | --- |
| `_IOFBF` | acumula até encher (padrão em arquivos) |
| `_IOLBF` | entrega a cada quebra de linha (padrão no terminal) |
| `_IONBF` | não acumula nada |

Chame-a logo depois de abrir o arquivo e antes de qualquer leitura ou escrita. Passando `NULL` em `area`, a própria biblioteca reserva o espaço.

# @return-value

Devolve `0` em caso de sucesso, ou um valor diferente de zero em caso de erro.

# @example

```c
#include <stdio.h>

int main(void)
{
    setvbuf(stdout, NULL, _IONBF, 0);
    printf("aparece na hora");
    printf("\n");
}
```
