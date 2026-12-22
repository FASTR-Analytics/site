---
title: "Extração de dados"
lastUpdated: 2026-12-22
---

<!-- AUTO-TRANSLATED from 02_data_extraction.md -->
<!-- Add REVIEWED marker after human review to protect from overwrite -->



**Nota:** Este capítulo baseia-se nos materiais de apresentação existentes da FASTR e pode ser revisto.

## Visão geral

Este capítulo explica porque é que a FASTR extrai do DHIS2 os dados de rotina sobre a prestação de serviços, que forma devem ter os dados extraídos e como extraí-los para a análise FASTR.

### Porquê extrair dados do DHIS2?

**Ajustamento da qualidade dos dados**

A abordagem FASTR ajusta de forma sistemática os dados de rotina do DHIS2 para os problemas de qualidade. Assim, os países podem utilizar esses dados com mais confiança e produzir estimativas fiáveis e úteis para as políticas. O método inclui passos padronizados para:

- Identificar os valores atípicos e ajustá-los
- Ajustar para a notificação incompleta
- Aplicar as mesmas medidas de qualidade dos dados a todos os indicadores e a todas as unidades sanitárias

Estes passos exigem processamento de dados e operações estatísticas que as ferramentas de análise próprias do DHIS2 não permitem fazer.

**Uma análise mais avançada**

A FASTR utiliza métodos estatísticos que têm em conta a sazonalidade (a subida e a descida normais dos serviços em certas alturas do ano) e as lacunas na notificação. Estes métodos vão além da análise descritiva de tendências disponível no DHIS2. O DHIS2 permite traçar as tendências brutas da prestação de serviços. A FASTR acrescenta:

- A deteção de aumentos ou diminuições estatisticamente significativos nos volumes de serviços
- O ajustamento para os problemas de qualidade dos dados
- A consideração explícita da variação sazonal esperada
- A comparação da prestação de serviços entre períodos-chave, por exemplo antes e depois de uma reforma política, de um choque ou de uma perturbação

A escolha entre usar apenas as análises do DHIS2 ou a abordagem FASTR depende do objetivo da análise. A FASTR foi concebida para análises que exigem mais rigor estatístico, resultados comparáveis ao longo do tempo e coerência entre níveis geográficos.

> **Extrair contagens, não percentagens**
>
> O pipeline FASTR precisa de **contagens brutas de serviços**: o número real de eventos notificados por cada unidade sanitária em cada mês (por exemplo, *"152 crianças receberam Penta1 nesta unidade sanitária em março de 2024"*). **Não** aceita percentagens, proporções, taxas nem valores de cobertura calculados previamente.
>
> **Porque é que isto é importante:**
>
> - **A deteção de valores atípicos assenta na dimensão dos números.** Uma unidade sanitária que notifica 850 consultas CPN1 quando costuma notificar entre 100 e 200 apresenta claramente um valor atípico. Se a mesma unidade sanitária notificar *"92% de cobertura"*, nada se aprende: uma percentagem não pode passar de 100, esconde o número de consultas que está por trás e apaga o sinal que serve para assinalar erros de notificação.
> - **As contagens podem somar-se entre unidades sanitárias; as percentagens não.** Para obter um total regional ou nacional, a plataforma soma as contagens das unidades sanitárias. Calcular a média das percentagens de unidades sanitárias de dimensões diferentes dá um resultado errado, porque um hospital com 100 camas e um posto de saúde com 5 camas teriam o mesmo peso.
> - **A plataforma constrói ela própria o denominador.** O módulo Denominadores de cobertura estima a população-alvo (mulheres grávidas, bebés, etc.) a partir dos dados do HMIS, de inquéritos e de projeções da ONU. O módulo Estimativas de cobertura calcula depois a cobertura como `count ÷ denominator`. Se for introduzida diretamente uma percentagem de cobertura, não há contagem a dividir nem nada a comparar.
> - **O ajustamento imputa contagens.** Os módulos de avaliação e de ajustamentos da qualidade dos dados detetam valores atípicos com limiares estatísticos aplicados aos valores brutos e preenchem os meses em falta com a média dos meses vizinhos. Nenhum destes métodos faz sentido estatístico com percentagens.
>
> **O que extrair:** apenas o numerador, ou seja, o número de serviços prestados, doses administradas, consultas registadas, óbitos registados, etc. A plataforma trata da agregação, do ajustamento e do cálculo da cobertura.
>
> **Erros comuns a evitar:**
>
> - *"Elementos de dados"* do DHIS2 que guardam diretamente uma percentagem de cobertura (por exemplo, `ANC1 coverage rate`): extrair antes a contagem que está por trás (por exemplo, `ANC1 visits — first contact`)
> - Indicadores já totalizados por mês ou trimestre ao nível do distrito: extrair antes uma linha por unidade sanitária e por mês
> - Indicadores calculados como *"% de crianças totalmente vacinadas"*: introduzir antes os componentes em separado (BCG, Penta1, Sarampo1, etc.)

