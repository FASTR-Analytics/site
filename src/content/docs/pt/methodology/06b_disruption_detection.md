---
title: "Detecção de perturbações"
lastUpdated: 2026-12-22
---

<!-- AUTO-TRANSLATED from 06b_disruption_detection.md -->
<!-- Add REVIEWED marker after human review to protect from overwrite -->



## Contexto e finalidade

Em termos simples, o módulo faz duas perguntas sobre cada unidade sanitária, em cada mês. Primeiro, a unidade enviou o seu relatório? Segundo, quando reportou, quantos serviços prestou em comparação com o que costuma prestar nessa altura do ano? Um total nacional ou distrital pode descer porque algumas unidades não reportaram, ou porque as unidades que reportaram prestaram menos serviços, e só o segundo caso é uma perturbação dos serviços. Para separar os dois, o módulo compara em cada mês os números reportados com os números esperados apenas para as mesmas unidades: uma unidade que não reportou fica de fora dos dois lados. Um mês é assinalado quando o número reportado fica claramente abaixo ou acima do esperado, e esse sinal é um convite a perceber o que aconteceu nesse mês.

### Objetivo do módulo

O módulo Detecção de perturbações identifica os meses em que o volume de um serviço de saúde foi invulgarmente baixo ou invulgarmente elevado, em comparação com o que as unidades que comunicaram dados nesse mês prestariam normalmente. Substitui o método de cartas de controlo e regressão em painel que a FASTR utilizou até 2026, descrito brevemente no fim desta página.

O módulo aplica um modelo bayesiano de duas partes aos dados mensais ao nível das unidades sanitárias. Uma parte modela se cada unidade sanitária apresenta dados num determinado mês. A outra parte modela a quantidade de serviços prestados por uma unidade sanitária quando esta apresenta dados. Manter estas duas questões separadas é a ideia central: uma queda no total nacional pode resultar de unidades sanitárias que deixam de apresentar dados, de unidades sanitárias que prestam menos serviços, ou de ambos, sendo que apenas a segunda situação constitui uma interrupção do serviço.

Para cada indicador, mês e área geográfica, o módulo produz um volume observado, um volume esperado, um intervalo de credibilidade de 95% em torno dessa expectativa e um aviso quando o volume observado fica fora do intervalo.

### Fundamentação analítica

Os volumes agregados de serviço variam por diversas razões: sazonalidade, tendência a longo prazo, abertura ou encerramento de instalações, instalações que deixam de enviar relatórios durante alguns meses e alterações reais na prestação do serviço. As abordagens anteriores modelavam diretamente a série agregada, pelo que um mês em que um décimo das instalações não apresentasse relatórios parecia idêntico a um mês em que todas as instalações prestassem um décimo menos.

A modelação ao nível das unidades sanitárias resolve esta questão. O volume esperado para um mês é calculado apenas a partir das unidades que efetivamente apresentaram relatórios nesse mês, pelo que os valores observados e esperados são comparados com base no mesmo conjunto de unidades. Uma lacuna nos relatórios não cria uma falsa perturbação, e um declínio real entre as unidades que apresentam relatórios não é ocultado pela chegada de uma nova unidade que apresenta relatórios.

A modelação ao nível das unidades sanitárias também lida com a heterogeneidade. Um efeito aleatório por unidade permite que cada unidade tenha o seu próprio nível de referência, pelo que um grande hospital e um pequeno posto de saúde são comparados com o seu próprio histórico, em vez de com uma média nacional.

### Pontos-chave

