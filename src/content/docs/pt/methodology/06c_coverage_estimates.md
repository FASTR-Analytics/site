---
title: "Estimativas de cobertura"
lastUpdated: 2026-12-24
---

<!-- AUTO-TRANSLATED from 06c_coverage_estimates.md -->
<!-- REVIEWED -->



## Contexto e finalidade

### Objetivo do módulo

A estimativa da cobertura quantifica a cobertura dos serviços de saúde combinando os volumes de serviços ajustados do Sistema de Informação de Gestão da Saúde (HMIS), as projeções populacionais das Perspectivas da População Mundial das Nações Unidas (WPP da ONU) e os dados de inquéritos aos agregados familiares. Atualmente, os dados de inquérito provêm sobretudo dos Inquéritos Demográficos e de Saúde (DHS) e dos Inquéritos de Indicadores Múltiplos (MICS), e outros inquéritos representativos a nível nacional podem ser acrescentados à medida que ficam disponíveis. O resultado é a proporção da população-alvo que recebeu um determinado serviço de saúde, uma medida padronizada do alcance dos serviços para monitorização, comparação e análise posterior.

O trabalho está dividido entre dois módulos que são sempre executados em sequência:

- **Denominadores de cobertura** (parte 1) constrói as populações-alvo (denominadores) de várias formas, calcula a cobertura com cada uma delas e escolhe uma cadeia de denominadores para toda a análise, comparando as cadeias com o WPP da ONU.

- **Estimativas de cobertura** (parte 2) aplica a cadeia escolhida, ou uma cadeia que o utilizador impõe em seu lugar, e prolonga a cobertura dos inquéritos para os anos sem inquérito, usando as tendências dos dados HMIS.

Em conjunto, os dois módulos convertem os volumes administrativos de serviços em estimativas de cobertura que podem ser acompanhadas ao longo do tempo e comparadas entre níveis geográficos.

### Fundamentação analítica

A cobertura dos serviços de saúde é uma métrica central para avaliar o desempenho e a equidade do sistema de saúde. O módulo Ajustes da qualidade dos dados produz volumes de serviços ajustados, mas estes números, por si só, não indicam até que ponto os serviços chegam às pessoas a quem se destinam. As estimativas de cobertura colocam a prestação de serviços em contexto, relacionando os volumes de serviços com as necessidades da população.

Os módulos respondem a quatro desafios:

- **Múltiplas fontes de dados**: os dados HMIS são combinados com dados de inquéritos e com as projeções populacionais da ONU

- **Incerteza sobre o denominador**: diferentes formas de estimar as populações-alvo dão resultados diferentes, pelo que várias são construídas e comparadas

- **Lacunas temporais**: os inquéritos realizam-se a cada três a cinco anos; os módulos projetam estimativas para os anos intermédios usando as tendências do HMIS

- **Análise subnacional**: a cobertura pode ser acompanhada a nível nacional, regional e distrital

### Pontos-chave

| Componente | Detalhes |
|-----------|---------|
| **Dados de entrada** | Volumes de serviços HMIS ajustados (nacionais e subnacionais) provenientes do módulo Ajustes da qualidade dos dados<br>Dados de cobertura dos inquéritos (DHS, MICS e outros inquéritos) e dados populacionais do WPP da ONU, importados pela plataforma como cópias fixadas |
| **Resultados** | **Denominadores de cobertura**: populações-alvo para cada opção de denominador, cobertura com cada opção e o denominador que a cadeia escolhida atribui a cada indicador<br>**Estimativas de cobertura**: cobertura final por indicador e ano, com os valores baseados no HMIS, os valores dos inquéritos e os valores de inquérito projetados lado a lado |
| **Finalidade** | Estimar a cobertura dos serviços de saúde relacionando os volumes de serviços com as populações-alvo, ancorada nos valores dos inquéritos e verificada face às projeções populacionais da ONU |

> **Lembrete: os dados HMIS de entrada devem ser contagens, não % de cobertura**
>
> A estimativa da cobertura funciona dividindo o número de serviços prestados (a **contagem** que passa pelos módulos de qualidade dos dados) por um denominador de população-alvo que a própria plataforma constrói. Se a sua extração original do HMIS continha taxas de cobertura pré-calculadas em vez de contagens de serviços, este módulo não tem nada para calcular — a contagem é o numerador e a plataforma fornece o denominador. Consulte [Extração de dados](../02_data_extraction/) para saber o que extrair do seu HMIS.

---

## Fluxo de trabalho analítico

### Visão geral das etapas analíticas

#### Parte 1: Denominadores de cobertura

**Etapa 1: Carregar e preparar as fontes de dados**
O módulo carrega os volumes HMIS ajustados, os dados de inquérito e os dados do WPP da ONU para o país. Os volumes HMIS são somados de meses para anos, e o número de meses reportados é conservado. Para cada ano, o valor de inquérito usado para construir os denominadores provém dos inquéritos realizados nesse ano (primeiro DHS, depois outros inquéritos, depois MICS) e é transportado para os anos seguintes até ao inquérito seguinte.

