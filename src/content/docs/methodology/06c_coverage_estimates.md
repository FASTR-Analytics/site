---
title: "Coverage estimates"
lastUpdated: 2026-12-24
---

## Background and purpose

### Objective of the module

Coverage estimation quantifies health service coverage by combining adjusted service volumes from the Health Management Information System (HMIS), population projections from the United Nations World Population Prospects (UN WPP), and household survey data. The survey data currently come mainly from the Demographic and Health Surveys (DHS) and the Multiple Indicator Cluster Surveys (MICS), and other nationally representative surveys can be added as they become available. The result is the share of the target population that received a given health service, a standardized measure of service reach for monitoring, comparison, and further analysis.

The work is split across two modules that always run in sequence:

- **Coverage denominators** (part 1) builds the target populations (denominators) in several ways, computes coverage with each of them, and picks one denominator chain for the whole analysis by comparing the chains with UN WPP.

- **Coverage estimates** (part 2) applies the chosen chain, or a chain the user forces instead, and extends survey coverage into years without a survey using trends in the HMIS data.

Together, the two modules convert administrative service volumes into coverage estimates that can be followed over time and compared across geographic levels.

### Analytical rationale

Health service coverage is a core metric for assessing health system performance and equity. The Data quality adjustments module produces adjusted service volumes, but these figures on their own do not say how far services reach the people they are meant for. Coverage estimates put service delivery in context by relating service volumes to population need.

The modules address four challenges:

- **Multiple data sources**: HMIS data are combined with survey data and UN population projections

- **Denominator uncertainty**: different ways of estimating target populations give different results, so several are built and compared

- **Temporal gaps**: surveys take place every three to five years; the modules project estimates for the years in between using HMIS trends

- **Subnational analysis**: coverage can be followed at national, regional, and district levels

### Key points

| Component | Details |
|-----------|---------|
| **Inputs** | Adjusted HMIS service volumes (national and subnational) from the Data quality adjustments module<br>Survey coverage data (DHS, MICS and other surveys) and UN WPP population data, imported by the platform as pinned copies |
| **Outputs** | **Coverage denominators**: target populations for every denominator option, coverage with every option, and the denominator the chosen chain assigns to each indicator<br>**Coverage estimates**: final coverage per indicator and year, with HMIS-based, survey, and projected survey values side by side |
| **Purpose** | Estimate health service coverage by relating service volumes to target populations, anchored to survey values and checked against UN population projections |

> **Reminder: HMIS input must be counts, not coverage %**
>
> Coverage estimation works by dividing the number of services delivered (the **count** flowing through the data quality modules) by a target-population denominator that the platform builds itself. If your original HMIS extract contained pre-calculated coverage rates instead of service counts, there is nothing for this module to compute — the count is the numerator, and the platform supplies the denominator. See [Data extraction](../02_data_extraction/) for what to pull from your HMIS.

---

## Analytical workflow

### Overview of analytical steps

#### Part 1: Coverage denominators

**Step 1: Load and prepare data sources**
The module loads the adjusted HMIS volumes, the survey data, and the UN WPP data for the country. HMIS volumes are summed from months to years, and the number of reporting months is kept. For each year, the survey value used to build denominators comes from the surveys carried out that year (DHS first, then other surveys, then MICS) and is carried forward until the next survey.

**Step 2: Calculate several denominator options**
Each HMIS entry-point service gives its own estimate of the target population. The service volume is divided by the survey coverage for that service. For example, if 10,000 women received ANC1 and the survey says ANC1 coverage is 80%, the estimated number of pregnancies is 10,000 ÷ 0.80 = 12,500. From that starting point, demographic rates (pregnancy loss, twins, stillbirths, neonatal and post-neonatal mortality) give the other target populations: deliveries, births, live births, infants eligible for DPT, and children eligible for measles vaccines. At national level, a further set of denominators is built from UN WPP population projections.

**Step 3: Calculate coverage for each denominator**
Coverage is the service volume divided by each denominator option, so every indicator gets several coverage estimates, one per denominator.