| Componente | Detalhes |
|-----------|---------|
| **Entradas** | Volumes ajustados ao nível da unidade, provenientes do módulo Ajustes da qualidade dos dados (`M2_adjusted_data.csv`)<br>HMIS bruto (`hmis_ISO3.csv`), apenas para atribuir níveis administrativos às unidades |
| **Resultados** | `M11_disruptions_analysis_admin_area_1.csv` a `_4.csv`: valores observados, esperados, limites de credibilidade de 95%, lacunas de reporte e de prestação de serviços, e sinalizações de défice/excedente por indicador, mês e área<br>`M11_disruptions_analysis.csv`: observado, esperado e as duas lacunas ao nível administrativo mais fino, sem limites de credibilidade, para que a plataforma os possa somar a qualquer nível |
| **Objetivo** | Detetar alterações reais na prestação de serviços entre as unidades sanitárias que comunicam dados, separadamente das alterações na exaustividade dos relatórios |
| **Pré-requisito** | Módulo Ajustes da qualidade dos dados |
| **Método** | Modelo bayesiano de intensidade latente em duas partes (modelo de reporte de Bernoulli e modelo de serviço binomial negativo) ajustado com o INLA |

O modelo foi desenvolvido por Mustapha Wasseja e integrado na plataforma como módulo `m011`.

---

## Fluxo de trabalho analítico

### Visão geral das etapas analíticas

O módulo é executado uma vez por indicador ao nível da unidade sanitária e, em seguida, agrega os resultados a cada nível administrativo. Não é ajustado nenhum modelo separado por província ou distrito.

1. **Carregar os dados ajustados.** As contagens mensais ao nível da unidade sanitária provêm do módulo Ajustes da qualidade dos dados. A contagem utilizada é a contagem não ajustada ou a contagem ajustada para valores atípicos. As contagens imputadas com base na completude são deliberadamente rejeitadas: este módulo modela ele próprio as lacunas nos relatórios, pelo que tem de as identificar nos dados.

2. **Construir a grelha «unidade sanitária por mês».** Para cada indicador, cada unidade sanitária é emparelhada com cada mês do período. Uma célula é marcada como «reportada» quando existe um valor e como «não reportada» nos restantes casos. Os meses anteriores ao primeiro relatório de uma unidade sanitária são omitidos por predefinição, pelo que uma unidade que tenha aberto a meio do período não é considerada «silenciosa» antes de existir.

3. **Aplicar a política do zero.** Algumas instâncias do HMIS armazenam um zero explícito quando uma unidade não reportou qualquer atividade; outras preenchem automaticamente com zero quando nada foi enviado. Uma regra configurável determina quais os zeros que correspondem a relatórios reais e quais são reclassificados como dados em falta.

4. **Ajustar o modelo de reporte (Parte 1).** Um modelo de Bernoulli aplicado à grelha completa estima, para cada unidade e mês, a probabilidade de a unidade apresentar um relatório. O modelo inclui uma tendência temporal linear, termos de sazonalidade de Fourier e um efeito aleatório da unidade.

5. **Ajustar o modelo de serviço (Parte 2).** Um modelo binomial negativo aplicado apenas às células de reporte estima a intensidade latente do serviço para cada unidade e mês, com a mesma tendência, sazonalidade e efeito da unidade.

6. **Agregar aos níveis administrativos.** Para cada área e mês, o volume esperado é a soma das intensidades modeladas nas instalações que comunicaram dados nesse mês. O volume observado é a soma dos valores comunicados por estas. O intervalo de credibilidade de 95% é construído a partir das mesmas instalações.

7. **Assinalar desvios.** Um mês é assinalado como deficitário quando o volume observado está abaixo do limite inferior do intervalo e como excedentário quando está acima do limite superior.

8. **Decompor a diferença.** São calculadas mais duas expectativas para todas as instalações, quer tenham ou não apresentado relatórios, para dividir o défice em relação a um cenário contrafactual de relatórios completos numa parte relativa aos relatórios e numa parte relativa aos serviços.

9. **Gerar resultados.** Um ficheiro por nível administrativo, mais um ficheiro ao nível mais fino com as colunas que se podem somar. Todos são reescritos após cada indicador, de modo a que uma falha numa fase tardia de um período prolongado não faça perder nada do que já foi calculado.

### Pontos-chave de decisão

**Variável de contagem**

O valor predefinido é a contagem ajustada em relação a valores atípicos. A contagem não ajustada está disponível para casos em que o ajuste de valores atípicos não seja considerado fiável. As contagens imputadas para garantir a exaustividade não são oferecidas, uma vez que preenchem as lacunas que o módulo se destina a modelar.

