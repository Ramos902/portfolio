---
postId: 7
title: "6 meses usando Linux no dia a dia: reflexões sobre Fedora e GNOME"
description: "Relato sincero de 6 meses usando Fedora com GNOME."
date: 2026-12-22
tags: ["Linux", "Fedora", "GNOME", "Windows", "Docker", "Redes"]
---

Faz 6 meses que passei a usar Linux no dia a dia com **Fedora + GNOME**, e resolvi anotar como foi essa experiência até aqui e por que estou voltando para o Windows.

![Fastfetch do meu setup no Fedora 45 com GNOME](./assets/Post7/image.png)

![Meu rice no Fedora com GNOME](./assets/Post7/rice.png)

No começo foi algo realmente diferente, mas para melhor. O sistema é muito fluido, o GNOME tem uma interface limpa e tudo responde rápido. A adaptação visual foi bem tranquila, mas com o tempo os problemas específicos do meu setup e da minha rotina começaram a pesar.

## Resumo do meu setup no Fedora 45

| Item / Programa | Como foi no Fedora | O que eu fiz |
| :--- | :--- | :--- |
| **Acer NitroSense** | Sem suporte oficial | Usei o [Div-Acer-Manager-Max (DAMM)](https://github.com/PXDiv/Div-Acer-Manager-Max) com ajustes da [issue #209](https://github.com/PXDiv/Div-Acer-Manager-Max/issues/209) |
| **NVIDIA + Fortnite** | Pede driver assinado (Secure Boot) | Segui tutoriais de *Universal Blue* para assinar o driver no Fedora |
| **DaVinci Resolve** | Não consegui substituir | Mantive **dual boot** com Windows |
| **Parsec** | Sem a mesma praticidade | Troquei por **Apache Guacamole + RDP** ([tem tutorial aqui no blog](/blog/tutorial-montando-um-stack-de-acesso-remoto-self-hosted-com-guacamole-cloudflare-tunnel-e-gnome-remote-desktop)) |
| **Câmera do notebook** | Não funcionava no início | Só consegui configurar usando o **Antigravity CLI** |
| **Periféricos** (MCCHOSE V9 PRO, Ajazz a920, Delux m900 pro) | Funcionavam no básico | Faltou software para ajustar DPI, áudio e bateria |

## Contras (Drivers, NitroSense e jogos)

Os periféricos (fone MCCHOSE V9 PRO, teclado Ajazz a920 e mouse Delux m900 pro) nunca falharam no uso básico, mas senti falta de poder configurar as coisas neles. A câmera integrada do notebook também deu trabalho e só foi instalada com o Antigravity CLI.

O programa que mais fez falta mesmo foi o **Acer NitroSense**. Tentei usar o [Div-Acer-Manager-Max (DAMM)](https://github.com/PXDiv/Div-Acer-Manager-Max), mas ele ainda não funcionava direito para o meu computador. Acabei corrigindo algumas coisas que influenciavam nisso na [issue #209](https://github.com/PXDiv/Div-Acer-Manager-Max/issues/209) para conseguir usar como contorno, mas a experiência não foi legal. Só para conseguir ver a temperatura do processador e controlar as ventoinhas da GPU pelo DAMM foram mais dois dias de trabalho.

Na parte de programas, não consegui sair do **DaVinci Resolve**, então fiquei com o dual boot instalado para não travar minhas edições. Já no lugar do **Parsec**, montei uma contrapartida com [**Apache Guacamole + RDP**](/blog/tutorial-montando-um-stack-de-acesso-remoto-self-hosted-com-guacamole-cloudflare-tunnel-e-gnome-remote-desktop).

Nos jogos, alguns rodam até com mais fluidez do que no Windows, mas outros dão trabalho. Para jogar **Fortnite**, por exemplo, precisei de um driver assinado, o que originalmente não vem pronto no Fedora. Tive que seguir tutoriais para instalar os drivers NVIDIA no Fedora com Secure Boot (via Universal Blue, usando [este guia do Chris Titus Tech](https://christitus.com/play-fortnite-on-fedora-linux-with-eac-v2/) como referência), o que demorou bastante, mas pelo menos funcionou.

## Prós (Terminal, SSH, Docker e redes)

Onde eu realmente senti evolução foi no uso do **terminal**. Usei muito para conexões **SSH** e para hospedar serviços em containers **Docker**, além de perceber uma evolução boa com **Git e GitHub** e um controle bem melhor de **firewall, DNS e rede** em geral.

Mesmo gostando de fazer várias tarefas pelo terminal, coisas simples do dia a dia acabavam ficando mais demoradas. Copiar e colar um arquivo ou mover vários arquivos de lugar dá mais trabalho digitando comandos do que simplesmente arrastar e mover no Windows.

## Por que estou voltando para o Windows

Mesmo com tudo que aprendi, estou voltando para o Windows porque prefiro **estabilidade**.

Além do trabalho com jogos e drivers, começaram a aparecer outros gargalos que às vezes passavam despercebidos. Tive problemas com extensões do GNOME que geravam erros e simplesmente deslogavam minha sessão por causa de crashes, e também casos de balanceamento de recursos do computador, como a **Steam** puxando toda a internet sozinha e deixando o **Chrome** de lado.

Um dev pode usar qualquer distro Linux tranquilamente, e para jogar em títulos otimizados para Linux a fluidez até compensa. Linux é bom, e se todas as empresas se voltassem a criar e melhorar ferramentas para múltiplos sistemas, em vez de focar só em Mac e Windows, ele seria perfeito. Mas para o que eu preciso hoje, a estabilidade do Windows ainda fala mais alto.

No fim, o sistema em si não importa, o que importa é o que você faz com ele. Mesmo voltando para o Windows no meu computador principal, ainda vou manter meu servidor pessoal utilizando **Fedora Server**, porque é onde, sem sombra de dúvidas, ele se sai melhor.