**Step 4: Choose one denominator chain**
At national level, the module compares each HMIS-based chain (ANC1, delivery, Penta1) with UN WPP for the same target populations (pregnancies, live births, infants eligible for DPT). For each chain it takes the median of the ratios between the chain's values and the UN WPP values, and it picks the chain whose median ratio is closest to 1.0. The comparison uses every year in which both the chain value and the UN WPP value exist, for all three target populations, so it is not limited to survey years. The BCG chain is national-only and is left out of this automatic choice; it can only be chosen by hand. UN WPP is the yardstick for the comparison and is never itself chosen as the denominator. Surveys are not used to choose the chain.

**Step 5: Apply the chain to every indicator and geography**
The chosen chain is used for all indicators and for admin area 2 and admin area 3 as well as national level, so one consistent source feeds every geography. If no UN WPP values overlap with any chain, the module uses the delivery chain and writes a warning in the run log.

**Step 6: Save outputs**
The module saves the target populations for every denominator option, coverage for every option together with the chosen chain's coverage (marked `best`) and the survey values, and a table of the denominator the chain assigns to each indicator at each level.

#### Part 2: Coverage estimates

**Step 1: Choose the denominator**
The module has one setting, **Denominator to use for all coverage calculations**. The default, `auto`, keeps the chain chosen by the Coverage denominators module. The other options (`anc1`, `delivery`, `bcg`, `penta1`) force that chain for every indicator and every geographic level.

**Step 2: Keep the chosen chain**
The module keeps the coverage rows of the chosen chain and sets the survey values aside. This gives one HMIS-based coverage value per indicator, year, and area.

**Step 3: Find the survey anchor**
For each area and indicator, the most recent survey value is the anchor for the projection.

**Step 4: Project survey coverage forward**
For each year after the last survey, the projection is the last survey value plus the change in HMIS-based coverage since the survey year: last survey value + (HMIS coverage this year − HMIS coverage in the survey year). This keeps the level set by the survey and follows the trend seen in the HMIS data.

**Step 5: Combine and save**
Each output row holds three values side by side: the HMIS-based coverage, the survey value where a survey took place that year, and the projected survey value. One file is saved per geographic level.

### Key decision points

**1. Choice of denominator chain**

The Coverage denominators module picks one chain by comparing the HMIS-based chains with UN WPP at national level, and that chain is used for every indicator and every geographic level. In the Coverage estimates module, the setting **Denominator to use for all coverage calculations** keeps this choice (`auto`) or forces another chain (`anc1`, `delivery`, `bcg`, or `penta1`). The choice decides whether all coverage figures rest on, for example, ANC1 visits or Penta1 doses. When the setting is `auto`, the output's `denominator` column says `best` and does not name the chain; the chain used is listed in the Coverage denominators output that gives the denominator per indicator, and in its run log.

**2. Gaps between surveys**

Household surveys are carried out at irregular intervals, typically every three to five years. To build denominators, the Coverage denominators module carries each survey value forward until the next survey, which assumes constant coverage in between. The Coverage estimates module then projects coverage forward with HMIS trends, so changes in service delivery show in the years without a survey.

**3. National and subnational data**

Subnational coverage needs both subnational HMIS volumes and subnational survey values:

- If the survey data hold no subnational values for the country, the analysis falls back to national level only. The subnational output files are still written, but empty.

- If an indicator has no subnational survey value in an area, the national value is **not** used in its place. No HMIS-based denominator can be built for that indicator there, and it does not appear in the subnational outputs.

- If the BCG chain is forced, there are no subnational results, because the BCG chain is computed at national level only.

Two survey fallbacks apply at every level. When skilled birth attendance (SBA) has no survey value, the delivery value is used. For postnatal care, `pnc1` and `pnc1_mother` share the mothers' survey value: when one of them has no survey value, the other's is used. `pnc1_newborn` has no fallback.

**4. Demographic adjustments**

Each indicator has its own target population, such as pregnant women for antenatal care or surviving infants for vaccination. The modules move between target populations with demographic rates for pregnancy loss, twins, stillbirths, and mortality. These rates are settings of the Coverage denominators module, with default values that countries can replace with their own.

### Data processing and outputs

**Input integration**

The modules combine annual HMIS service volumes by area, survey coverage values carried forward between survey years, and UN WPP population projections for the country.