**Etapa 2: Calcular várias opções de denominador**
Cada serviço HMIS que serve de ponto de entrada dá a sua própria estimativa da população-alvo. O volume do serviço é dividido pela cobertura desse serviço segundo o inquérito. Por exemplo, se 10.000 mulheres receberam CPN1 e o inquérito indica que a cobertura de CPN1 é de 80%, o número estimado de gravidezes é 10.000 ÷ 0,80 = 12.500. A partir desse ponto de partida, as taxas demográficas (perda de gravidez, gémeos, nados-mortos, mortalidade neonatal e pós-neonatal) dão as outras populações-alvo: partos, nascimentos, nados-vivos, lactentes elegíveis para a DPT e crianças elegíveis para as vacinas contra o sarampo. A nível nacional, é construído um conjunto adicional de denominadores a partir das projeções populacionais do WPP da ONU.

**Etapa 3: Calcular a cobertura para cada denominador**
A cobertura é o volume do serviço dividido por cada opção de denominador, pelo que cada indicador obtém várias estimativas de cobertura, uma por denominador.

**Etapa 4: Escolher uma cadeia de denominadores**
A nível nacional, o módulo compara cada cadeia baseada no HMIS (CPN1, parto, Penta1) com o WPP da ONU para as mesmas populações-alvo (gravidezes, nados-vivos, lactentes elegíveis para a DPT). Para cada cadeia, calcula a mediana dos rácios entre os valores da cadeia e os valores do WPP da ONU, e escolhe a cadeia cujo rácio mediano está mais próximo de 1,0. A comparação usa todos os anos em que existem tanto o valor da cadeia como o valor do WPP da ONU, para as três populações-alvo, pelo que não se limita aos anos de inquérito. A cadeia BCG é apenas nacional e fica fora desta escolha automática; só pode ser escolhida manualmente. O WPP da ONU é a referência para a comparação e nunca é ele próprio escolhido como denominador. Os inquéritos não são usados para escolher a cadeia.

**Etapa 5: Aplicar a cadeia a todos os indicadores e áreas geográficas**
A cadeia escolhida é usada para todos os indicadores e para a área administrativa 2 e a área administrativa 3, bem como para o nível nacional, de modo que uma única fonte coerente alimenta todas as áreas geográficas. Se nenhum valor do WPP da ONU coincidir com nenhuma cadeia, o módulo usa a cadeia do parto e escreve um aviso no registo de execução.

**Etapa 6: Guardar os resultados**
O módulo guarda as populações-alvo para cada opção de denominador, a cobertura para cada opção juntamente com a cobertura da cadeia escolhida (marcada `best`) e os valores dos inquéritos, e uma tabela do denominador que a cadeia atribui a cada indicador em cada nível.

#### Parte 2: Estimativas de cobertura

**Etapa 1: Escolher o denominador**
O módulo tem um único parâmetro, **Denominador a utilizar em todos os cálculos de cobertura**. O valor predefinido, `auto`, mantém a cadeia escolhida pelo módulo Denominadores de cobertura. As outras opções (`anc1`, `delivery`, `bcg`, `penta1`) impõem essa cadeia para todos os indicadores e todos os níveis geográficos.

**Etapa 2: Manter a cadeia escolhida**
O módulo mantém as linhas de cobertura da cadeia escolhida e põe de lado os valores dos inquéritos. Isto dá um valor de cobertura baseado no HMIS por indicador, ano e área.

**Etapa 3: Encontrar a âncora do inquérito**
Para cada área e indicador, o valor de inquérito mais recente é a âncora da projeção.

**Etapa 4: Projetar a cobertura do inquérito para a frente**
Para cada ano após o último inquérito, a projeção é o último valor de inquérito mais a variação da cobertura baseada no HMIS desde o ano do inquérito: último valor de inquérito + (cobertura HMIS deste ano − cobertura HMIS no ano do inquérito). Isto mantém o nível fixado pelo inquérito e segue a tendência observada nos dados HMIS.

**Etapa 5: Combinar e guardar**
Cada linha de resultados contém três valores lado a lado: a cobertura baseada no HMIS, o valor de inquérito quando houve inquérito nesse ano e o valor de inquérito projetado. É guardado um ficheiro por nível geográfico.

### Pontos de decisão principais

**1. Escolha da cadeia de denominadores**

O módulo Denominadores de cobertura escolhe uma cadeia comparando as cadeias baseadas no HMIS com o WPP da ONU a nível nacional, e essa cadeia é usada para todos os indicadores e todos os níveis geográficos. No módulo Estimativas de cobertura, o parâmetro **Denominador a utilizar em todos os cálculos de cobertura** mantém esta escolha (`auto`) ou impõe outra cadeia (`anc1`, `delivery`, `bcg` ou `penta1`). A escolha determina se todos os números de cobertura assentam, por exemplo, nas consultas CPN1 ou nas doses de Penta1. Quando o parâmetro é `auto`, a coluna `denominator` dos resultados indica `best` e não nomeia a cadeia; a cadeia usada consta do resultado do módulo Denominadores de cobertura que dá o denominador por indicador, e do respetivo registo de execução.

