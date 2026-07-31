---
title: rawmemchr
summary: procurar um byte sem limite de busca
header: string.h
section: 3
seeAlso: [memchr, memrchr, strchrnul]
---

# @name

rawmemchr - procurar um byte sem limite de busca

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
void *rawmemchr(const void *area, int c);
```

# @description

Esta função procura o byte `c` a partir de `area`, sem receber um limite de quantos bytes examinar. Use-a apenas quando tiver certeza de que `c` existe: sem essa garantia, a busca invade memória alheia e o programa quebra.

Na dúvida, prefira [memchr](man:memchr), que recebe o limite.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para o byte encontrado.

# @example

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char texto[] = "ola, mundo";
    char *virgula = rawmemchr(texto, ',');
    printf("%s\n", virgula);
}
```
