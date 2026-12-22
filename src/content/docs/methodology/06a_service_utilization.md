---
title: "Service utilization analysis"
lastUpdated: 2026-12-21
---

## Background and purpose

### Objective of the module

The Service utilization module shows how much of each health service is delivered over time: how many antenatal visits, deliveries, vaccinations or consultations are recorded each month, and how those numbers change from one quarter to the next and from one year to the next. It also shows calculated indicators, such as rates and proportions, and a scorecard that colors each indicator against its own targets.

It answers the first question a program asks of its routine data: are more or fewer people using the service than before, and where? It does not say whether a change is unusual once the usual trend and seasonal pattern are taken into account. That question is answered by the [Disruption detection module](../06b_disruption_detection/), which estimates the expected volume for each month and flags the months that fall outside it.

### Analytical rationale

Raw monthly counts are hard to read directly. Volumes rise and fall with the season, a facility that stops reporting pulls the total down, and one wrong entry can double a district's figure for a month. The Service utilization module therefore starts from the adjusted data produced by the Data quality adjustments module, adds the counts up by area and period, and presents them in a few standard views that are easy to compare.

The analysis is descriptive: it shows what was recorded, not why. Reading it well depends on knowing which direction is good for each indicator. More deliveries in facilities is good news; more stillbirths is not.

### Key points

| Component | Details |
|-----------|---------|
| **Inputs** | Adjusted monthly counts from the Data quality adjustments module, using one count chosen in **Module defaults** (outlier-adjusted by default)<br>Population figures, for indicators whose formula uses a population |
| **Outputs** | One value per indicator, area and month, which the charts add up by quarter, year and area<br>Five ready-made views: Scorecard table; Indicator values over time (monthly); Quarterly change; Annual change; Annual change by Admin Area 2 |
| **Purpose** | Describe and compare service volumes and indicator values over time and across areas, as the starting point for interpretation |

---

## Analytical workflow

### Overview of analytical steps

1. **Start from adjusted data.** The Data quality adjustments module produces monthly counts for each facility and indicator in four versions: unadjusted, adjusted for outliers, adjusted for completeness, and adjusted for both. The Service utilization module uses one of them, set in **Module defaults** before a results package is generated. The default is the count adjusted for outliers.

2. **Add up by area.** Facility counts are added up to the administrative areas of the instance, month by month. Charts can then show any level of area and any period (month, quarter or year).

3. **Work out calculated indicators.** For indicators defined by a formula, for example a proportion of deliveries or a rate per population, the module prepares the parts of the formula (numerator, denominator, population). When a chart is drawn, the parts are added up for the area and period shown and the formula is applied once.

4. **Compare periods.** The quarterly and annual views show each period's total next to the previous one, with the percent change written on each bar. Changes larger than 10% in either direction are colored.

5. **Compare against targets.** The scorecard shows the latest 12 months for each indicator and area, colored green, yellow or red using the thresholds set for that indicator.

### Key decision points

**Which count to use**

The count adjusted for outliers is the default and the usual choice for reporting. Counts adjusted for completeness estimate what the volume would have been if every facility had reported; they are useful for planning but should be presented as estimates. The choice is made once in **Module defaults** and applies to every results package generated afterwards; each package keeps the setting it ran with. The Data quality adjustments module shows how much each adjustment changes the volumes.

**Geographic level**

National and regional totals are stable enough to read month by month. District totals are noisier, especially for low-volume indicators, where a small change in numbers becomes a large percentage. Check district changes against the regional trend before acting on them.

**Indicator direction**

For most maternal, newborn and child health service indicators an increase is good. For a few, such as stillbirths or maternal deaths, an increase is bad. Each indicator has a **Direction** (Higher is better or Lower is better) on the **Indicators** page, and its thresholds follow that direction. The direction drives the scorecard colors. It does not change the colors of the quarterly and annual change charts, which always show an increase in green unless the chart setting **Invert red/green for higher/lower** is ticked.

### Analysis outputs and visualization

The module comes with five ready-made views. Each can be filtered by indicator and area and adapted in the visualization editor.

**1. Scorecard table**

A table with one column per indicator and one row per region (Admin Area 2), covering the latest 12 months. Each cell is colored by that indicator's own rule: green when it meets the target, yellow when it is close, red when it is far off. The thresholds and direction are set for each calculated indicator on the **Indicators** page. Indicators without a rule are shown without color.

**2. Indicator values over time (monthly)**