**2. Intervalos entre inquéritos**

Os inquéritos aos agregados familiares realizam-se em intervalos irregulares, normalmente a cada três a cinco anos. Para construir os denominadores, o módulo Denominadores de cobertura transporta cada valor de inquérito até ao inquérito seguinte, o que pressupõe uma cobertura constante nesse intervalo. O módulo Estimativas de cobertura projeta depois a cobertura para a frente com as tendências do HMIS, de modo que as alterações na prestação de serviços se refletem nos anos sem inquérito.

**3. Dados nacionais e subnacionais**

A cobertura subnacional requer volumes HMIS subnacionais e valores de inquérito subnacionais:

- Se os dados de inquérito não contiverem valores subnacionais para o país, a análise recua para o nível nacional apenas. Os ficheiros de resultados subnacionais continuam a ser escritos, mas vazios.

- Se um indicador não tiver valor de inquérito subnacional numa área, o valor nacional **não** é usado em seu lugar. Não é possível construir um denominador baseado no HMIS para esse indicador nessa área, e ele não aparece nos resultados subnacionais.

- Se a cadeia BCG for imposta, não há resultados subnacionais, porque a cadeia BCG é calculada apenas a nível nacional.

Aplicam-se duas substituições de inquérito em todos os níveis. Quando o parto assistido por pessoal qualificado (SBA) não tem valor de inquérito, é usado o valor do parto. Para os cuidados pós-natais, `pnc1` e `pnc1_mother` partilham o valor de inquérito das mães: quando um deles não tem valor de inquérito, é usado o do outro. `pnc1_newborn` não tem substituição.

**4. Ajustes demográficos**

Cada indicador tem a sua própria população-alvo, como as mulheres grávidas para os cuidados pré-natais ou os lactentes sobreviventes para a vacinação. Os módulos passam de uma população-alvo para outra com taxas demográficas de perda de gravidez, gémeos, nados-mortos e mortalidade. Estas taxas são parâmetros do módulo Denominadores de cobertura, com valores predefinidos que os países podem substituir pelos seus próprios.

### Processamento de dados e resultados

**Integração dos dados de entrada**

Os módulos combinam os volumes anuais de serviços HMIS por área, os valores de cobertura dos inquéritos transportados entre anos de inquérito e as projeções populacionais do WPP da ONU para o país.

**Construção dos denominadores**

A partir da relação entre os volumes de serviços HMIS e a cobertura dos inquéritos, o módulo deriva denominadores implícitos no HMIS: a dimensão da população coerente com os serviços prestados e com a cobertura encontrada pelo inquérito. As taxas demográficas transformam depois cada um deles na população-alvo de cada um dos outros indicadores.

**Cálculo da cobertura**

A cobertura é calculada com cada opção de denominador. A cadeia usada nas estimativas finais é escolhida pela sua proximidade ao WPP da ONU a nível nacional. A diferença entre cada valor de cobertura e o valor do inquérito também é calculada, apenas para revisão; não tem qualquer papel na escolha.

**Projeção temporal**

Para os anos após o inquérito mais recente, a cobertura é projetada somando ao último valor de inquérito a variação baseada no HMIS desde o ano do inquérito.

---

### Resultados da análise e visualização

As estimativas de cobertura são apresentadas em três níveis geográficos:

**1. Cobertura calculada a partir dos dados HMIS (nacional)**

Tendências da cobertura nacional, comparando as estimativas baseadas no HMIS com os valores dos inquéritos.

![Cobertura calculada a partir dos dados HMIS a nível nacional.](/methodology/resources/default_outputs/Module4_1_Coverage_HMIS_National.png)

**2. Cobertura calculada a partir dos dados HMIS (área administrativa 2)**

Cobertura no primeiro nível subnacional (**admin_area_2**), mostrando as diferenças entre regiões.

![Cobertura calculada a partir dos dados HMIS ao nível da área administrativa 2.](/methodology/resources/default_outputs/Module4_2_Coverage_HMIS_Admin2.png)

**3. Cobertura calculada a partir dos dados HMIS (área administrativa 3)**

Cobertura num nível subnacional mais fino (**admin_area_3**), para uma monitorização mais local.

![Cobertura calculada a partir dos dados HMIS ao nível da área administrativa 3.](/methodology/resources/default_outputs/Module4_3_Coverage_HMIS_Admin3.png)

**Guia de interpretação**

Os gráficos de cobertura mostram até três séries:

- **Estimativa baseada em inquéritos (quando disponível)**: o valor do DHS, do MICS ou de outro inquérito, apresentado nos anos de inquérito
- **Estimativa de inquérito projetada (quando faltam dados de inquérito)**: o último valor de inquérito transportado para a frente com as tendências do HMIS
- **Cobertura calculada a partir dos dados HMIS**: volume do serviço dividido pelo denominador escolhido