**Termos de sazonalidade**

A sazonalidade é representada por pares de termos seno e cosseno. O valor predefinido de dois pares capta um ciclo anual e um semestral. Indicadores com picos acentuados de campanhas, como a suplementação de vitamina A, podem necessitar de três ou quatro pares.

**Política de zeros**

Estão disponíveis cinco configurações. `all` trata cada zero como um relatório real de atividade nula e é a configuração predefinida. `none` trata cada zero como ausente. O `auto` mantém um zero como valor real apenas quando a unidade sanitária submeteu pelo menos um outro indicador nesse mês, e o `strict` exige adicionalmente que esse outro indicador seja superior a zero, para sistemas que preenchem automaticamente zeros em todos os indicadores de uma só vez. `detect` escolhe entre `all`, `auto` e `strict` com base na proporção e no padrão dos zeros nos dados.

**Instalações novas e encerradas**

Os meses anteriores ao lançamento são excluídos por predefinição. Também é possível definir um período de tolerância para o encerramento presumido: os meses da grelha que se situem a mais de N meses após o último relatório de sempre de uma instalação são excluídos, enquanto os primeiros N meses de silêncio continuam a contar como não comunicados, de modo a que uma verdadeira interrupção na comunicação de dados permaneça visível. Esta opção está desativada por predefinição, uma vez que o silêncio prolongado é ambíguo.

**Intervalos de confiança em níveis detalhados**

Por predefinição, o intervalo para uma área é a soma dos limites do intervalo ao nível da instalação. Este método é rápido e ligeiramente conservador, tornando-se aproximado ao nível distrital e em níveis inferiores. As amostras conjuntas da posteriori fornecem intervalos devidamente calibrados em todos os níveis, com um tempo de execução cerca de dez vezes superior e uma pegada de memória muito maior.

### Resultados da análise e visualização

A plataforma oferece uma métrica de gráfico de banda por nível administrativo e duas métricas que funcionam a qualquer nível. As designações abaixo são as da plataforma.

| Métrica | Ficheiro de resultados | Visualizações predefinidas |
|---------|------------------------|----------------------------|
| Detecção bayesiana — observado vs esperado com IC de 95%, Nacional | `M11_disruptions_analysis_admin_area_1.csv` | Gráfico de perturbações por indicador |
| Mesma métrica, Área administrativa 2 | `M11_disruptions_analysis_admin_area_2.csv` | Gráfico de perturbações por indicador e Área administrativa 2; para uma Área administrativa 2; para um indicador por Área administrativa 2 |
| Mesma métrica, Área administrativa 3 | `M11_disruptions_analysis_admin_area_3.csv` | Gráfico de perturbações por indicador e Área administrativa 3 para uma Área administrativa 2; para uma Área administrativa 3 |
| Mesma métrica, Área administrativa 4 | `M11_disruptions_analysis_admin_area_4.csv` | Gráfico de perturbações por indicador e Área administrativa 4 para uma Área administrativa 3; para uma Área administrativa 4 |
| Diferença entre os serviços observados e esperados (%) | `M11_disruptions_analysis.csv` | Tabelas «Perturbação dos serviços» por Área administrativa 2, 3 e 4; mapas das perturbações por Área administrativa 2 e 3 |
| Serviços observados e esperados | `M11_disruptions_analysis.csv` | Nenhuma; para tabelas e gráficos personalizados |

O gráfico de perturbações apresenta o volume observado como uma linha preta contínua e o volume esperado como uma linha preta tracejada, sobre uma banda cinzenta que representa o intervalo de credibilidade de 95%. Nos pontos em que a linha observada sobe acima da banda, a área entre ambas é sombreada a verde; nos pontos em que fica abaixo da banda, é sombreada a vermelho. Para indicadores em que um aumento é desfavorável, como os óbitos, as cores podem ser invertidas com a opção do gráfico **Inverter vermelho/verde para excedente/défice**, desativada por predefinição.