**Denominator construction**

From the relationship between HMIS service volumes and survey coverage, the module derives HMIS-implied denominators: the population size consistent with the services delivered and the coverage the survey found. Demographic rates then turn each one into the target population of every other indicator.

**Coverage calculation**

Coverage is calculated with every denominator option. The chain used in the final estimates is chosen by its closeness to UN WPP at national level. The gap between each coverage value and the survey value is also computed, for review only; it plays no part in the choice.

**Temporal projection**

For years after the most recent survey, coverage is projected by adding the HMIS-based change since the survey year to the last survey value.

---

### Analysis outputs and visualization

Coverage estimates are shown at three geographic levels:

**1. Coverage calculated from HMIS data (national)**

National coverage trends, comparing HMIS-based estimates with survey values.

![Coverage calculated from HMIS data at national level.](/methodology/resources/default_outputs/Module4_1_Coverage_HMIS_National.png)

**2. Coverage calculated from HMIS data (admin area 2)**

Coverage at the first subnational level (**admin_area_2**), showing differences between regions.

![Coverage calculated from HMIS data at admin area 2 level.](/methodology/resources/default_outputs/Module4_2_Coverage_HMIS_Admin2.png)

**3. Coverage calculated from HMIS data (admin area 3)**

Coverage at a finer subnational level (**admin_area_3**), for more local monitoring.

![Coverage calculated from HMIS data at admin area 3 level.](/methodology/resources/default_outputs/Module4_3_Coverage_HMIS_Admin3.png)

**Interpretation guide**

The coverage charts show up to three series:

- **Survey-based estimate (when available)**: the DHS, MICS, or other survey value, shown in survey years
- **Projected survey estimate (when survey data is missing)**: the last survey value carried forward with HMIS trends
- **Coverage calculated from HMIS data**: service volume divided by the chosen denominator

Coverage is shown as a percentage. Values above 100% point to a denominator that is too small or to over-reporting.

---

## Detailed reference

This section describes how the two modules compute their results, for analysts who want to check the method or read the output files. The settings are set by an administrator in **Module defaults** in the platform. In the code, Coverage denominators is module `m005` (it needs the adjusted data from `m002`, Data quality adjustments) and Coverage estimates is module `m006` (it needs `m005`). Output files from `m005` start with `M5_` and those from `m006` with `M6_`.

### Settings

<details>
<summary>Coverage denominators (<code>m005</code>) settings</summary>


| Setting in the platform | Code name | Default |
|---|---|---|
| Count value to use | `SELECTED_COUNT_VARIABLE` | Count (adjusted for outliers), `count_final_outliers` |
| Level to calculate coverage for | `ANALYSIS_LEVEL` | National and admin area 2, `NATIONAL_PLUS_AA2` |
| Pregnancy loss rate | `PREGNANCY_LOSS_RATE` | 0.03 |
| Twin rate | `TWIN_RATE` | 0.015 |
| Stillbirth rate | `STILLBIRTH_RATE` | 0.02 |
| Neonatal mortality rate | `P1_NMR` | 0.03 |
| Postneonatal mortality rate | `P2_PNMR` | 0.02 |
| Infant mortality rate | `INFANT_MORTALITY_RATE` | 0.05 |
| Under 5 mortality rate | `UNDER5_MORTALITY_RATE` | 0.07 |

The count options are Count (unadjusted), Count (adjusted for outliers), Count (adjusted for completeness), and Count (adjusted for outliers and completeness). The level options are National only, National and admin area 2, and National, admin area 2, and admin area 3. Rates are proportions (0.03 = 3%, or 30 per 1,000). Country-specific rates can be taken from DHS reports, the UN Inter-agency Group for Child Mortality Estimation (UN IGME), or national vital statistics.

</details>

<details>
<summary>Coverage estimates (<code>m006</code>) setting</summary>


| Setting in the platform | Code name | Default | Options |
|---|---|---|---|
| Denominator to use for all coverage calculations | `DENOMINATOR_CHAIN` | `auto` | `auto`, `anc1`, `delivery`, `bcg`, `penta1` |