A cobertura é apresentada em percentagem. Valores acima de 100% indicam um denominador demasiado pequeno ou uma sobrenotificação.

---

## Referência detalhada

Esta secção descreve como os dois módulos calculam os seus resultados, para os analistas que pretendam verificar o método ou ler os ficheiros de resultados. Os parâmetros são definidos por um administrador em **Predefinições dos módulos** na plataforma. No código, Denominadores de cobertura é o módulo `m005` (precisa dos dados ajustados de `m002`, Ajustes da qualidade dos dados) e Estimativas de cobertura é o módulo `m006` (precisa de `m005`). Os ficheiros de resultados de `m005` começam por `M5_` e os de `m006` por `M6_`.

### Parâmetros

<details>
<summary>Parâmetros de Denominadores de cobertura (<code>m005</code>)</summary>


| Parâmetro na plataforma | Nome no código | Valor predefinido |
|---|---|---|
| Valor de contagem a utilizar | `SELECTED_COUNT_VARIABLE` | Count (adjusted for outliers), `count_final_outliers` |
| Nível para o qual calcular a cobertura | `ANALYSIS_LEVEL` | National and admin area 2, `NATIONAL_PLUS_AA2` |
| Taxa de perda de gravidez | `PREGNANCY_LOSS_RATE` | 0.03 |
| Taxa de gémeos | `TWIN_RATE` | 0.015 |
| Taxa de nados-mortos | `STILLBIRTH_RATE` | 0.02 |
| Taxa de mortalidade neonatal | `P1_NMR` | 0.03 |
| Taxa de mortalidade pós-neonatal | `P2_PNMR` | 0.02 |
| Taxa de mortalidade infantil | `INFANT_MORTALITY_RATE` | 0.05 |
| Taxa de mortalidade de menores de 5 anos | `UNDER5_MORTALITY_RATE` | 0.07 |

As opções de contagem são Count (unadjusted), Count (adjusted for outliers), Count (adjusted for completeness) e Count (adjusted for outliers and completeness). As opções de nível são National only, National and admin area 2 e National, admin area 2, and admin area 3. As taxas são proporções (0.03 = 3%, ou 30 por 1.000). As taxas específicas do país podem ser obtidas nos relatórios DHS, no Grupo Interagências das Nações Unidas para a Estimativa da Mortalidade Infantil (UN IGME) ou nas estatísticas vitais nacionais.

</details>

<details>
<summary>Parâmetro de Estimativas de cobertura (<code>m006</code>)</summary>


| Parâmetro na plataforma | Nome no código | Valor predefinido | Opções |
|---|---|---|---|
| Denominador a utilizar em todos os cálculos de cobertura | `DENOMINATOR_CHAIN` | `auto` | `auto`, `anc1`, `delivery`, `bcg`, `penta1` |

`auto` usa a cadeia escolhida por Denominadores de cobertura. Qualquer outro valor impõe essa cadeia para todos os indicadores e níveis; `bcg` dá apenas resultados nacionais. Os níveis geográficos provêm da execução de Denominadores de cobertura: Estimativas de cobertura processa todos os níveis para os quais essa execução produziu resultados.

</details>

### Dados de entrada

<details>
<summary>Ficheiros de entrada e regras sobre a fonte dos inquéritos</summary>


Os **volumes HMIS** provêm de Ajustes da qualidade dos dados: `M2_adjusted_data_national.csv` e `M2_adjusted_data_admin_area.csv`. As contagens mensais são somadas por ano, e o número de meses reportados por ano (`nummonth`) é conservado.

Os **dados de inquérito** (`survey_data_unified.csv`) e os **dados do WPP da ONU** (`population_estimates_only.csv`) são ficheiros fixados com o módulo. A plataforma obtém-nos e verifica-os quando o módulo é instalado ou atualizado e copia-os para a execução; nada é descarregado durante a execução do módulo. Ambos são filtrados pelo código ISO3 do país. Os valores dos inquéritos são proporções entre 0 e 1. São usados os anos de inquérito de 2000 até ao ano corrente.

**Que valor de inquérito é usado.** Aplicam-se duas regras:

- Para os denominadores, só contam os inquéritos efetivamente realizados num dado ano, pela ordem DHS, depois outros inquéritos, depois MICS. As estimativas modeladas (WUENIC, UN IGME, WPP da ONU ou linhas marcadas como modeladas) são excluídas. O valor escolhido é transportado até ao ano do inquérito seguinte.
- Para os pontos de inquérito apresentados junto das estimativas de cobertura, a ordem é DHS, depois MICS, depois outros inquéritos, e as estimativas modeladas só são usadas num ano sem inquérito real.

As taxas de mortalidade provenientes dos dados de inquérito (neonatal e infantil) seguem uma única fonte para toda a série: o DHS, se o país tiver algum, caso contrário a fonte disponível seguinte, normalmente o UN IGME. São usadas apenas para os denominadores do sarampo do WPP da ONU (ver abaixo). A mortalidade pós-neonatal é a mortalidade infantil menos a mortalidade neonatal.