A diferença em percentagem é (observado − esperado) / esperado, somados sobre as áreas e os meses apresentados. As suas tabelas e mapas predefinidos cobrem por predefinição o último trimestre e são coloridos a 5%, 10% e 20% abaixo ou acima do esperado. Estes patamares de cor são limiares fixos: só o gráfico de perturbações mostra se um desvio sai do intervalo de credibilidade.

---

## Referência detalhada

### Parâmetros de configuração

Os parâmetros são definidos em **Resultados → Predefinições dos módulos** e aplicam-se a todos os pacotes de resultados gerados posteriormente.

| Parâmetro | Opções | Predefinição | Finalidade |
|-----------|---------|---------|---------|
| `SELECTEDCOUNT` | `count_final_none`, `count_final_outliers` | `count_final_outliers` | Variável de contagem a modelar. As contagens imputadas por completude são rejeitadas. |
| `FOURIER_K` | inteiro | `2` | Número de pares seno/cosseno para a sazonalidade. Aumente para 3 ou 4 no caso de indicadores do tipo «campanha». |
| `USE_POSTERIOR_DRAWS` | sim / não | não | Amostras conjuntas da posteriori (500 amostras) para intervalos de credibilidade subnacionais calibrados. Mais lento e com maior consumo de memória em países de grande dimensão. |
| `ZEROS_REAL` | `all`, `detect`, `auto`, `strict`, `none` | `all` | Como são tratados os zeros explícitos. |
| `EXCLUDE_PRELAUNCH` | sim / não | sim | Excluir os meses da grelha anteriores ao primeiro relatório de sempre de uma instalação. |
| `POSTCLOSURE_GRACE` | meses inteiros | `0` (desativado) | Eliminar os meses da grelha que se situem mais de N meses após o último relatório de uma instalação. |

### Especificações de entrada

**`M2_adjusted_data.csv`** (do módulo Ajustes da qualidade dos dados): uma linha por instalação, indicador e mês, com as colunas de contagem ajustadas. Apenas as colunas-chave e a coluna de contagem selecionada são lidas, uma vez que o ficheiro pode exceder 80 milhões de linhas.

**`hmis_ISO3.csv`**: utilizado apenas para consultar os níveis administrativos de cada unidade. O módulo deteta a coluna `admin_area_N` de nível mais baixo presente e produz agregados até esse nível.

### Especificações de saída

Os quatro ficheiros por nível partilham as mesmas colunas, com uma ou mais colunas de área à frente:

| Coluna | Significado |
|--------|---------|
| `admin_area_1` … `admin_area_4` | Identificadores de área para o nível do ficheiro |
| `indicator_common_id` | Indicador |
| `period_id` | Mês, no formato AAAAMM |
| `observed` | Soma dos valores comunicados pelas instalações que comunicaram nesse mês |
| `expected` | Soma da intensidade de serviço modelada nas mesmas instalações |
| `ppi_lwr`, `ppi_upr` | Limites inferior e superior do intervalo de credibilidade de 95% de `expected` |
| `expected_full` | Soma da intensidade modelada em todas as instalações da área, quer tenham ou não comunicado |
| `expected_as` | Soma da intensidade ponderada pela probabilidade de comunicação, em todas as instalações |
| `gap_reporting` | `expected_full − expected_as`: défice atribuível à não comunicação |
| `gap_service` | `expected_as − observed`: défice atribuível à alteração do serviço |
| `flag_deficit` | 1 quando `observed < ppi_lwr` |
| `flag_surplus` | 1 quando `observed > ppi_upr` |
| `mean_p` | Probabilidade média modelada de comunicação entre as unidades da área |
| `n_facilities` | Número de unidades que comunicaram nesse mês |

Os níveis que não existem nos dados do país recebem um ficheiro vazio com as mesmas colunas.

Um quinto ficheiro, `M11_disruptions_analysis.csv`, está ao nível mais fino dos dados do país (área administrativa 4, ou área administrativa 3 quando não existe área administrativa 4). Contém apenas as colunas que se podem somar: `observed`, `expected`, `expected_full`, `expected_as`, `gap_reporting`, `gap_service` e `n_facilities`. A plataforma soma-o a qualquer nível para as duas métricas que não estão ligadas a um nível. Os limites de credibilidade, as sinalizações e `mean_p` ficam nos ficheiros por nível, porque são calculados para cada nível e não se podem somar a partir de um nível mais fino.