### Que formato e que nível de pormenor são necessários?

Extraia os dados para cada **indicador de interesse**, ao **nível da unidade sanitária**, **mês a mês**, para todo o **período de análise**.

- Guarde os dados em **formato longo**, com uma linha por observação (um indicador, uma unidade sanitária, um mês)
- Guarde os dados em formato **.csv**
- Os dados podem estar num único ficheiro ou divididos em vários ficheiros; os ficheiros podem ser combinados quando são carregados na plataforma de análise

**Porquê dados mensais por unidade sanitária?**

Os dados mais pormenorizados dão a visão mais precisa dos padrões de notificação e dos problemas de qualidade dos dados. Os dados mensais por unidade sanitária permitem ajustar de forma fiável para a notificação incompleta, identificar problemas próprios de uma unidade sanitária e estimar as tendências ao longo do tempo, tendo em conta a variação sazonal. Este nível de pormenor é necessário para aplicar todo o método FASTR.

### Variáveis-chave

O conjunto de dados extraído deve incluir pelo menos as seguintes variáveis:

| Elemento | Descrição |
|--------|-------------|
| Unidades orgânicas | Identificador da unidade organizacional |
| Período | Período de tempo da observação |
| Nome do indicador | Nome do indicador |
| Total / contagem | Valor agregado do indicador |

**Termos da unidade organizacional**

Uma unidade organizacional ("org unit") é qualquer lugar da hierarquia do DHIS2, desde o país até à unidade sanitária.

| Termo | Descrição |
|------|-------------|
| `orgunitlevel1` | Nível administrativo mais elevado (por exemplo, país) |
| `orgunitlevel2` | Nível administrativo intermédio (por exemplo, estado ou província) |
| `orgunitlevel3` | Distrito ou equivalente |
| `orgunitlevel4` | Subdistrito ou unidade sanitária |
| `orgunitlevel5` | Unidade ou departamento dentro de uma unidade sanitária |
| `organisationunitid` | Identificador único DHIS2 da unidade organizacional |
| `organisationunitname` | Nome da unidade organizacional |
| `organisationunitcode` | Código padronizado da unidade organizacional |
| `organisationunitdescription` | Descrição da unidade organizacional |

**Termos do período**

| Termo | Descrição |
|------|-------------|
| `periodid` | Identificador único do período de referência |
| `periodname` | Designação legível do período (por exemplo, janeiro de 2024, Q1 2024) |
| `periodcode` | Código padronizado do período (por exemplo, 202401) |
| `perioddescription` | Descrição com as datas de início e de fim do período |

**Termos do elemento de dados**

| Termo | Descrição |
|------|-------------|
| `dataid` | Identificador único do elemento de dados |
| `dataname` | Nome do elemento de dados |
| `datacode` | Código padronizado do elemento de dados |
| `datadescription` | Descrição do elemento de dados |

**Outros termos**

| Termo | Descrição |
|------|-------------|
| `total` | Valor agregado do elemento de dados por unidade organizacional e período |
| `date_downloaded` | Data de extração dos dados, para auditoria e controlo de versões |

### Que quantidade de dados?

**Primeira análise FASTR**

Para uma primeira análise, extraia cerca de **cinco anos de dados passados**. Decida o período exato com base:

- Na disponibilidade e na completude dos dados
- Na estabilidade das definições dos indicadores ao longo do tempo
- No funcionamento do sistema nacional de dados de rotina

Uma série cronológica de vários anos dá estimativas mais fiáveis das tendências e da variação sazonal.

**Atualizações regulares da análise FASTR**

Para as atualizações regulares (por exemplo, todos os trimestres):

- Parta da base de dados FASTR existente e extraia os meses mais recentes que ainda não estão incluídos (normalmente um **período de três meses**)
- Volte a extrair os **três meses anteriores**, para incluir as notificações tardias e as correções dos dados recentes
- Se suspeitar de correções importantes nos dados mais antigos, volte a extrair um período passado mais longo

### Ferramentas para a extração de dados

*A documentação completa ainda está por redigir.*

Esta secção vai abranger:
- Opções de exportação de dados do DHIS2
- Extração através da API do DHIS2 (interface de programação de aplicações)
- Transformações a aplicar aos dados
- Verificações de qualidade dos dados extraídos

## Importar dados para a plataforma FASTR

A extração com a aplicação Data Downloader produz ficheiros. Numa instância nacional da plataforma FASTR, é a própria plataforma que obtém os mesmos dados diretamente do DHIS2, sem ficheiro pelo meio. Têm de estar preparadas três coisas, por esta ordem: uma ligação DHIS2 guardada, uma lista de indicadores e uma importação.