`auto` uses the chain chosen by Coverage denominators. Any other value forces that chain for every indicator and level; `bcg` gives national results only. The geographic levels come from the Coverage denominators run: Coverage estimates processes every level for which that run produced results.

</details>

### Input data

<details>
<summary>Input files and survey source rules</summary>


**HMIS volumes** come from Data quality adjustments: `M2_adjusted_data_national.csv` and `M2_adjusted_data_admin_area.csv`. Monthly counts are summed to years, and the number of reporting months per year (`nummonth`) is kept.

**Survey data** (`survey_data_unified.csv`) and **UN WPP data** (`population_estimates_only.csv`) are files pinned with the module. The platform fetches and checks them when the module is installed or updated and copies them into the run; nothing is downloaded while the module runs. Both are filtered to the country's ISO3 code. Survey values are proportions between 0 and 1. Survey years from 2000 to the current year are used.

**Which survey value is used.** Two rules apply:

- For the denominators, only surveys actually carried out in a given year count, in the order DHS, then other surveys, then MICS. Modelled estimates (WUENIC, UN IGME, UN WPP, or rows marked as modelled) are left out. The chosen value is carried forward until the next survey year.
- For the survey points shown next to the coverage estimates, the order is DHS, then MICS, then other surveys, and modelled estimates are used only in a year with no real survey.

Mortality rates from the survey data (neonatal and infant) follow one source for the whole series: DHS if the country has any, otherwise the next available source, usually UN IGME. They are used only for the UN WPP measles denominators (see below). Post-neonatal mortality is infant mortality minus neonatal mortality.

**UN WPP variables** used: crude birth rate (`crudebr_unwpp`), total population (`poptot_unwpp`), and under-1 population (`totu1pop_unwpp`).

</details>

### Denominator calculations

#### The demographic cascade

Denominators follow the biological sequence from pregnancy to the target population of each service. With the default rates, 10,000 pregnancies give:

```
Pregnancies:                                   10,000
→ Deliveries (pregnancy loss 3%):              10,000 × (1 − 0.03)        =  9,700
→ Births (twins add births, twin rate 1.5%):    9,700 ÷ (1 − 0.5 × 0.015)  =  9,773
→ Live births (stillbirth 2%):                  9,773 × (1 − 0.02)         =  9,578
→ Eligible for DPT (neonatal mortality 3%):     9,578 × (1 − 0.03)         =  9,290
→ Eligible for measles 1 (post-neonatal 2%):    9,290 × (1 − 0.02)         =  9,105
```

The twin step increases the number: one delivery of twins gives two births. Chains that start lower in the cascade (delivery, BCG, Penta1) run the same steps in reverse to reach the earlier populations.

#### Chains built from HMIS services

Each chain starts from an HMIS count divided by the survey coverage of the same service, where coverage is a proportion between 0 and 1:

$$
d_{\text{entry}} = \frac{\text{count}_{\text{service}}}{\text{survey coverage}_{\text{service}}}
$$

The table shows the entry point of each chain and the target populations it produces. All chains are computed at every geographic level except BCG, which is national only.

| Chain | Entry point | Target populations produced |
|---|---|---|
| ANC1 (`danc1_`) | Pregnancies | pregnancy, delivery, birth, livebirth, dpt, measles1, measles2 |
| Delivery (`ddelivery_`) | Live births | livebirth, birth, pregnancy, dpt, measles1, measles2 |
| SBA (`dsba_`) | Live births | same as delivery |
| Live births (`dlivebirths_`) | Live births | livebirth, pregnancy, delivery, birth, dpt, measles1, measles2 |
| Penta1 (`dpenta1_`) | Infants eligible for DPT | dpt, livebirth, birth, pregnancy, measles1, measles2 |
| BCG (`dbcg_`, national only) | Live births | livebirth, birth, pregnancy, dpt, measles1, measles2 |

Every chain with a live-birth value also gets vitamin A and full immunization denominators (see below). Only the ANC1, delivery, Penta1, and BCG chains can be chosen for the final estimates.

<details>
<summary>Formulas for the HMIS-based chains</summary>


