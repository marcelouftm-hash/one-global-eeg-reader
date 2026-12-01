# One Global EEG Reader (beta)

Leitor de eletroencefalograma que roda no navegador, sem instalação e sem login. Funciona em Mac, Windows e Linux, em qualquer computador com navegador atualizado.

Nasceu porque os softwares de EEG que usamos no Brasil não têm versão para Mac. Foi feito por um neurologista sem formação em programação, com ajuda de inteligência artificial. **Não há intenção de monetizar.** É de colega para colega.

**Abrir o leitor:** use o link do GitHub Pages deste repositório, ou baixe o arquivo `index.html` e abra no navegador.

**App para Mac e Windows:** baixe o `.dmg` ou o `.exe` na seção *Releases* (à direita). Na primeira vez, no Mac: botão direito no app → Abrir → Abrir.

## O que faz

- Abre exames do **BW/Neurovirtual** direto do arquivo original (`.eeg`), com eventos e montagem (pasta `_ScoringData`)
- Abre exames do **Natus NeuroWorks/XLTEK** (abra a pasta inteira do exame: `.erd`, `.etc`, `.stc`, `.snc`, `.ent`, `.eeg`). A leitura do Natus foi escrita pela [Corticalis](https://github.com/Corticalis/eeg_one_reader) (AGPL-3.0) e trazida para cá com crédito
- Abre exames do **Neuromap/Neurotec** direto do arquivo original (`.EX0`, com eventos `.evt`, fases `.fas`, dados do paciente `.xml` e épocas do mapa `.fft`) e arquivos **EDF/EDF+**
- Montagens: dupla banana, transversal, referenciais, auricular e média comum, mais montagens próprias e importação do arquivo de montagens do Neuromap (`MONTG*.DAT`)
- Sensibilidade, velocidade, filtros e notch
- Medida de duração, amplitude pico a pico e frequência dominante sobre a onda
- Anotações no traçado, salvas por exame no navegador
- Gravação de telas e geração de PDF com laudo, mapeamento e telas
- Mapeamento no método do Neuromap: referência auricular (A1+A2)/2, épocas de 2 s e 6 bandas (Delta 0,5–3,5; Teta 4–7,5; Alfa 8–12,5; Beta1 13–19,5; Beta2 20–25,5; Beta3 26–31,5 Hz), em amplitude absoluta (µV) e relativa (%), mais histograma geral
- **Remover canal com artefato:** clique no nome do canal; os outros ocupam o espaço. Trocar de montagem e voltar restaura todos
- **Anonimizar:** exporta cópia do exame sem nome, nascimento e cadastro, em três formatos:
  - EDF+ (abre em qualquer leitor de EEG);
  - HTML com o leitor e o exame dentro (dois cliques e abre);
  - **caso para estudo**: só visualização (montagens, filtros, sensibilidade, eventos), sem laudo nem mapa, adaptado ao celular e que abre direto no WhatsApp, inclusive no iPhone
- Compressão sem perda: um exame de rotina de 15–20 min vira um arquivo de cerca de 9–11 MB
- **Processamento 100% local:** o exame não sai do computador

## Atalhos

| Tecla | Ação |
|---|---|
| ← → | página anterior / próxima |
| ⌘← / ⌘→ (ou Home / End) | início / fim do exame |
| G | gravar página para o PDF |
| A | anotar (clique no traçado) |
| R | medir (clique e arraste sobre a onda) |
| S | marcar épocas do mapa (clique) |
| ↑ ↓ | sensibilidade |
| E | mostrar/ocultar painel de eventos |
| Esc | sair do modo atual |
| clique no nome do canal | remover o canal (trocar de montagem restaura) |
| deslizar o dedo | trocar de página no celular |

## Limitações

- **Beta, para fins de estudo.** Não é dispositivo médico e não tem registro na ANVISA. É ferramenta de apoio e visualização. Confira no software oficial antes de laudar.
- **Formato do Neuromap decifrado a partir de arquivos de exame**, sem acesso ao código do fabricante. Foi validado em 6 exames: o sinal é idêntico ao EDF exportado pelo próprio Neuromap, e o horário fica correto mesmo com pausas na gravação. Outros aparelhos ou configurações podem variar. Se o arquivo fugir do padrão conhecido, o leitor avisa.
- **O mapeamento fica muito próximo ao do Neuromap, mas não é idêntico.** O percentual relativo difere em média menos de 2 pontos; o delta tende a sair um pouco maior.
- **Outros fabricantes** (Nihon Kohden, Micromed, Natus, Meditron…) ainda não são lidos no formato nativo. Exporte em EDF.
- **Anotações e configurações ficam no navegador** de quem usa. Não são gravadas no arquivo do exame.
- Sem garantia e sem suporte.

## Formato .EX0 (Neuromap) — notas técnicas

- Cabeçalho do arquivo: nome, idade, nascimento, sexo e data do exame, em texto.
- Blocos de 1 segundo, de 16 400 bytes cada:
  - 16 bytes de cabeçalho: data/hora OLE em `double` little-endian, 4 bytes zerados e `"001"` + `0x01`;
  - 256 amostras de 64 bytes.
- Cada amostra: 26 canais `int16` little-endian mais 12 bytes de status.
- Ordem dos canais: Fp1 Fp2 F3 F4 F7 F8 C3 C4 T3 T4 P3 P4 T5 T6 O1 O2 Fz Cz Pz Oz A1 A2 CA1 CA2 CA3 DC.
- Ganho: 1 unidade = 500/8191 µV.
- `.evt`: data, hora, nome do arquivo, segundo (`uint32`), tipo (`uint32`) e texto, em strings com prefixo de tamanho.
- `.fft`: épocas selecionadas para o mapa, com hora (`hh:mm:ss`) e segundo (`uint32`).

## Como colaborar

Toda ajuda é bem-vinda, principalmente para:

- validar em outros aparelhos e configurações;
- incluir os demais aparelhos vendidos no Brasil (Nihon Kohden, Micromed, Natus, Meditron e outros);
- melhorar o mapeamento.

Abra uma *issue* ou envie uma nova versão. **Não envie exames de pacientes.** Para testes, use exames anonimizados ou de voluntários.

## Licença

GPL-3.0: uso livre. Quem distribuir versões modificadas precisa manter o código aberto, sob a mesma licença.
