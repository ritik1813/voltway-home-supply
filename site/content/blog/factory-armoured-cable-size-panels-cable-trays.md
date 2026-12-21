---
title: "Factory armoured cable size, panels and cable trays"
description: "Armoured cable size vs factory load at 415 V: full-load current, aluminium and copper XLPE sizes, plus LT panels, glands, lugs, earthing and cable trays."
date: 2026-12-21
category: Electrical
keywords: armoured cable size for factory, armoured cable size chart, cable size for 100 kw load, aluminium armoured cable current rating, A2XFY cable size, amps per kw 415v, 3.5 core armoured cable size, LT panel for factory, cable tray for factory, cable gland and lugs for armoured cable
related: factory-warehouse-office-electrical-plumbing-material-manesar-gurgaon, electrical-material-supplier-gurgaon, boq-material-supply-contractors-builders-ncr, how-to-get-boq-quote-electrical-plumbing-supplier, office-fit-out-electrical-boq-checklist
download: armoured-cable-size-vs-load
quoteTitle: "Want armoured cable, panels and trays for your plant priced?"
quoteIntro: "I'd like a quote for factory cabling."
---

> **Short answer:** At 415 V three-phase and a power factor of 0.8, each kW of load draws about 1.74 A. On a short run laid in air at 40 °C, a 100 kW feeder (about 174 A) needs approximately a 3.5-core 120 sq mm aluminium XLPE armoured cable, or 70 sq mm in copper. These are planning sizes: the final size comes after derating and a voltage-drop check by the plant's electrical consultant.

This guide is for plant engineers and EPC contractors checking a cable schedule or BOQ before pricing. The table assumes one circuit on its own, laid in air or on a ventilated tray, air at about 40 °C and a short run. It is a planning aid, not a design. For the wider factory list, see our [factory, warehouse and office material guide](/blog/factory-warehouse-office-electrical-plumbing-material-manesar-gurgaon/).

## Armoured cable size vs load at 415 V

| Load (kW) | Full-load current (A) | Aluminium XLPE armoured, IS 7098-1 (in-air rating) | Copper XLPE armoured, IS 7098-1 (in-air rating) |
|---|---|---|---|
| 15 | 26.1 | 4C × 6 sq mm (42 A) | 4C × 4 sq mm (41 A) |
| 20 | 34.8 | 4C × 10 sq mm (54 A) | 4C × 6 sq mm (52 A) |
| 30 | 52.2 | 4C × 16 sq mm (69 A) | 4C × 10 sq mm (70 A) |
| 40 | 69.6 | 3.5C × 25 sq mm (93 A) | 4C × 16 sq mm (89 A) |
| 50 | 87.0 | 3.5C × 35 sq mm (114 A) | 3.5C × 25 sq mm (119 A) |
| 75 | 130.4 | 3.5C × 70 sq mm (175 A) | 3.5C × 50 sq mm (179 A) |
| 100 | 173.9 | 3.5C × 120 sq mm (249 A) | 3.5C × 70 sq mm (226 A) |
| 125 | 217.4 | 3.5C × 150 sq mm (284 A) | 3.5C × 95 sq mm (279 A) |
| 150 | 260.9 | 3.5C × 185 sq mm (329 A) | 3.5C × 150 sq mm (365 A) |
| 200 | 347.8 | 3.5C × 300 sq mm (452 A) | 3.5C × 240 sq mm (500 A) |

How the figures were worked out: I = P / (1.732 × 415 × PF), with P in watts and PF 0.8, so about 1.74 A per kW. Ratings in brackets are in-air figures (40 °C air, 90 °C conductor) from Polycab's IS 7098-1 datasheets for aluminium (A2XFY, A2XWY) and copper (2XWY) multicore armoured cable; other makers differ slightly. Each size is the smallest rated at least 25% above the full-load current, a planning cushion, not a derating calculation. 3.5-core cable is generally made from 25 sq mm upward, so smaller sizes are 4-core.

## How do you work out the load current?

Divide the load in watts by 1.732 × 415 × power factor. At a power factor of 0.8 that is about 1.74 A per kW.

- **Load in kVA** (transformer, DG set, UPS): I = kVA × 1000 / (1.732 × 415), about 1.39 A per kVA.
- **A single motor:** use the nameplate full-load current, which already allows for efficiency and power factor. A direct-on-line start draws several times the running current for a few seconds, which matters for voltage drop.
- **A feeder to a PDB or MCC:** size it on maximum demand after diversity, set by the consultant, not on the sum of every machine's rating.