**Variáveis do WPP da ONU** usadas: taxa bruta de natalidade (`crudebr_unwpp`), população total (`poptot_unwpp`) e população com menos de 1 ano (`totu1pop_unwpp`).

</details>

### Cálculo dos denominadores

#### A cascata demográfica

Os denominadores seguem a sequência biológica desde a gravidez até à população-alvo de cada serviço. Com as taxas predefinidas, 10.000 gravidezes dão:

```
Gravidezes:                                          10,000
→ Partos (perda de gravidez 3%):                     10,000 × (1 − 0.03)        =  9,700
→ Nascimentos (gémeos somam nascimentos, taxa de gémeos 1.5%):  9,700 ÷ (1 − 0.5 × 0.015)  =  9,773
→ Nados-vivos (nados-mortos 2%):                      9,773 × (1 − 0.02)         =  9,578
→ Elegíveis para DPT (mortalidade neonatal 3%):       9,578 × (1 − 0.03)         =  9,290
→ Elegíveis para sarampo 1 (pós-neonatal 2%):         9,290 × (1 − 0.02)         =  9,105
```

A etapa dos gémeos aumenta o número: um parto de gémeos dá dois nascimentos. As cadeias que começam mais abaixo na cascata (parto, BCG, Penta1) percorrem as mesmas etapas em sentido inverso para chegar às populações anteriores.

#### Cadeias construídas a partir dos serviços HMIS

Cada cadeia parte de uma contagem HMIS dividida pela cobertura do mesmo serviço segundo o inquérito, sendo a cobertura uma proporção entre 0 e 1:

$$
d_{\text{entry}} = \frac{\text{contagem}_{\text{serviço}}}{\text{cobertura do inquérito}_{\text{serviço}}}
$$

A tabela mostra o ponto de entrada de cada cadeia e as populações-alvo que produz. Todas as cadeias são calculadas em todos os níveis geográficos, exceto a BCG, que é apenas nacional.

| Cadeia | Ponto de entrada | Populações-alvo produzidas |
|---|---|---|
| CPN1 (`danc1_`) | Gravidezes | pregnancy, delivery, birth, livebirth, dpt, measles1, measles2 |
| Parto (`ddelivery_`) | Nados-vivos | livebirth, birth, pregnancy, dpt, measles1, measles2 |
| SBA (`dsba_`) | Nados-vivos | igual ao parto |
| Nados-vivos (`dlivebirths_`) | Nados-vivos | livebirth, pregnancy, delivery, birth, dpt, measles1, measles2 |
| Penta1 (`dpenta1_`) | Lactentes elegíveis para a DPT | dpt, livebirth, birth, pregnancy, measles1, measles2 |
| BCG (`dbcg_`, apenas nacional) | Nados-vivos | livebirth, birth, pregnancy, dpt, measles1, measles2 |

Todas as cadeias com um valor de nados-vivos obtêm também denominadores para a vitamina A e a vacinação completa (ver abaixo). Só as cadeias CPN1, parto, Penta1 e BCG podem ser escolhidas para as estimativas finais.

<details>
<summary>Fórmulas das cadeias baseadas no HMIS</summary>


Com PL = taxa de perda de gravidez, TW = taxa de gémeos, SB = taxa de nados-mortos, NMR = taxa de mortalidade neonatal e PNMR = taxa de mortalidade pós-neonatal (os parâmetros do módulo):

**Descer na cascata** (usado pela cadeia CPN1):

$$
\text{delivery} = \text{pregnancy} \times (1 - PL)
$$

$$
\text{birth} = \frac{\text{delivery}}{1 - 0.5 \times TW}
$$

$$
\text{livebirth} = \text{birth} \times (1 - SB)
$$

**Subir na cascata** (usado pelas cadeias parto, SBA, BCG e Penta1):

$$
\text{birth} = \frac{\text{livebirth}}{1 - SB}
$$

$$
\text{pregnancy} = \frac{\text{birth} \times (1 - 0.5 \times TW)}{1 - PL}
$$

Para a cadeia Penta1, os nados-vivos são obtidos primeiro a partir da população elegível para a DPT:

$$
\text{livebirth} = \frac{\text{dpt}}{1 - NMR}
$$

A cadeia dos nados-vivos calcula diretamente as gravidezes como livebirth × (1 − 0.5 × TW) ÷ ((1 − SB) × (1 − PL)), o que dá o mesmo resultado, e depois os partos como pregnancy × (1 − PL).

**Populações-alvo da vacinação** (todas as cadeias HMIS):

$$
\text{dpt} = \text{livebirth} \times (1 - NMR)
$$

$$
\text{measles1} = \text{dpt} \times (1 - PNMR)
$$

$$
\text{measles2} = \text{dpt} \times (1 - 2 \times PNMR)
$$

</details>

<details>
<summary>Fórmulas dos denominadores do WPP da ONU (apenas nacional)</summary>


