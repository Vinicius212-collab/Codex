# Rei da Praia CT Paulo II: Torneio Interno 12/12/2026 (Rio Soccer)

Site: https://claude.ai/artifact/QKjLHWNJkSpTneXwvs6kDd

Regras permanentes: a tabela de jogos (duplas e confrontos) é fixa e nunca muda. Só nomes e placares podem ser alterados, e só quando pedirem. Nada é zerado. Toda alteração fica anotada aqui, com backup em `backups/`.

- Formato: todos com todos (Whist 13).
  - 13 rodadas de 3 jogos, 39 jogos no total.
  - Em cada rodada, 1 atleta folga.
  - Cada atleta joga 12 jogos, faz dupla 1 vez com cada um e enfrenta cada um 2 vezes. Isso foi verificado.
  - Ninguém joga dois jogos seguidos.
- Tabelas anteriores: `backups/2026-12-07_v1_tabela-13-atletas.json` (a mesma usada agora) e `backups/2026-12-07_v2_tabela-12-atletas.json`.
- Jogos até 21. Final: 1º+3º contra 2º+4º.
- Tabela de jogos: `tabela-jogos-fixa.json`. Os números são POSIÇÕES (0 a 12), não atletas. O sorteio ao vivo grava em `slots` (no estado do site) qual atleta ocupa cada posição: `slots[posição] = índice do atleta na lista`.
- Depois de publicado, o sorteio não pode ser refeito: o botão some. Antes de publicar, "Descartar" desfaz.
- Atletas, na ordem dos índices 0 a 12:
  - Cauana
  - Amabili
  - Catia
  - Carol
  - Thiago
  - Mai
  - Hubner
  - Kauan
  - Hugo
  - João Victor
  - Poliana
  - Vinicius
  - Tainara
- Admins: quem tiver acesso de edição ao artefato. Vinicius (dono), Paulo e Tainara, via compartilhamento no claude.ai.

| Data/hora | Alteração | Backup |
|---|---|---|
| 07/12 12h40 | Site criado (versão 1), sem placares. Início 8:00, 17 min por jogo (editável). | backups/2026-12-07_v1_publicado-sem-placares.html |
| 07/12 | A pedido, Paulo saiu da lista (antes de qualquer jogo, sem placares). Ficaram 12 atletas, então a tabela foi refeita: 33 jogos, 11 por atleta, ninguém folga. Fim previsto ~17h20 com 17 min por jogo. | backups/2026-12-07_v2_sem-paulo-12-atletas.html |
| 07/12 | Layout: a seção Jogos passou para o topo, antes da Classificação. Tabela, nomes e placares não mudaram. | backups/2026-12-07_v3_jogos-primeiro.html |
| 07/12 | A pedido, Tainara entrou na lista (ainda sem jogos nem placares). Com 13 atletas, volta a tabela de 13 (a mesma da v1): 39 jogos, 12 por atleta, 1 folga por rodada. Fim previsto ~19h com 17 min por jogo. | backups/2026-12-07_v4_com-tainara-13-atletas.html |
| 07/12 | Sorteio ao vivo: as posições da tabela agora ficam "A sortear" até o organizador apertar **Sortear ao vivo** no modo organizador. O sorteio usa aleatoriedade criptográfica e tem animação. Ele só vale depois de clicar em Publicar. Antes do sorteio não dá para lançar placar. | backups/2026-12-07_v5_sorteio-ao-vivo.html |
| 07/12 | Domínio: torneio-ct-paulo.vercel.app/rei-da-praia (e /torneio-interno) passa a redirecionar para este site. O endereço principal continua indo para o Torneio CT Paulo. | (config em torneio-ct-paulo/vercel.json) |
| 07/12 | Modo organizador: dá para adicionar e remover atletas, mas só antes do sorteio e sem placares. Há tabelas prontas e verificadas para 12, 13, 16 e 17 atletas em `tabelas-por-numero-de-atletas.json`. A de 13 é a mesma de antes. Com outro número de atletas, o site não deixa publicar nem sortear. Depois do sorteio, só os nomes podem ser corrigidos. | backups/2026-12-07_v6_adicionar-atleta.html |
