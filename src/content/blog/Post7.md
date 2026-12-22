---
postId: 7
title: "6 meses usando Linux no dia a dia: reflexões sobre Fedora e GNOME"
description: "Relato pessoal de 6 meses usando Fedora com GNOME: Prós e contras da minha experiencia"
date: 2026-12-22
tags: ["Linux", "Fedora", "GNOME", "Docker", "Redes"]
---

Faz 6 meses que passei a usar Linux no dia a dia com **Fedora + GNOME**, e resolvi anotar um pouco do que foi essa experiência até aqui.

![Fastfetch do meu setup no Fedora 45 com GNOME](./assets/Post7/image.png)

No começo foi algo realmente diferente, mas para melhor. O sistema é muito fluido, o GNOME tem uma interface limpa e tudo responde rápido. A adaptação visual e de uso geral foi bem tranquila, o que acabou me dando dor de cabeça mesmo foram coisas mais específicas da minha rotina.

## Drivers, jogos e programas do dia a dia

Os principais problemas que enfrentei foram com **drivers**, **jogos** e alguns programas que eu já usava diariamente no Windows, principalmente o **Parsec** e o **DaVinci Resolve**.

Não foi nada que me fizesse desistir, mas exigiu procurar alternativas. No lugar do Parsec, por exemplo, acabei montando uma contrapartida com **Apache Guacamole + RDP** (inclusive já postei um tutorial disso aqui no blog). Para edição de vídeo, fui testando outros editores até achar opções que funcionassem bem no meu setup sem tanta complicação. Drivers NVIDIA e de outros periféricos do meu setup não funcionaram bem ou nem chegaram a funcionar, Fone MCCHOSE V9 PRO (não há driver), Teclado Ajazz a920 (não há driver), Câmera integrada do notebook (somente com Antigravity CLI instalou), Mouse Delux m900 pro (não há driver).

## O terminal no dia a dia: rápido para umas coisas, lento para outras

Outro ponto forte desses 6 meses foi o quanto melhorei usando o **terminal**. Fazer várias tarefas direto por linha de comando virou algo natural e me deu muito mais agilidade em boa parte do trabalho.

Só que também percebi o outro lado disso. O que passou a ser ótimo no terminal, para algumas tarefas simples acabou ficando mais demorado. Copiar e colar um arquivo, ou mover vários arquivos de um lado para o outro, muitas vezes dá mais trabalho digitando comando do que simplesmente arrastar e mover no Windows. Hoje eu tento não forçar a barra: uso o terminal onde ele realmente ajuda, e o gerenciador de arquivos quando é mais prático.

## Docker, firewall, DNS e rede

Onde eu senti mais evolução técnica foi no controle do próprio ambiente. Usando Linux todo dia, aprendi bastante sobre como gerenciar ambientes e **containers Docker** para hospedar serviços, além de ter um controle bem melhor sobre configurações de **firewall, DNS e rede** em geral.

São coisas que antes eu até mexia, mas que no Linux ficaram muito mais diretas de configurar, testar e resolver quando dá algum problema.

No geral, esses 6 meses valeram bastante a pena. Ainda tem seus perrengues de vez em quando com compatibilidade ou algum programa específico, mas o ganho de controle sobre o sistema e o aprendizado no dia a dia compensaram muito a troca.

## Por que estou voltando para o Windows

Mesmo com tudo que aprendi, estou voltando para o Windows porque prefiro **estabilidade** no uso diário.

Além do trabalho extra com jogos e programas específicos, problemas de **balanceamento de recursos** do computador acabaram sendo recorrentes. Um exemplo claro é a **Steam** puxando toda a internet sozinha e deixando o **Chrome** de lado, entre outros casos parecidos que vão cansando no dia a dia.

Não considero esses 6 meses tempo perdido, muito pelo contrário: o aprendizado com terminal, Docker e redes vai comigo. Mas, para a minha rotina hoje, a estabilidade e a praticidade do Windows ainda falam mais alto.
