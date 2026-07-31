---
title: signal
summary: reagir a um sinal enviado ao programa
header: signal.h
section: 2
seeAlso: [3/exit, 3/abort]
---

# @name

signal - reagir a um sinal enviado ao programa

# @synopsis

## Arquivo de cabeçalho

```c
#include <signal.h>
```

## Protótipo

```c
void (*signal(int sinal, void (*tratador)(int)))(int);
```

# @description

Esta função registra o que fazer quando o programa receber determinado `sinal` — por exemplo `SIGINT`, o que chega quando alguém aperta Ctrl-C.

O `tratador` é uma função sua que recebe o número do sinal. Também dá para passar `SIG_IGN`, para ignorar o sinal, ou `SIG_DFL`, para voltar ao comportamento padrão.

Dentro de um tratador, faça o mínimo possível: nem toda função pode ser chamada com segurança nesse contexto.

# @return-value

Devolve o tratador anterior, ou `SIG_ERR` em caso de erro.

# @example

```c
#include <signal.h>
#include <stdio.h>
#include <unistd.h>

volatile sig_atomic_t parar = 0;

void aoInterromper(int sinal)
{
    parar = 1;
}

int main(void)
{
    signal(SIGINT, aoInterromper);
    while (!parar)
    {
        sleep(1);
    }
    printf("ate mais\n");
}
```