Os denominadores do WPP da ONU (`dwpp_`) são construídos a partir das projeções populacionais em vez dos volumes de serviços:

$$
d_{\text{wpp-livebirth}} = \frac{\text{taxa bruta de natalidade}}{1000} \times \text{população total}
$$

$$
d_{\text{wpp-pregnancy}} = \frac{d_{\text{wpp-livebirth}}}{1 - SB} \times \frac{1 - 0.5 \times TW}{1 - PL}
$$

$$
d_{\text{wpp-dpt}} = \text{população com menos de 1 ano}
$$

$$
d_{\text{wpp-measles1}} = \text{população com menos de 1 ano} \times \left(1 - \frac{\text{NMR}_{\text{inquérito}}}{1000}\right)
$$

$$
d_{\text{wpp-measles2}} = \text{população com menos de 1 ano} \times \left(1 - \frac{\text{NMR}_{\text{inquérito}}}{1000}\right) \times \left(1 - \frac{2 \times \text{PNMR}_{\text{inquérito}}}{1000}\right)
$$

As fórmulas do sarampo usam as taxas de mortalidade neonatal e pós-neonatal por 1.000 provenientes dos dados de inquérito, e não os parâmetros do módulo. Quando um ano tem menos de 12 meses de dados HMIS, os denominadores do WPP da ONU são ajustados por meses reportados ÷ 12, para corresponderem ao período abrangido pelos volumes.

</details>

<details>
<summary>Denominadores da vitamina A e da vacinação completa</summary>


Para cada denominador de nados-vivos (de qualquer cadeia, incluindo o WPP da ONU):

$$
d_{\text{vitaminA}} = d_{\text{livebirth}} \times (1 - \text{taxa de mortalidade de menores de 5 anos}) \times 4.5
$$

$$
d_{\text{fully immunized}} = d_{\text{livebirth}} \times (1 - \text{taxa de mortalidade infantil})
$$

O fator 4.5 é a duração, em anos, da faixa etária da vitamina A (6–59 meses).

</details>

#### Que denominador cada indicador usa

| População-alvo | Indicadores |
|---|---|
| pregnancy | anc1, anc4 |
| livebirth | delivery, sba, bcg, pnc1, pnc1_mother, pnc1_newborn |
| dpt | penta1, penta2, penta3, opv1, opv2, opv3, pcv1, pcv2, pcv3, rota1, rota2, ipv1, ipv2 |
| measles1 | measles1 |
| measles2 | measles2 |
| vitaminA | vitaminA |
| fully_immunized | fully_immunized |

A cobertura é a contagem HMIS dividida pelo denominador, expressa como proporção. Os anos em que a contagem é zero não dão valor de cobertura.

O indicador de entrada de uma cadeia é circular: a cobertura de CPN1 medida com a cadeia CPN1 é simplesmente o valor de CPN1 do inquérito. Estas linhas (por exemplo `danc1_pregnancy` para `anc1`) são excluídas da lista de cobertura por denominador. Permanecem nas linhas `best` quando a cadeia CPN1 é escolhida automaticamente, e estão ausentes quando a cadeia é imposta manualmente.

### Seleção da cadeia

<details>
<summary>Como funciona a escolha automática</summary>


$$
\text{cadeia escolhida} = \arg \min_{c} \left| \operatorname{median}_{t,p} \left( \frac{D_{c,p,t}}{D_{\text{wpp},p,t}} \right) - 1 \right|
$$

em que $D_{c,p,t}$ é o denominador nacional da cadeia $c$ para a população-alvo $p$ no ano $t$, $D_{\text{wpp},p,t}$ o valor correspondente do WPP da ONU, $c$ uma das cadeias CPN1, parto ou Penta1, e $p$ uma das populações gravidez, nados-vivos e elegíveis para a DPT. Só contam os pares em que ambos os valores são positivos, e todos os anos em que ambos existem são agrupados.

- A BCG é excluída porque é apenas nacional; pode ainda assim ser imposta.
- O WPP da ONU é a referência e não pode ser escolhido.
- Se não houver denominador do WPP da ONU, ou se nenhuma cadeia coincidir com o WPP da ONU, é usada a cadeia do parto e é escrito um aviso no registo de execução.
- A diferença entre cada valor de cobertura e o valor do inquérito é calculada apenas para revisão.
- O registo de execução apresenta o rácio mediano de cada cadeia e a cadeia escolhida.

Nos resultados combinados, a cobertura da cadeia escolhida é repetida sob o rótulo `best`, para que Estimativas de cobertura a possa selecionar sem saber de que cadeia se trata. As linhas `best` só existem para os pares indicador-ano com um valor de inquérito (observado ou transportado) para esse indicador.

</details>

### Projeção do inquérito

<details>
<summary>Fórmula de projeção</summary>


Para cada área, indicador e denominador, seja $t_s$ o ano do último inquérito e $S_{t_s}$ o seu valor. Para cada ano $t > t_s$:

$$
\hat{C}_t = S_{t_s} + \left(C_{\text{HMIS},t} - C_{\text{HMIS},t_s}\right)
$$