### A ligação DHIS2

Um administrador guarda uma ligação DHIS2 por instância, na página **Dados**, no cartão **Ligação DHIS2**. A ligação contém o URL do DHIS2 e as credenciais de um utilizador DHIS2 que pode ler dados e metadados. Fica guardada cifrada e é usada em todas as pesquisas e importações; ninguém tem de voltar a escrever as credenciais.

### A lista de indicadores

Todos os indicadores da instância estão numa única tabela (**Dados → HMIS → Indicadores**). Cada linha tem um **ID do indicador** (letras minúsculas, dígitos e sublinhados, por exemplo `anc1`), um **rótulo** mostrado nos gráficos e um **tipo**:

| Tipo | O que é | Como recebe dados |
|------|---------|-------------------|
| **Elemento DHIS2** | Um elemento de dados ou indicador do DHIS2, opcionalmente uma combinação de opções de categoria | Obtido por uma importação DHIS2 |
| **Carregado** | Valores fornecidos num ficheiro CSV | Carregado na página Importações |
| **Soma** | A soma de outros indicadores | Calculado a partir dos seus membros |
| **Calculado** | Uma fórmula sobre outros indicadores e números de população | Calculado pelo módulo Utilização dos serviços quando um pacote de resultados é gerado |

As linhas marcadas **Especial** são os indicadores que os módulos de análise leem pelo ID (`anc1`, `delivery`, `bcg`, `penta1` e os outros). Preencha estas linhas com o código DHIS2 certo; não as crie de novo.

Para adicionar elementos DHIS2, clique em **Adicionar do DHIS2** e pesquise no DHIS2 por nome ou ID. Clique em **Adicionar** ao lado de cada elemento e depois em **Seguinte: nomear indicadores**. Dê a cada elemento um ID e um rótulo e clique em **Guardar**. Para adicionar um subgrupo, como uma faixa etária, use a linha da combinação de opções de categoria do elemento, não a linha principal.

### A importação

A página **Dados → HMIS → Dados → Importações** tem três separadores, **Atual**, **Futuro** e **Histórico**, e um botão **Nova importação DHIS2**. O assistente de importação tem quatro passos:

1. **Indicadores**: assinale os indicadores a obter. Uma importação DHIS2 não consegue obter indicadores calculados, somas ou carregados; por isso, ficam de fora, e o assistente avisa.
2. **Hora**: **Agora**, **Uma vez, a uma hora definida**, ou **Recorrente** (diária, semanal, mensal ou de três em três meses, com hora de início e fuso horário). Uma importação recorrente mantém uma instância atualizada sem que ninguém tenha de se lembrar de a executar.
3. **Configuração**: o intervalo de períodos, indicado como ano e mês de início e número de meses.
4. **Rever e iniciar**: a ligação, os indicadores, o período e o número de pares (elemento DHIS2, mês) a obter. Antes do lançamento, este passo também verifica a seleção junto do DHIS2. Avisa sobre ids que apontam para uma fórmula do DHIS2 em vez de um elemento de dados, e sobre ids que o DHIS2 já não reconhece. Clique em **Iniciar a importação**.

A importação corre no servidor. O separador **Atual** mostra o progresso e o **Histórico** regista o resultado. A importação mantém todos os pares que tiveram sucesso, mesmo que alguns tenham falhado. O separador **Registo** da página de dados HMIS lista, por indicador, os meses com dados, a última importação e os meses falhados, e permite repetir apenas esses meses.

Uma importação muda os dados da instância. Não muda o que as visualizações, apresentações e relatórios mostram, porque estes produtos leem um pacote de resultados. Depois de uma importação, um administrador gera um novo pacote (**Resultados → Gerar novo pacote de resultados**), abre-o quando estiver **Pronto**, fixa-o e move cada produto para ele. Importar, gerar, fixar: é esta a rotina mensal de uma instância.

---

<!--
////////////////////////////////////////////////////////////////////
// //
// _____ _ _____ ____ _____ ____ ___ _ _ _____ _ _ //
// / ____| | |_ _| _ \| ____| / ___/ _ \| \ | |_ _| \ | |//
// | (___ | | | | | | | | |__ | | | | | | \| | | | | \| |//
// \___ \| | | | | | | | | | | __| | | | | | | . ` | | | | . ` |//
// ____) | |___ _| |_| |_| | |____ | |__| |_| | |\ | | | | |\ |//
// |_____/|_____|_____|____/|______| \____\___/|_| \_| |_| |_| \_|//
// //
// Editar os diapositivos do workshop abaixo desta linha //
// //
////////////////////////////////////////////////////////////////////
-->















---

**Contacto**: <fastr@worldbank.org>