With PL = pregnancy loss rate, TW = twin rate, SB = stillbirth rate, NMR = neonatal mortality rate, and PNMR = post-neonatal mortality rate (the module settings):

**Moving down the cascade** (used by the ANC1 chain):

$$
\text{delivery} = \text{pregnancy} \times (1 - PL)
$$

$$
\text{birth} = \frac{\text{delivery}}{1 - 0.5 \times TW}
$$

$$
\text{livebirth} = \text{birth} \times (1 - SB)
$$

**Moving up the cascade** (used by the delivery, SBA, BCG, and Penta1 chains):

$$
\text{birth} = \frac{\text{livebirth}}{1 - SB}
$$

$$
\text{pregnancy} = \frac{\text{birth} \times (1 - 0.5 \times TW)}{1 - PL}
$$

For the Penta1 chain, live births come first from the DPT-eligible population:

$$
\text{livebirth} = \frac{\text{dpt}}{1 - NMR}
$$

The live-births chain computes pregnancies directly as livebirth × (1 − 0.5 × TW) ÷ ((1 − SB) × (1 − PL)), which gives the same result, and then deliveries as pregnancy × (1 − PL).

**Vaccination target populations** (all HMIS chains):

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
<summary>Formulas for the UN WPP denominators (national only)</summary>


UN WPP denominators (`dwpp_`) are built from population projections instead of service volumes:

$$
d_{\text{wpp-livebirth}} = \frac{\text{crude birth rate}}{1000} \times \text{total population}
$$

$$
d_{\text{wpp-pregnancy}} = \frac{d_{\text{wpp-livebirth}}}{1 - SB} \times \frac{1 - 0.5 \times TW}{1 - PL}
$$

$$
d_{\text{wpp-dpt}} = \text{under-1 population}
$$

$$
d_{\text{wpp-measles1}} = \text{under-1 population} \times \left(1 - \frac{\text{NMR}_{\text{survey}}}{1000}\right)
$$

$$
d_{\text{wpp-measles2}} = \text{under-1 population} \times \left(1 - \frac{\text{NMR}_{\text{survey}}}{1000}\right) \times \left(1 - \frac{2 \times \text{PNMR}_{\text{survey}}}{1000}\right)
$$

The measles formulas use the neonatal and post-neonatal mortality rates per 1,000 from the survey data, not the module settings. When a year has fewer than 12 months of HMIS data, the UN WPP denominators are scaled by months reported ÷ 12 so that they match the period the volumes cover.

</details>

<details>
<summary>Vitamin A and full immunization denominators</summary>


For every live-birth denominator (from any chain, including UN WPP):

$$
d_{\text{vitaminA}} = d_{\text{livebirth}} \times (1 - \text{under-5 mortality rate}) \times 4.5
$$

$$
d_{\text{fully immunized}} = d_{\text{livebirth}} \times (1 - \text{infant mortality rate})
$$

The factor 4.5 is the length in years of the vitamin A age range (6–59 months).

</details>

#### Which denominator each indicator uses

| Target population | Indicators |
|---|---|
| pregnancy | anc1, anc4 |
| livebirth | delivery, sba, bcg, pnc1, pnc1_mother, pnc1_newborn |
| dpt | penta1, penta2, penta3, opv1, opv2, opv3, pcv1, pcv2, pcv3, rota1, rota2, ipv1, ipv2 |
| measles1 | measles1 |
| measles2 | measles2 |
| vitaminA | vitaminA |
| fully_immunized | fully_immunized |

Coverage is the HMIS count divided by the denominator, as a proportion. Years in which the count is zero give no coverage value.

A chain's own entry indicator is circular: ANC1 coverage measured against the ANC1 chain is simply the ANC1 survey value. These rows (for example `danc1_pregnancy` for `anc1`) are left out of the list of coverage by denominator. They remain in the `best` rows when the ANC1 chain is chosen automatically, and they are absent when the chain is forced by hand.

### Chain selection

<details>
<summary>How the automatic choice works</summary>


$$
\text{chosen chain} = \arg \min_{c} \left| \operatorname{median}_{t,p} \left( \frac{D_{c,p,t}}{D_{\text{wpp},p,t}} \right) - 1 \right|
$$

