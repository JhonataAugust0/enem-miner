# Simulado ENEM Platform

Uma plataforma moderna, ágil e robusta para simular cadernos de prova do Exame Nacional do Ensino Médio (ENEM). O software consome dados estruturados (JSON) e imagens geradas a partir das provas em PDF e fornece um ambiente responsivo e inteligente para prática.

## Funcionalidades Frontend
- **Interface Tailwind**: Interface rápida com responsividade e design clean.
- **Progressão Offline**: Suas escolhas, andamento e temporizador ficam salvos no seu navegador por meio de `localStorage`, possibilitando que você feche e retome o simulado na mesma edição.
- **Relatório Modular**: Modal de resultado que agrupa desempenhos por **Área de Conhecimento** e por **Assunto** (Graças a um algoritmo local avançado de classificação).
- **Impressão Avançada**: Opção de gerar arquivo PDF nativamente ("Baixar PDF") com quebras de página fluídas para que você possa imprimir e arquivar todos os seus erros e acertos fisicamente.

## Funcionalidades Backend (ETL)
O projeto conta com um módulo utilitário focado em tratamento de dados brutos (Extração, Transformação e Carga):
- Arquitetura SOLID no diretório `src/`;
- **Extractor**: Lê PDFs de cadernos de prova e gabaritos usando o extrator local.
- **Merger**: Relaciona os arquivos `dia_1` e `dia_2` gerando JSON unificados para o front-end, corrigindo encadeamento de imagens e organizando-as na pasta `img/<ano>/`.
- **Classifier**: Aplica regras complexas para analisar a questão pelo seu índice e texto base, classificando disciplinas exatas e assinalando assuntos (ex: Citologia, História do Brasil, Análise Combinatória).

## Créditos: CLI ENEM
O motor de inteligência capaz de processar os densos PDFs governamentais em blocos legíveis para a web é fornecido pela ferramenta open-source:

**[enem (PyPI)](https://pypi.org/project/enem/)**  
A integração com esta biblioteca possibilita que simulados em PDF de qualquer edição sejam portados para a interface interativa.

## Como Iniciar

1. Para usar a plataforma passivamente, basta rodar um servidor HTTP raiz:
   ```bash
   python3 -m http.server 8000
   ```
   Acesse `http://localhost:8000/`.

2. Para injetar provas de novos anos (pipeline ETL):
   Insira as provas e gabaritos em PDF distribuídos entre pastas `pdf/<ano>/dia_1/` e `pdf/<ano>/dia_2/`.
   Na raiz do projeto, execute:
   ```bash
   python3 src/main.py
   ```
   Um arquivo `enem_<ano>_data.json` otimizado será criado no projeto!

## Arquitetura SOLID
O projeto foi meticulosamente refatorado a partir de scripts soltos na raiz para uma arquitetura escalável e legível:
- `index.html`: Enxuto, carrega estilos assíncronos e arquivos isolados.
- `css/style.css`: Controla scrollbars customizados e correções severas na engine de renderização de PDF nativa do browser para permitir impressão de `divs` absolutas longas.
- `js/`: Modularizado em arquivos independentes (`app.js`, `state.js`, `timer.js`, `results.js`, `ui.js`) mantendo responsabilidades únicas (SRP).
- `src/`: A lógica do python refatorada orientada a objetos usando a biblioteca `enem` original.