### Modelo estatístico

Seja $f$ o índice das instalações e $t$ o índice dos meses.

**Parte 1, comunicação de dados.** O facto de a instalação $f$ comunicar dados no mês $t$ é modelado como

$$
\text{reported}_{f,t} \sim \text{Bernoulli}(p_{f,t}), \qquad
\text{logit}(p_{f,t}) = \alpha + \beta\, z_t + \sum_{k=1}^{K}\left(a_k \sin\tfrac{2\pi k m_t}{12} + b_k \cos\tfrac{2\pi k m_t}{12}\right) + u_f
$$

onde $z_t$ é o índice temporal padronizado, $m_t$ o mês civil, $K$ o número de pares de Fourier e $u_f$ um efeito aleatório independente da unidade.

**Parte 2, serviço.** Para as células em que existe um relatório, a contagem é modelada como

$$
y_{f,t} \sim \text{NegBin}(\mu_{f,t}, \phi), \qquad
\log(\mu_{f,t}) = \alpha' + \beta' z_t + \sum_{k=1}^{K}\left(a'_k \sin\tfrac{2\pi k m_t}{12} + b'_k \cos\tfrac{2\pi k m_t}{12}\right) + v_f
$$

com o seu próprio efeito aleatório da instalação $v_f$ e um parâmetro de sobredispersão $\phi$. A família binomial negativa acomoda a variação extra-Poisson típica das contagens nas instalações.

**Distribuições a priori e ajuste.** Ambos os efeitos aleatórios de instalação utilizam uma distribuição a priori de complexidade penalizada na sua precisão, com $P(\sigma > 1) = 0.01$. Ambos os modelos são ajustados com a aproximação de Laplace aninhada integrada (INLA), o que fornece marginais a posteriori sem amostragem de Monte Carlo por cadeias de Markov e torna viável um modelo por instalação para dezenas de milhares de instalações.

**Linha de base esperada e intervalo.** Para uma área $A$ e um mês $t$, sendo $R_{A,t}$ o conjunto de instalações em $A$ que reportaram em $t$:

$$
\text{expected}_{A,t} = \sum_{f \in R_{A,t}} \tilde\mu_{f,t}
$$

onde $\tilde\mu_{f,t}$ é a mediana a posteriori de $\mu_{f,t}$. O intervalo predefinido soma os quantis de 2,5% e 97,5% ao nível da unidade sanitária sobre o mesmo conjunto. Com amostras conjuntas da posteriori, somam-se 500 amostras de $\mu$ em cada área e mês e, em vez disso, consideram-se os quantis de 2,5% e 97,5% dessas somas.

**Decomposição da diferença.** Para cada célula da grelha, incluindo os meses sem dados, é reconstruída uma intensidade prevista $\hat\mu_{f,t}$ a partir dos efeitos fixos e do efeito da instalação. Em seguida,

$$
\text{expected\_full}_{A,t} = \sum_{f \in A} \hat\mu_{f,t}, \qquad
\text{expected\_as}_{A,t} = \sum_{f \in A} \tilde p_{f,t}\,\hat\mu_{f,t}
$$

e as duas diferenças resultam conforme definido na tabela de resultados. Os indicadores são sempre calculados em relação a `expected`, nunca em relação a estes cenários contrafactuais.

### Interpretação

- Um mês com `flag_deficit = 1` significa que as unidades que reportaram prestaram menos do que o limite inferior do volume esperado, após ter em conta a tendência, a sazonalidade e as diferenças entre unidades. Como o observado e o esperado abrangem as mesmas unidades, a sinalização não se deve a unidades que deixaram de reportar. É um sinal a investigar, não a prova de um declínio: o intervalo descreve a incerteza sobre o volume esperado, não o intervalo em que as contagens reportadas caem normalmente, pelo que a variação normal de um mês para o outro também pode produzir uma sinalização.
- Um mês com `flag_surplus = 1` é o caso inverso, por exemplo uma campanha ou uma recuperação.
- Um mês dentro da banda não é sinalizado e não deve ser interpretado como um sinal, mesmo que o total bruto tenha variado.
- Um valor elevado de `gap_reporting` ao lado de um valor baixo de `gap_service` significa que a lacuna no total bruto se deve, na sua maioria, à falta de relatórios, sendo uma questão de qualidade dos dados e não de prestação de serviços.
- O `mean_p` acompanha a completude dos relatórios tal como o modelo a percebe.