where $D_{c,p,t}$ is the national denominator of chain $c$ for target population $p$ in year $t$, $D_{\text{wpp},p,t}$ the matching UN WPP value, $c$ one of ANC1, delivery, or Penta1, and $p$ one of pregnancy, live birth, and DPT-eligible. Only pairs where both values are positive count, and all years where both exist are pooled.

- BCG is left out because it is national only; it can still be forced.
- UN WPP is the yardstick and cannot be chosen.
- If there is no UN WPP denominator, or no chain overlaps with UN WPP, the delivery chain is used and a warning is written to the run log.
- The gap between each coverage value and the survey value is computed for review only.
- The run log prints each chain's median ratio and the chain chosen.

In the combined results, the chosen chain's coverage is repeated under the label `best`, so that Coverage estimates can pick it without knowing which chain it is. `best` rows exist only for indicator-years with a survey value (observed or carried forward) for that indicator.

</details>

### Survey projection

<details>
<summary>Projection formula</summary>


For each area, indicator, and denominator, let $t_s$ be the year of the last survey and $S_{t_s}$ its value. For each year $t > t_s$:

$$
\hat{C}_t = S_{t_s} + \left(C_{\text{HMIS},t} - C_{\text{HMIS},t_s}\right)
$$

In the survey year the projection equals the survey value. Years before the last survey have no projection. When HMIS coverage is missing in the survey year itself, the projection falls back to the last survey value plus the sum of the year-on-year HMIS changes since that year. If HMIS data only start a few years after the last survey, the survey value is carried over the gap years.

The method keeps the level of the survey and follows the HMIS trend. It assumes the HMIS trend reflects real change in coverage, so it becomes less reliable further from the survey year and when HMIS data quality changes.

</details>

### Workflow execution steps

<details>
<summary>Step-by-step run of both modules</summary>


**Coverage denominators (`m005`)**, for national level and then for each subnational level that has data:

1. Load the HMIS volumes, survey data, and UN WPP data; filter to the country
2. Check the subnational survey data and area names, and lower the analysis level when needed
3. Sum HMIS counts to years; prepare survey values (carried forward) and UN WPP values
4. Build every denominator, then the vitamin A and full immunization denominators
5. Compute coverage for every indicator and denominator
6. At national level, choose the chain automatically and apply it to all levels
7. Save the denominators, combined results, and denominator-per-indicator table

**Coverage estimates (`m006`)**, for each level with results:

1. Read the combined results of Coverage denominators; skip levels with no rows
2. Keep the `best` rows (with `auto`) or the rows of the forced chain
3. Compute year-on-year changes in HMIS coverage
4. Project the last survey value forward
5. Combine HMIS coverage, survey values, and projections; fill gap years so each series is continuous
6. Save one file per level, with an empty file for each level without data

</details>

### Output files

<details>
<summary>Coverage denominators (<code>m005</code>) outputs</summary>


**`M5_denominators_national.csv`, `M5_denominators_admin2.csv`, `M5_denominators_admin3.csv`**

Columns: `admin_area_1`, `admin_area_2` or `admin_area_3`, `year`, `denominator` (for example `danc1_livebirth`), `source_indicator` (for example `source_anc1`, `source_wpp`), `target_population` (for example `target_livebirth`), `value` (the estimated population). Rows start in 2016.

**`M5_combined_results_national.csv`, `M5_combined_results_admin2.csv`, `M5_combined_results_admin3.csv`**

Columns: `admin_area_1`, `admin_area_2` or `admin_area_3`, `year`, `indicator_common_id`, `denominator_best_or_survey`, `value`, `source`, `source_detail`.

- `denominator_best_or_survey` is a denominator name (for example `ddelivery_livebirth` or `dwpp_dpt`), `best` (the chosen chain), or `survey` (a survey value)
- `value` is coverage as a proportion (1 = 100%), or the survey value on `survey` rows
- `source` and `source_detail` give the survey and its name or year on `survey` rows; they are empty on other rows

Example:

```
admin_area_1  year  indicator_common_id  denominator_best_or_survey  value
Country_Name  2020  penta3               best                        0.853
Country_Name  2020  penta3               survey                      0.842
Country_Name  2020  penta3               ddelivery_dpt               0.853
Country_Name  2020  penta3               dwpp_dpt                    0.821
```

