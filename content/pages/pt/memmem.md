---
title: memmem
summary: procurar uma sequência de bytes dentro de outra
header: string.h
section: 3
seeAlso: [strstr, memchr, memcmp]
---

# @name

memmem - procurar uma sequência de bytes dentro de outra

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
void *memmem(const void *palheiro, size_t tamanhoPalheiro,
             const void *agulha, size_t tamanhoAgulha);
```

# @description

Esta função procura a sequência `agulha` dentro de `palheiro`. É o equivalente de [strstr](man:strstr) para dados binários: nenhum dos dois lados precisa terminar em `\0`.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para o começo da ocorrência encontrada, ou `NULL` se a sequência não aparecer.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char dados[] = {0x00, 0xff, 0x42, 0x13};
    char alvo[] = {0x42, 0x13};
    void *achado = memmem(dados, sizeof(dados), alvo, sizeof(alvo));
    printf("%s\n", achado != NULL ? "achou" : "nao achou");
}
```