A line chart of monthly values, with one panel per indicator. Use it to see the overall trend and to spot sudden drops or spikes.

![Monthly service volumes, one panel per indicator.](/methodology/resources/default_outputs/Module3_5_Number_of_services_reported.png)

**3. Quarterly change**

A bar chart of quarterly totals over the latest 12 months, with one row per indicator. Each bar is labeled with the percent change from the previous quarter.

![Quarterly change, one row per indicator.](/methodology/resources/default_outputs/Module3_QoQ_change.png)

**4. Annual change**

A bar chart of yearly totals, with one row per indicator. Each bar is labeled with the percent change from the previous year.

**5. Annual change by Admin Area 2**

The same annual chart, with one column per region, to compare regions side by side.

**Reading the change charts**

- The height of a bar is the total for that quarter or year.
- The label is the percent change from the bar before it. The first bar has no label because there is nothing to compare it with.
- Green bars rose by more than 10%, red bars fell by more than 10%, and grey bars changed less than that. The threshold can be set between 0% and 25% in the chart settings.
- Annual change compares calendar-year totals. If the latest year is not complete, for example January to September only, its total will look much lower than the full previous year and the bar will show a large drop. The same applies to an incomplete last quarter. Check the date range under the chart title before reading the last bar.

---

## Detailed reference

### Inputs and settings

| Input | Source |
|-------|--------|
| Adjusted counts | Data quality adjustments module, one row per facility, month and indicator |
| Count used | **Module defaults** › Service utilization › Count variable to use: unadjusted, adjusted for outliers (default), adjusted for completeness, or adjusted for outliers and completeness |
| Indicator formulas | **Indicators** page: each indicator's type (Uploaded, DHIS2 element, Sum, Calculated) and, for calculated indicators, its formula |
| Population | Instance population figures, used only when a formula includes a population |

The module stores one row per indicator, area and month. When no formula uses a population, the rows are at the finest administrative level of the data. When any formula uses a population, they are at the level of the population figures, and finer levels are added up.

### Calculated indicators and rates

A calculated indicator is a formula built from other indicators and, if needed, a population. The module keeps the parts of each formula separately. A chart adds up each part for the area and period it shows and then applies the formula once. A regional or annual value is therefore the formula applied to the totals, never an average of monthly or district percentages.

The parts are prepared when a results package is generated, so a change to an indicator or its formula appears in the next package.

Rates per population are annualized: the numerator is divided by the population multiplied by the number of months covered and divided by 12. A monthly or quarterly rate therefore reads as a rate per year and can be compared directly with an annual one.

Population figures are spread between the yearly values and extended at most one year beyond the last one. Where an area or year has no population figure in that range, the rate has no value for that area and period, and larger totals include only the areas and periods that have one. A rate is only as precise as the population estimates behind it.

A row is kept only if the formula gives a number for it. An indicator whose formula cannot be computed anywhere, for example because one of its parts is never reported, does not appear in the package.

### Change metrics

**Quarterly change** compares a quarter's total with the previous quarter:

$$
\text{Quarterly change (\%)} = \frac{\text{this quarter} - \text{previous quarter}}{\text{previous quarter}} \times 100
$$

**Annual change** compares a calendar year's total (January to December) with the previous calendar year:

$$
\text{Annual change (\%)} = \frac{\text{this year} - \text{previous year}}{\text{previous year}} \times 100
$$

Both are computed for each indicator and area shown. When the previous value is zero or missing, no change is shown. Instances that use the Ethiopian calendar group quarters by that calendar.

### Colors and thresholds

| View | What sets the color |
|------|---------------------|
| Quarterly change, Annual change | The percent change against a threshold (10% by default, adjustable from 0% to 25%). Above the threshold is green, below minus the threshold is red, in between is grey. **Invert red/green for higher/lower** swaps red and green for indicators where a rise is bad. |
| Scorecard table | Each indicator's conditional formatting rule, set on the **Indicators** page. The rule follows the indicator's **Direction**. |

### Interpretation

- A colored bar asks a question; the answer comes from context. Check for campaigns, stockouts, strikes, policy changes and reporting problems in the same months.
- Before reading the last bar of an annual or quarterly chart, check that the period is complete.
- For low-volume indicators and small areas, read the change in numbers next to the percentage.
- Sustained movements over several periods carry more weight than a single colored quarter.
- The last months of a series are provisional, because late reports arrive after the package is generated.
- To check whether a change is larger than the usual trend and seasonal pattern would predict, use the Disruption detection module.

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