## What changes the size on a real site?

Air temperature, grouping, laying method, run length and fault level. Each can push the cable a size or two above the table.

- **Ambient temperature.** In a shed in summer, or near ovens, air can pass 40 °C. Polycab's factor for 50 °C air is 0.89, so the 120 sq mm aluminium cable rated 249 A is good for about 222 A.
- **Grouping.** Cables touching on one tray heat each other; the maker's grouping tables give the factor, and on a crowded tray the cut is large.
- **Laying method.** Polycab rates the same 120 sq mm aluminium cable at 223 A buried direct and 187 A in a single-way duct (30 °C ground), against 249 A in air.
- **Voltage drop.** The drop rises in proportion to current and length: double the run, double the drop. As a rough example, 174 A in a 3.5C × 120 sq mm aluminium cable drops about 8 to 9 V per 100 m, roughly 2% of 415 V; at 250 m that is around 5%, and a larger size may be needed. Commonly used design limits are a few percent from source to load; the consultant's specification sets the figure.
- **Short circuit.** The cable must survive the fault current until the breaker clears it; near a large transformer, a small cable can fail this check while carrying its running current easily.
- **The breaker.** The cable's rating after derating must be at least the setting of the breaker protecting it.

Final sizing and design are signed off by the plant's electrical consultant or licensed contractor, using the cable maker's derating tables and a voltage-drop check over the actual route length.

## Aluminium or copper armoured cable?

Aluminium for most main and sub-main feeders; copper for small sizes, motor connections and cramped panels.

- **Size.** Aluminium conducts about 61% as well as copper for the same cross-section, so it needs a bigger size: in the table, 120 sq mm aluminium does the work of 70 sq mm copper.
- **Weight and cost.** For the same current, aluminium cable is lighter and cheaper, so long feeders are mostly aluminium. Prices move with metal prices.
- **Space.** Bigger aluminium cable means larger glands and lugs, wider trays and more room in the panel's cable alley.
- **Terminations.** Use aluminium lugs, or bimetallic lugs where aluminium lands on copper busbars or terminals, crimped with the correct die and tightened to the specified torque. Many specifications use copper for the smallest feeders and aluminium from 16 or 25 sq mm upward.

## XLPE or PVC, strip or wire armour?

XLPE insulation with galvanised steel strip armour (A2XFY in aluminium) is a common default for LT power feeders. The letters on the drum say what you are buying:

| Designation | Construction | Standard |
|---|---|---|
| A2XFY | Aluminium, XLPE insulation, steel strip armour, PVC sheath | IS 7098-1 |
| A2XWY | Aluminium, XLPE insulation, steel round-wire armour, PVC sheath | IS 7098-1 |
| 2XFY, 2XWY | Copper versions of the two above | IS 7098-1 |
| AYFY, AYWY | Aluminium, PVC insulation, strip or wire armour, PVC sheath | IS 1554-1 |
| YFY, YWY | Copper, PVC insulation, strip or wire armour, PVC sheath | IS 1554-1 |

- **XLPE vs PVC.** XLPE runs at up to 90 °C continuously against 70 °C for PVC, and takes 250 °C in a short circuit against 160 °C. So XLPE carries more current for the same size. PVC armoured cable is still bought where the specification or an existing installation calls for it.
- **Strip vs wire armour.** Both are galvanised steel. Strip is lighter and more compact; round wire has more steel and takes pulling and knocks better. Polycab's 4C × 120 sq mm aluminium cable weighs about 2,400 kg/km strip-armoured and 3,100 kg/km wire-armoured. Small multicore sizes come wire-armoured only; Polycab's strip-armoured 4-core aluminium range starts at 16 sq mm.
- **Sheath.** FR and FRLS outer sheaths are available; our [FR vs FRLS guide](/blog/fr-vs-frls-vs-hrfr-vs-hffr-house-wire/) explains the grades.

## Which glands, lugs and earthing go with the cable?

One gland at each end, one lug per core and a separate earth conductor, all taken from the cable schedule.

- **Glands.** Factory specifications usually call for double-compression brass glands, which grip the armour and seal on the sheath, with an earth tag for the armour. Order by the cable's outer diameter, not sq mm alone: Polycab's 4C × 120 sq mm aluminium cable is about 39 mm across strip-armoured and 42 mm wire-armoured.
- **Lugs.** Aluminium lugs for aluminium cable, tinned copper lugs for copper, bimetallic where aluminium meets copper. On 3.5-core cable the neutral is smaller, so its lug is a size down.
- **Earthing.** Most specifications run a separate earth conductor, GI or copper strip or wire, with each feeder, as well as earthing the armour at the glands. Motors and panels are commonly earthed with two separate connections. Sizes and earth pits come from the earthing design under IS 3043.