Os últimos meses da série merecem cautela por uma razão diferente: os relatórios atrasados chegam após a execução da análise, pelo que os valores observados mais recentes podem ser revistos em alta num pacote posterior.

### Notas de utilização

- **Tempo de execução e memória.** Cada indicador ajusta dois modelos ao nível da unidade. Numa rede de grande dimensão, uma execução demora várias horas. O intervalo de soma marginal predefinido é a escolha prática para pacotes de rotina; as amostras conjuntas devem ser reservadas para uma análise específica de alguns indicadores.
- **Robustez.** Um indicador que não converge ou que apresenta dados degenerados é ignorado, com uma mensagem no registo de geração, e a execução continua. Os resultados são atualizados após cada indicador.
- **Escolha da política de zeros.** Observe a proporção de zeros nos dados ajustados e verifique se os meses de instalação com valores totalmente nulos abrangem vários indicadores ao mesmo tempo. Se os zeros forem raros, o `all` é a escolha certa. Se o sistema preencher com zeros em massa, utilize o `strict` ou deixe que o `detect` escolha.
- **Relação com os módulos de qualidade dos dados.** Uma vez que o módulo modela o próprio relatório, deve ser alimentado com contagens que ainda contenham as lacunas de reporte. Executá-lo com contagens imputadas com base na completude faria com que todos os meses parecessem totalmente reportados e removeria a informação de que a Parte 1 necessita.

### Leitura adicional

- Rue, H., Martino, S. e Chopin, N. (2009). Inferência bayesiana aproximada para modelos gaussianos latentes utilizando aproximações de Laplace aninhadas integradas. *Journal of the Royal Statistical Society: Series B*, 71(2), 319–392.
- Simpson, D., Rue, H., Riebler, A., Martins, T. G. e Sørbye, S. H. (2017). Penalização da complexidade dos componentes do modelo: uma abordagem fundamentada e prática para a construção de distribuições a priori. *Statistical Science*, 32(1), 1–28.


---

## Método anterior (cartas de controlo, utilizado até 2026)

Até 2026, a FASTR detetava perturbações com cartas de controlo e regressão em painel aplicadas aos volumes de serviços somados por província ou distrito. Esse método foi substituído pelo modelo bayesiano descrito acima porque modelava o total da área e não cada unidade sanitária. Os relatórios em falta eram preenchidos e depois modelados com o resto, pelo que um mês em que algumas unidades não reportaram podia parecer uma quebra nos serviços, e os desvios eram avaliados face a limiares fixos e não face à incerteza do modelo. Os resultados dos dois métodos não são diretamente comparáveis: os valores de perturbação dos relatórios produzidos com o método anterior não devem ser postos lado a lado com os do módulo Detecção de perturbações. O código do método anterior continua no histórico do repositório [FASTR-Analytics/modules](https://github.com/FASTR-Analytics/modules), como módulo `m003`.

| | Método anterior | Método bayesiano |
|---|---|---|
| **Unidade modelada** | Total do distrito ou da província | Cada unidade sanitária |
| **Relatórios em falta** | Preenchidos e depois modelados | Modelados como pergunta separada |
| **Volume esperado** | Tendência + época sobre o total | Tendência + época + nível próprio de cada unidade |
| **Incerteza** | Limiares fixos | Intervalo de credibilidade de 95% |
| **Uma unidade deixa de reportar** | Parece uma quebra | Retirada dos dois lados da comparação |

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
//            Editar os diapositivos abaixo desta linha                //
//                                                                //
////////////////////////////////////////////////////////////////////
-->