No ano do inquérito, a projeção é igual ao valor do inquérito. Os anos anteriores ao último inquérito não têm projeção. Quando falta a cobertura HMIS no próprio ano do inquérito, a projeção recorre ao último valor de inquérito mais a soma das variações anuais do HMIS desde esse ano. Se os dados HMIS só começarem alguns anos após o último inquérito, o valor do inquérito é transportado ao longo dos anos em falta.

O método mantém o nível do inquérito e segue a tendência do HMIS. Pressupõe que a tendência do HMIS reflete uma alteração real da cobertura, pelo que se torna menos fiável à medida que se afasta do ano do inquérito e quando a qualidade dos dados HMIS se altera.

</details>

### Etapas de execução do fluxo de trabalho

<details>
<summary>Execução passo a passo dos dois módulos</summary>


**Denominadores de cobertura (`m005`)**, para o nível nacional e depois para cada nível subnacional com dados:

1. Carregar os volumes HMIS, os dados de inquérito e os dados do WPP da ONU; filtrar pelo país
2. Verificar os dados de inquérito subnacionais e os nomes das áreas, e baixar o nível de análise quando necessário
3. Somar as contagens HMIS por ano; preparar os valores dos inquéritos (transportados) e os valores do WPP da ONU
4. Construir todos os denominadores e, depois, os denominadores da vitamina A e da vacinação completa
5. Calcular a cobertura para cada indicador e denominador
6. A nível nacional, escolher a cadeia automaticamente e aplicá-la a todos os níveis
7. Guardar os denominadores, os resultados combinados e a tabela de denominador por indicador

**Estimativas de cobertura (`m006`)**, para cada nível com resultados:

1. Ler os resultados combinados de Denominadores de cobertura; ignorar os níveis sem linhas
2. Manter as linhas `best` (com `auto`) ou as linhas da cadeia imposta
3. Calcular as variações anuais da cobertura HMIS
4. Projetar para a frente o último valor de inquérito
5. Combinar a cobertura HMIS, os valores dos inquéritos e as projeções; preencher os anos em falta para que cada série seja contínua
6. Guardar um ficheiro por nível, com um ficheiro vazio para cada nível sem dados

</details>

### Ficheiros de resultados

<details>
<summary>Resultados de Denominadores de cobertura (<code>m005</code>)</summary>


**`M5_denominators_national.csv`, `M5_denominators_admin2.csv`, `M5_denominators_admin3.csv`**

Colunas: `admin_area_1`, `admin_area_2` ou `admin_area_3`, `year`, `denominator` (por exemplo `danc1_livebirth`), `source_indicator` (por exemplo `source_anc1`, `source_wpp`), `target_population` (por exemplo `target_livebirth`), `value` (a população estimada). As linhas começam em 2016.

**`M5_combined_results_national.csv`, `M5_combined_results_admin2.csv`, `M5_combined_results_admin3.csv`**

Colunas: `admin_area_1`, `admin_area_2` ou `admin_area_3`, `year`, `indicator_common_id`, `denominator_best_or_survey`, `value`, `source`, `source_detail`.

- `denominator_best_or_survey` é um nome de denominador (por exemplo `ddelivery_livebirth` ou `dwpp_dpt`), `best` (a cadeia escolhida) ou `survey` (um valor de inquérito)
- `value` é a cobertura expressa como proporção (1 = 100%), ou o valor de inquérito nas linhas `survey`
- `source` e `source_detail` indicam o inquérito e o seu nome ou ano nas linhas `survey`; estão vazias nas outras linhas

Exemplo:

```
admin_area_1  year  indicator_common_id  denominator_best_or_survey  value
Country_Name  2020  penta3               best                        0.853
Country_Name  2020  penta3               survey                      0.842
Country_Name  2020  penta3               ddelivery_dpt               0.853
Country_Name  2020  penta3               dwpp_dpt                    0.821
```

**`M5_selected_denominator_per_indicator.csv`**

Colunas: `indicator_common_id`, `denominator_national`, `denominator_admin2`, `denominator_admin3`. Cada coluna dá o denominador que a cadeia escolhida automaticamente atribui ao indicador nesse nível (por exemplo `danc1_pregnancy` para `anc1` quando é escolhida a cadeia CPN1), ou `NOT_AVAILABLE`. Este ficheiro e o registo de execução são onde fica registada a cadeia escolhida. Denominadores de cobertura faz sempre a escolha automática; uma cadeia imposta em Estimativas de cobertura não altera este ficheiro.

</details>

<details>
<summary>Resultados de Estimativas de cobertura (<code>m006</code>)</summary>


**`M6_coverage_estimation_national.csv`, `M6_coverage_estimation_admin2.csv`, `M6_coverage_estimation_admin3.csv`**