## What LT panels does a factory need?

Usually a main LT panel, power distribution boards, a motor control centre and an APFC panel, built by a panel builder to the consultant's single-line diagram (SLD).

- **Main LT panel** (often called the PCC). Takes supply from the transformer and DG set, with an ACB incomer on larger supplies or an MCCB on smaller ones (both under IS/IEC 60947-2), metering, the mains and DG changeover or interlock, and MCCB outgoings.
- **PDBs (power distribution boards).** Sub-panels for each area or line, with MCCB or MCB outgoings.
- **MCC (motor control centre).** Motor starters, direct-on-line, star-delta, soft starter or VFD, with overload protection.
- **APFC panel (automatic power factor correction).** Capacitor banks switched in steps by a relay to hold the power factor near target. Many discoms bill industrial supply in kVAh or penalise low power factor, so a poor one shows up in the bill. With heavy VFD and other harmonic loads, the capacitors often come with detuned reactors.
- **Lighting and small-power DBs.** TPN DBs with MCBs (IS/IEC 60898-1) and RCCBs (IS 12640-1).

Check that the SLD, breaker ratings and cable schedule agree feeder by feeder. Beyond the loads in the table, feeders often move to parallel cable runs or a busduct, which the consultant designs.

## Perforated or ladder cable tray?

Perforated tray for small and medium cables; ladder tray for heavy power cables and long spans.

- **Perforated tray** is a slotted sheet-steel channel that supports small power and control cables along their length.
- **Ladder tray** has two side rails with rungs. It carries heavy cables over longer spans, lets air through, and large cables are tied to the rungs.
- **Finish.** Pre-galvanised for dry indoor areas; hot-dip galvanised for outdoor, wet or corrosive areas, with covers on outdoor runs.
- **Layout.** Keep power and control cables on separate trays or behind a separator, leave spare width, and bond tray sections for earth continuity. Order bends, tees, couplers, supports and hardware with the straight lengths.

## Getting a quote

JP Pro Supply is based in Sector 52, Gurugram and delivers project material across India. Send your cable schedule with conductor, cores, size, armour and length per run, with glands, lugs, earthing material, cable trays and switchgear on the same list so terminations match the cable. We quote armoured cable in makes such as Polycab, Havells and Finolex, with the make on every line and a GST invoice, on WhatsApp (+91 93107 65871). Orders start from ₹50,000. How to send a list is explained in [getting a BOQ quote](/blog/how-to-get-boq-quote-electrical-plumbing-supplier/), and the ranges we cover are on the [electrical material supply page](/electrical-material-supplier-gurgaon/). Send your BOQ. Brand-wise quote in 24 hours, delivered across India.

## Frequently asked questions

### Which armoured cable size is needed for a 100 kW load?

About 174 A at 415 V and PF 0.8, so approximately 3.5C × 120 sq mm aluminium XLPE armoured, or 3.5C × 70 sq mm copper, for a short run in air at 40 °C. Heat, grouping, burying or a long run can push it a size or two up; the consultant confirms it after derating and a voltage-drop check.

### How many amps per kW at 415 V three-phase?

About 1.74 A per kW at a power factor of 0.8, and about 1.39 A per kVA. For a motor, use the nameplate current.

### Should I buy 3.5-core or 4-core armoured cable?

3.5-core cable has a reduced neutral, roughly half the phase size, and suits balanced three-phase loads. Where the neutral can carry heavy current, such as feeders to many single-phase electronic loads like LED lighting and computers, consultants often specify 4-core with a full-size neutral.

### Is aluminium armoured cable fine for a factory?

Yes, when it is sized and terminated properly; it is widely used for main and sub-main feeders. Use aluminium or bimetallic lugs, crimp with the correct die, tighten to the specified torque and check terminations during maintenance.

### What does A2XFY mean on a cable drum?

A is aluminium conductor, 2X is XLPE insulation, F is galvanised steel flat strip armour and Y is the PVC outer sheath. A2XWY has round-wire armour instead, and without the A (2XFY, 2XWY) the conductor is copper. All are 1.1 kV cables to IS 7098-1.
