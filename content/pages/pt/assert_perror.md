---
title: assert_perror
summary: checar um código de erro e explicar a falha
header: assert.h
section: 3
seeAlso: [assert, 3/strerror, 3/perror]
---

# @name

assert_perror - checar um código de erro e explicar a falha

# @synopsis

## Arquivo de cabeçalho

```c
#include <assert.h>
```

## Protótipo

```c
void assert_perror(int erro);
```

# @description

Esta macro checa se `erro` é zero. Se não for, ela interrompe o programa mostrando o arquivo, a linha e a descrição correspondente àquele código — como faria [strerror](man:3/strerror).

Foi pensada para funções que devolvem o código de erro diretamente, em vez de usar `errno`. Assim como [assert](man:assert), some do programa quando se compila com `-DNDEBUG`, então não use para tratar erros esperados.

Esta macro é uma extensão do GNU.

# @return-value

Não devolve nada.

# @example

```c
#include <assert.h>
#include <errno.h>
#include <stdio.h>

int main(void)
{
    FILE *arquivo = fopen("/tmp/teste.txt", "w");
    assert_perror(arquivo == NULL ? errno : 0);
    fclose(arquivo);
}
```