| Coluna | Descrição |
|--------|-------------|
| `admin_area_1` | País |
| `admin_area_2` ou `admin_area_3` | Área subnacional (apenas ficheiros admin2 e admin3) |
| `year` | Ano civil |
| `indicator_common_id` | Código do indicador |
| `denominator` | `best` quando o parâmetro é `auto`; caso contrário, o denominador da cadeia imposta (por exemplo `danc1_pregnancy`) |
| `coverage_cov` | Cobertura calculada a partir dos dados HMIS |
| `coverage_original_estimate` | Valor do inquérito nos anos de inquérito |
| `coverage_avgsurveyprojection` | Valor do inquérito projetado com as tendências do HMIS |
| `survey_raw_source` | Fonte do valor de inquérito (por exemplo `dhs`, `mics`); vazia nas outras linhas |
| `survey_raw_source_detail` | Nome ou ano do inquérito tal como consta dos dados de inquérito; vazio nas outras linhas |

Todos os valores de cobertura são proporções entre 0 e 1, apresentadas em percentagem na plataforma.

</details>

### Salvaguardas e resolução de problemas

<details>
<summary>Salvaguardas incorporadas nos módulos</summary>


- **País**: os dados de inquérito e do WPP da ONU são filtrados pelo código ISO3 do país. Sem dados de inquérito para o país, a execução prossegue apenas com o WPP da ONU, quando disponível.
- **Nível de análise**: sem dados de inquérito subnacionais, a execução recua para o nível nacional apenas. Para a área administrativa 3, os nomes das áreas administrativas 3 do HMIS têm de corresponder às áreas subnacionais dos inquéritos; caso contrário, a execução recua para a área administrativa 2.
- **Nomes das áreas**: quando os nomes das áreas administrativas 2 do HMIS e dos inquéritos não correspondem, a área administrativa 2 é ignorada. Se, em vez disso, os nomes das áreas administrativas 3 do HMIS corresponderem às áreas dos inquéritos, a análise é feita ao nível da área administrativa 3.
- **Indicadores em falta**: o registo de execução lista os indicadores esperados que faltam nos dados HMIS e assinala os identificadores HMIS que diferem apenas em maiúsculas/minúsculas ou pontuação (por exemplo `OPV1`), uma vez que os identificadores são lidos pelo nome exato.
- **Níveis vazios**: um nível sem dados recebe na mesma os seus ficheiros de resultados, vazios mas com as colunas corretas.

</details>

<details>
<summary>Resolução de problemas comuns</summary>


**Sem resultados subnacionais**
Verifique se existem dados de inquérito subnacionais para o país e se os nomes das áreas administrativas correspondem entre o HMIS e os dados de inquérito. O registo de execução indica que níveis foram ignorados e porquê.

**Cobertura acima de 100% para muitos indicadores**
O denominador pode ser demasiado pequeno ou o HMIS pode estar a contar em excesso. Reveja os resultados de Ajustes da qualidade dos dados, compare as cadeias nos resultados combinados e experimente impor outra cadeia.

**Um indicador não aparece nos resultados**
O indicador pode não ter valor de inquérito nesse nível, o seu identificador HMIS pode não corresponder ao identificador esperado ou (no modo `auto`) pode não ter qualquer valor de inquérito, uma vez que as linhas `best` precisam de um.

**A projeção é implausível (abaixo de 0% ou acima de 100%)**
Grandes oscilações na cobertura HMIS passam diretamente para a projeção. Verifique a série HMIS nos anos após o último inquérito.

</details>

<details>
<summary>Verificações de validação</summary>


Após uma execução, verifique:

1. Valores de cobertura fora do intervalo plausível (negativos ou acima de 100%)
2. Lacunas nas séries temporais
3. Se `coverage_cov` e `coverage_avgsurveyprojection` seguem tendências semelhantes
4. Que cadeia foi escolhida, no ficheiro de denominador por indicador ou no registo de execução, e a que distância de 1,0 ficou o rácio mediano de cada cadeia
5. Quanto mudam os resultados quando se impõe outra cadeia
6. Se as tendências subnacionais são coerentes com as nacionais
7. Como se comparam as projeções com um novo inquérito quando este fica disponível

</details>

---

<!--
////////////////////////////////////////////////////////////////////
//                                                                //
//   _____ _     _____ ____  _____    ____ ___  _   _ _____ _   _ //
//  / ____| |   |_   _|  _ \| ____|  / ___/ _ \| \ | |_   _| \ | |//
//  | (___ | |     | | | | | | |__   | |  | | | |  \| | | | |  \| |//
//   \___ \| |     | | | | | |  __|  | |  | | | | . ` | | | | . ` |//
//   ____) | |___ _| |_| |_| | |____ | |__| |_| | |\  | | | | |\  |//
//  |_____/|_____|_____|____/|______| \____\___/|_| \_| |_| |_| \_|//
//                                                                //
//     Editar os diapositivos do workshop abaixo desta linha      //
//                                                                //
////////////////////////////////////////////////////////////////////
-->
















<!-- ═══════════════════════════════════════════════════════════════════════════
     DIAPOSITIVOS CONDENSADOS: Métodos + Interpretação combinados
═══════════════════════════════════════════════════════════════════════════ -->













