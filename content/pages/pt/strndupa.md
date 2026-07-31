---
title: strndupa
summary: copiar parte de uma `string` usando a memória da própria função
header: string.h
section: 3
seeAlso: [strdupa, strndup]
---

# @name

strndupa - copiar parte de uma `string` usando a memória da própria função

# @synopsis

## Arquivo de cabeçalho

```c
#include <string.h>
```

## Protótipo

```c
string strndupa(string s, size_t n);
```

# @description

Esta macro é a versão de [strdupa](man:strdupa) que copia no máximo `n` caracteres, sempre terminando em `\0`. Valem as mesmas ressalvas: a memória vive na pilha, não deve ser liberada e não sobrevive ao fim da função.

Esta função é uma extensão do GNU: não faz parte do C padrão e pode não existir em outros sistemas.

# @return-value

Devolve um ponteiro para a cópia.

# @example

```c
#include <stdio.h>
#include <string.h>

void mostrar(const char *texto)
{
    printf("%s\n", strndupa(texto, 3));
}

int main(void)
{
    mostrar("abracadabra");
}
```
