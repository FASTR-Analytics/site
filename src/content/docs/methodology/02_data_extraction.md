---
title: "Data extraction"
lastUpdated: 2026-12-22
---

> **Note:** This chapter draws on existing FASTR presentation materials and may be revised.

## Overview

This chapter explains why FASTR extracts routine service delivery data from DHIS2, what the extracted data must look like, and how to extract them for the FASTR analysis.

### Why extract data from DHIS2?

**Data quality adjustment**

The FASTR approach adjusts routine DHIS2 data for data quality problems in a systematic way. This lets countries use the data with more confidence and produce reliable estimates that are useful for policy. The method includes standard steps to:

- Find outliers and adjust for them
- Adjust for incomplete reporting
- Apply the same data quality measures to every indicator and every facility

These steps need data processing and statistical operations that DHIS2's own analytics tools cannot do.

**More advanced analysis**

FASTR uses statistical methods that account for seasonality (the normal rise and fall of services at certain times of year) and for gaps in reporting. These go beyond the descriptive trend analysis available in DHIS2. DHIS2 can chart raw service delivery trends. FASTR adds:

- Detection of statistically significant increases or decreases in service volumes
- Adjustment for data quality problems
- Explicit accounting for expected seasonal variation
- Comparison of service delivery across key periods, such as before and after a policy reform, a shock or a disruption

Whether to use DHIS2 analytics alone or the FASTR approach depends on the purpose of the analysis. FASTR is designed for analyses that need more statistical rigor, results that can be compared over time, and consistency across geographic levels.

> **Extract counts, not percentages**
>
> The FASTR pipeline needs **raw service counts**: the actual number of events each facility reported each month (for example, *"152 children received Penta1 at this facility in March 2024"*). It does **not** accept percentages, proportions, rates or coverage figures that were calculated beforehand.
>
> **Why this matters:**
>
> - **Outlier detection works on size.** A facility that reports 850 ANC1 visits when it usually reports 100 to 200 is clearly an outlier. If the same facility reports *"92% coverage"*, we learn nothing: a percentage cannot go above 100, it hides the number of visits behind it, and it removes the signal used to flag reporting errors.
> - **Counts can be added across facilities; percentages cannot.** To get a regional or national total, the platform adds up the facility counts. Averaging percentages across facilities of different sizes gives the wrong answer, because a 100-bed hospital and a 5-bed health post would count equally.
> - **The platform builds the denominator itself.** The Coverage denominators module estimates the target population (pregnant women, infants and so on) from HMIS data, surveys and UN projections. The Coverage estimates module then calculates coverage as `count ÷ denominator`. If a coverage percentage is entered directly, there is no count to divide and nothing to compare.
> - **Adjustment imputes counts.** The data quality assessment and data quality adjustments modules detect outliers with statistical thresholds applied to raw values, and fill missing months with the average of the surrounding months. Neither method makes statistical sense on percentages.
>
> **What to extract:** the numerator only, meaning the number of services delivered, doses given, visits recorded, deaths registered and so on. The platform handles aggregation, adjustment and the calculation of coverage.
>
> **Common mistakes to avoid:**
>
> - DHIS2 *"data elements"* that store a coverage percentage directly (for example `ANC1 coverage rate`): extract the count behind it instead (for example `ANC1 visits — first contact`)
> - Indicators already totaled by month or quarter at district level: extract one row per facility per month instead
> - Calculated indicators such as *"% of fully immunized children"*: enter the components separately instead (BCG, Penta1, Measles1 and so on)

### What format and level of detail are needed?

Extract the data for each **indicator of interest**, at **facility level**, **month by month**, for the whole **period of analysis**.

- Store the data in **long format**, with one row per observation (one indicator, one facility, one month)
- Save the data in **.csv format**
- The data can be in a single file or split across several files; the files can be combined when they are uploaded to the analysis platform

**Why monthly, facility-level data?**

The most detailed data give the most precise view of reporting patterns and data quality problems. Monthly, facility-level data make it possible to adjust reliably for incomplete reporting, to find problems specific to one facility, and to estimate trends over time while taking seasonal variation into account. This level of detail is needed to apply the full FASTR method.

### Key variables

The extracted dataset should include at least these variables:

| Element | Description |
|--------|-------------|
| Org units | Organizational unit identifier |
| Period | Time period of the observation |
| Indicator name | Name of the indicator |
| Total / count | Aggregated indicator value |

**Organization unit terms**

An organization unit (org unit) is any place in the DHIS2 hierarchy, from the country down to a facility.

| Term | Description |
|------|-------------|
| `orgunitlevel1` | Highest administrative level (e.g., country) |
| `orgunitlevel2` | Intermediate administrative level (e.g., state or province) |
| `orgunitlevel3` | District or equivalent |
| `orgunitlevel4` | Sub-district or health facility |
| `orgunitlevel5` | Unit or department within a facility |
| `organisationunitid` | Unique DHIS2 identifier for the organizational unit |
| `organisationunitname` | Name of the organizational unit |
| `organisationunitcode` | Standardized organizational unit code |
| `organisationunitdescription` | Description of the organizational unit |