**`M5_selected_denominator_per_indicator.csv`**

Columns: `indicator_common_id`, `denominator_national`, `denominator_admin2`, `denominator_admin3`. Each column gives the denominator the automatically chosen chain assigns to the indicator at that level (for example `danc1_pregnancy` for `anc1` when the ANC1 chain is chosen), or `NOT_AVAILABLE`. This file and the run log are where the chosen chain is recorded. Coverage denominators always makes the automatic choice; a chain forced in Coverage estimates does not change this file.

</details>

<details>
<summary>Coverage estimates (<code>m006</code>) outputs</summary>


**`M6_coverage_estimation_national.csv`, `M6_coverage_estimation_admin2.csv`, `M6_coverage_estimation_admin3.csv`**

| Column | Description |
|--------|-------------|
| `admin_area_1` | Country |
| `admin_area_2` or `admin_area_3` | Subnational area (admin2 and admin3 files only) |
| `year` | Calendar year |
| `indicator_common_id` | Indicator code |
| `denominator` | `best` when the setting is `auto`; otherwise the forced chain's denominator (for example `danc1_pregnancy`) |
| `coverage_cov` | Coverage calculated from HMIS data |
| `coverage_original_estimate` | Survey value in survey years |
| `coverage_avgsurveyprojection` | Survey value projected with HMIS trends |
| `survey_raw_source` | Survey source of the survey value (for example `dhs`, `mics`); empty on other rows |
| `survey_raw_source_detail` | Survey name or year as given in the survey data; empty on other rows |

All coverage values are proportions between 0 and 1, shown as percentages in the platform.

</details>

### Safeguards and troubleshooting

<details>
<summary>Safeguards built into the modules</summary>


- **Country**: survey and UN WPP data are filtered to the country's ISO3 code. With no survey data for the country, the run goes on with UN WPP only, where available.
- **Analysis level**: with no subnational survey data, the run falls back to national only. For admin area 3, HMIS admin area 3 names must match the subnational survey areas, otherwise the run falls back to admin area 2.
- **Area names**: when HMIS and survey admin area 2 names do not match, admin area 2 is skipped. If the HMIS admin area 3 names match the survey areas instead, the analysis runs at admin area 3.
- **Missing indicators**: the run log lists expected indicators missing from the HMIS data, and points out HMIS ids that differ only by case or punctuation (for example `OPV1`), since ids are read by exact name.
- **Empty levels**: a level without data still gets its output files, empty but with the right columns.

</details>

<details>
<summary>Troubleshooting common issues</summary>


**No subnational results**
Check that subnational survey data exist for the country and that admin area names match between the HMIS and the survey data. The run log says which levels were skipped and why.

**Coverage above 100% for many indicators**
The denominator may be too small or the HMIS may over-count. Review the Data quality adjustments results, compare the chains in the combined results, and try forcing another chain.

**An indicator is missing from the results**
The indicator may have no survey value at that level, its HMIS id may not match the expected id, or (in `auto` mode) it may have no survey value at all, since `best` rows need one.

**Projection is implausible (below 0% or above 100%)**
Large swings in HMIS coverage carry straight into the projection. Check the HMIS series for the years after the last survey.

</details>

<details>
<summary>Validation checks</summary>


After a run, check:

1. Coverage values outside the plausible range (negative or above 100%)
2. Gaps in the time series
3. Whether `coverage_cov` and `coverage_avgsurveyprojection` follow similar trends
4. Which chain was chosen, in the denominator-per-indicator file or the run log, and how far each chain's median ratio was from 1.0
5. How much the results change when another chain is forced
6. Whether subnational trends are consistent with national ones
7. How projections compare with a new survey when one becomes available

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
//            Edit workshop slides below this line                //
//                                                                //
////////////////////////////////////////////////////////////////////
-->
















<!-- ═══════════════════════════════════════════════════════════════════════════
     CONDENSED SLIDES: Methods + Interpretation Combined
═══════════════════════════════════════════════════════════════════════════ -->













