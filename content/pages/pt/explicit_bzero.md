---
title: explicit_bzero
summary: zerar uma área da memória sem o compilador descartar a operação
header: strings.h
section: 3
seeAlso: [bzero, memset]
---

# @name

explicit_bzero - zerar uma área da memória sem o compilador descartar a operação

# @synopsis

## Arquivo de cabeçalho

```c
#include <strings.h>
```

## Protótipo

```c
void explicit_bzero(void *area, size_t n);
```

# @description

Esta função zera `n` bytes de `area` como [bzero](man:bzero), com uma garantia a mais: o compilador não tem permissão para remover a operação, mesmo que a área não vá ser lida depois.

Isso importa ao limpar senhas e chaves da memória, situação em que o otimizador costuma julgar a limpeza inútil e simplesmente apagá-la do programa gerado.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Não devolve nada.

# @example

```c
#include <string.h>
#include <strings.h>

int main(void)
{
    char senha[64];
    strcpy(senha, "segredo");
    // ... usa a senha ...
    explicit_bzero(senha, sizeof(senha));
}
```