**Period terms**

| Term | Description |
|------|-------------|
| `periodid` | Unique identifier for the reporting period |
| `periodname` | Human-readable period label (e.g., January 2024, Q1 2024) |
| `periodcode` | Standardized period code (e.g., 202401) |
| `perioddescription` | Description including period start and end dates |

**Data element terms**

| Term | Description |
|------|-------------|
| `dataid` | Unique identifier for the data element |
| `dataname` | Name of the data element |
| `datacode` | Standardized data element code |
| `datadescription` | Description of the data element |

**Other terms**

| Term | Description |
|------|-------------|
| `total` | Aggregated value for the data element by organizational unit and period |
| `date_downloaded` | Date of data extraction, for audit and version control |

### How much data?

**First FASTR analysis**

For a first analysis, extract about **five years of past data**. Decide the exact period based on:

- How available and complete the data are
- Whether indicator definitions stayed the same over time
- How the national routine data system works

A time series covering several years gives more reliable estimates of trends and of seasonal patterns.

**Routine updates to the FASTR analysis**

For routine updates (for example, every quarter):

- Start from the existing FASTR database and extract the most recent months not yet included (usually a **three-month period**)
- Extract the **three months before that** again, to capture late reports and corrections to recent data
- If you suspect large corrections to older data, extract a longer past period again

### Tools for data extraction

*Full documentation to be developed.*

This section will cover:
- DHIS2 data export options
- Extraction through the DHIS2 API (application programming interface)
- Data transformation requirements
- Quality checks on extracted data

## Importing data into the FASTR platform

Extracting with the Data Downloader app produces files. On a country instance of the FASTR platform, the platform pulls the same data directly from DHIS2, with no file in between. Three things must be set up, in this order: a stored DHIS2 connection, a list of indicators, and an import.

### The DHIS2 connection

An administrator stores one DHIS2 connection per instance, on the **Data** page, in the **DHIS2 connection** card. The connection holds the DHIS2 URL and the login details of a DHIS2 user who can read data and metadata. It is saved encrypted and used for every search and every import, so nobody has to type the login details again.

### The indicator list

All indicators of the instance are kept in one table (**Data → HMIS → Indicators**). Each row has an **Indicator ID** (lowercase letters, digits and underscores, for example `anc1`), a **label** shown on charts, and a **type**:

| Type | What it is | How it gets data |
|------|------------|------------------|
| **DHIS2 element** | One DHIS2 data element or indicator, optionally one category option combination | Fetched by a DHIS2 import |
| **Uploaded** | Values supplied in a CSV file | Uploaded on the Imports page |
| **Sum** | The sum of other indicators | Computed from its members |
| **Calculated** | A formula over other indicators and population figures | Computed by the Service utilization module when a results package is generated |

Rows marked **Special** are the indicators that the analysis modules read by their ID (`anc1`, `delivery`, `bcg`, `penta1` and the others). Fill these rows with the right DHIS2 code; do not create them again.

To add DHIS2 elements, click **Add from DHIS2** and search DHIS2 by name or ID. Click **Add** next to each element, then **Next: name indicators**. Give each element an ID and a label, then click **Save**. To add a subgroup, such as an age band, use the element's category option combination line, not its main line.

### The import

The **Data → HMIS → Data → Imports** page has three tabs, **Current**, **Future** and **History**, and a **New DHIS2 import** button. The import wizard has four steps:

1. **Indicators:** tick the indicators to fetch. A DHIS2 import cannot fetch Calculated, Sum or Uploaded indicators, so these are left out; the wizard says so.
2. **Time:** **Now**, **Once, at a set time**, or **Recurring** (daily, weekly, monthly or every three months, with a start time and time zone). A recurring import keeps an instance up to date without anyone having to remember to run it.
3. **Config:** the period range, given as a starting year and month and a number of months.
4. **Review & launch:** the connection, the indicators, the period and the number of (DHIS2 element, month) pairs to fetch. Before launch, this step also checks the selection with DHIS2. It warns about ids that point to a DHIS2 formula rather than a data element, and about ids that DHIS2 no longer recognizes. Click **Start import**.

The import runs on the server. The **Current** tab shows its progress, and **History** records the result. The import keeps every pair that succeeded, even if some failed. The **Ledger** tab of the HMIS Data page lists, for each indicator, the months with data, the last import and any failed months, and lets you retry only those months.

An import changes the data of the instance. It does not change what visualizations, slide decks and reports show, because these products read from a results package. After an import, an administrator generates a new package (**Results → Generate new results package**), opens it when it is **Ready**, pins it, and moves each product to it. Import, generate, pin: this is the monthly routine of an instance.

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















---

**Contact**: <fastr@worldbank.org>
