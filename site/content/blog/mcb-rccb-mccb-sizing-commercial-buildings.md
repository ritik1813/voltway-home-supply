---
title: "MCB, RCCB and MCCB sizing for commercial buildings"
description: "Indicative MCB and MCCB ratings for three-phase commercial loads, RCCB sensitivity and selectivity, breaking capacity, curves and what to check in a switchgear BOQ."
date: 2026-12-23
category: Electrical
keywords: mccb size for 100 kw load, mcb rating for 3 phase load, mccb sizing chart, mcb vs mccb, rccb 30ma vs 100ma vs 300ma, mccb breaking capacity, switchgear sizing commercial building, which breaker for 50 kw load, mccb for commercial building, tpn mcb rating
related: mcb-rccb-distribution-board-sizing-flat, havells-vs-legrand-vs-schneider-mcb, factory-armoured-cable-size-panels-cable-trays, office-fit-out-electrical-boq-checklist, electrical-material-supplier-gurgaon
download: mcb-mccb-sizing-vs-load
quoteTitle: "Want your switchgear schedule priced make by make?"
quoteIntro: "I'd like a quote for MCBs, RCCBs and MCCBs for a commercial building."
---

> **Short answer:** At 415 V three-phase and a power factor of 0.9, each kW of load draws about 1.55 A. Choose a
> breaker rated above the load current but not above what the cable can carry: for planning, about 25% above the
> full-load current gives roughly a 32 A MCB for 15 kW, a 100 A MCCB for 50 kW and a 200 A MCCB for 100 kW. The
> consultant confirms each rating against the cable, the fault level and selectivity.

This is for electrical contractors and consultants checking a switchgear schedule or BOQ for an office, showroom,
hotel or other commercial building. The tables are indicative, for planning and checking quantities. They assume
three-phase balanced loads at 415 V and a power factor of 0.9. Final ratings, breaking capacities and settings are
signed off by the project's electrical consultant or licensed contractor, using the cable maker's derating tables, a
voltage-drop check and the switchgear maker's selectivity tables. For a flat's DB, see our
[MCB, RCCB and DB sizing guide for flats](/blog/mcb-rccb-distribution-board-sizing-flat/).

## MCB and MCCB rating vs load at 415 V

| Load (kW) | Full-load current (A) | Current + 25% (A) | Indicative breaker rating | Usual device | Cable must carry at least, after derating |
|---|---|---|---|---|---|
| 5 | 7.7 | 9.7 | 10 A | TP or TPN MCB | 10 A |
| 10 | 15.5 | 19.3 | 20 A | TP or TPN MCB | 20 A |
| 15 | 23.2 | 29.0 | 32 A | TP or TPN MCB | 32 A |
| 20 | 30.9 | 38.7 | 40 A | TP or TPN MCB | 40 A |
| 25 | 38.7 | 48.3 | 50 A | TP or TPN MCB | 50 A |
| 30 | 46.4 | 58.0 | 63 A | TP or TPN MCB | 63 A |
| 40 | 61.8 | 77.3 | 80 A | MCB (where the range goes to 80 A) or MCCB | 80 A |
| 50 | 77.3 | 96.6 | 100 A | MCCB | 100 A |
| 75 | 116.0 | 145.0 | 160 A | MCCB | 160 A |
| 100 | 154.6 | 193.3 | 200 A | MCCB | 200 A |
| 125 | 193.3 | 241.6 | 250 A | MCCB | 250 A |
| 200 | 309.2 | 386.5 | 400 A | MCCB | 400 A |

How the figures were worked out: I = P ÷ (1.732 × 415 × 0.9), with P in watts, so about 1.55 A per kW. The breaker
is the next standard rating at or above the full-load current plus 25%, a planning cushion, not a design rule. The
last column applies the basic rule that the load current must not exceed the breaker rating, and the breaker rating
must not exceed the cable's current rating after derating. For single-phase loads at 230 V and the same power
factor, the current is about 4.8 A per kW.

## How do you size a breaker for a commercial load?

Start from the design current after diversity, pick the next standard rating above it, then check it against the
cable, the fault level and the device upstream.

1. **Design current.** For a feeder, use maximum demand after diversity, set by the consultant, not the sum of every
   connected load. For a single machine, use its nameplate current.
2. **Breaker rating.** At or above the design current; standard MCB ratings include 6, 10, 16, 20, 25, 32, 40, 50 and
   63 A, with some ranges going to 80, 100 or 125 A.
3. **Cable.** The cable's rating, after derating for grouping, temperature and laying method, must be at least the
   breaker rating. Our [armoured cable size guide](/blog/factory-armoured-cable-size-panels-cable-trays/) shows
   indicative sizes.
4. **Breaking capacity.** The device must interrupt the highest fault current possible at its location.
5. **Selectivity.** A fault on an outgoing circuit should trip that breaker, not the incomer. The switchgear maker's
   selectivity tables show which combinations discriminate.
6. **Equipment instructions.** For VRF and ducted AC outdoor units, pumps, lifts and UPS systems, use the breaker
   rating and type the equipment maker specifies.

## MCB or MCCB: where is the line?

MCBs for final circuits and small sub-mains, usually up to 63 A; MCCBs for larger feeders and incomers; ACBs for the
largest incomers.

| | MCB | MCCB |
|---|---|---|
| Standard | IS/IEC 60898-1 | IS/IEC 60947-2 |
| Typical ratings | 0.5 to 63 A (some ranges to 125 A) | From about 16 A up to 1,600 A in common frames |
| Breaking capacity | Commonly 6 kA or 10 kA | Commonly 16 to 50 kA, higher in some frames |
| Trip setting | Fixed | Fixed or adjustable thermal and magnetic settings; electronic releases in larger frames |
| Accessories | Few | Shunt trip, undervoltage release, auxiliary contacts, rotary handle, motor operator |
| Typical use | Lighting, sockets, AC units, small DB incomers | Floor and area DB feeders, AC plant, lifts, main LT panel outgoings and incomers |

The device type follows the rating and the duty. A 63 A TPN MCB may be enough as a small floor DB's incomer; a 400 A
feeder needs an MCCB, and many specifications ask for an MCCB on any feeder that needs adjustable settings or a shunt
trip for fire alarm interlocks, whatever its rating.

## What breaking capacity do you need?

At least the prospective short-circuit current at the point where the device is fitted. The consultant calculates
it.

- Fault level is highest at the main LT panel, near the transformer, and falls along each cable run. A device at the
  main panel may need a much higher breaking capacity than the same rating at a floor DB.
- MCCB datasheets give two figures: **Icu** (ultimate breaking capacity) and **Ics** (service breaking capacity, the
  fault it can clear and remain fit for service). Many specifications ask for Ics equal to 100% of Icu on main
  incomers and important feeders.
- Cascading (using an upstream device to help a downstream one) is allowed only in combinations the maker has tested
  and published.

## Which RCCB sensitivity goes where?

30 mA for protecting people on socket and final circuits; 100 or 300 mA, usually time-delayed, higher up for fire
protection and selectivity.

| Location | Sensitivity | Notes |
|---|---|---|
| Socket circuits, wet areas, final circuits people touch | 30 mA | Personal protection; split circuits across several RCCBs |
| DB incomer above 30 mA devices | 100 mA or 300 mA, time-delayed (S type) | Trips only if the downstream 30 mA device does not |
| Main incomer or feeder for fire protection | 300 mA | Earth leakage protection against fire risk, if the design calls for it |

- **Standard.** RCCBs are made to IS 12640-1. An RCCB has no overload protection, so it needs an MCB or MCCB with it,
  and its rated current must be at least that of the protecting device.
- **Type AC or A.** Type A also detects pulsating DC leakage from electronic loads; many specifications ask for it
  where there are drives, inverter ACs or many electronic loads.
- **Nuisance tripping.** Offices with many computers have small, normal leakage from each one. One 30 mA RCCB for a
  whole floor can trip on that alone; spread the circuits across several RCCBs, or use RCBOs on individual circuits.

## B, C or D curve?

B for lighting and resistive loads, C for general commercial circuits and motors, D only for high-inrush equipment.

Under IS/IEC 60898-1, a B-curve MCB trips magnetically at 3 to 5 times its rating, C at 5 to 10 times and D at 10 to
20 times. LED lighting drivers draw a short inrush current at switch-on; on long lighting circuits with many drivers,
check the driver maker's figure for how many drivers one MCB can take, or use a C curve. AC units and small motors
usually go on C curve. D curve is kept for transformers, large motors and similar inrush loads, and needs a lower earth fault
loop impedance to trip in time, which the consultant checks.

## What should a commercial switchgear BOQ list?

Every device with its rating, poles, curve or release, breaking capacity and accessories, so quotes can be compared.

| Item | Specify |
|---|---|
| MCB | Rating, poles (SP, DP, TP, TPN), curve, breaking capacity (e.g. 10 kA) |
| RCCB | Rating, poles (2P or 4P), sensitivity, type (AC or A), S type where needed |
| MCCB | Frame, rating, poles (3P or 4P), Icu and Ics, release type and adjustment, accessories |
| DB | Ways, SPN or TPN, single or double door, IP rating, incomer type |
| Changeover | Rating, poles (4P where the neutral must be switched), manual or automatic |
| Spares | A few of each MCB rating, as the specification asks |

Use one make for all devices in a DB, so the busbars, devices and accessories fit together. Our
[Havells vs Legrand vs Schneider comparison](/blog/havells-vs-legrand-vs-schneider-mcb/) covers the main ranges, and
the [office fit-out BOQ checklist](/blog/office-fit-out-electrical-boq-checklist/) shows a sample office DB schedule.

## Getting a quote

JP Pro Supply is based in Sector 52, Gurugram and delivers project material across India. Send your switchgear
schedule or single-line diagram with ratings, poles, curves, breaking capacities and accessories, and we quote each
line with the make named, in genuine brands such as Havells, Legrand, Schneider Electric and Polycab, with a GST
invoice. DBs, cable, lugs and glands can go on the same list; see the
[electrical supply page](/electrical-material-supplier-gurgaon/). Message us on WhatsApp (+91 93107 65871). Orders
start from ₹50,000. Send your BOQ. Brand-wise quote in 24 hours, delivered across India.

## Frequently asked questions

### Which MCCB rating is needed for a 100 kW load?

At 415 V and a power factor of 0.9, 100 kW draws about 155 A. Adding a 25% planning cushion gives about 193 A, so a
200 A MCCB is a typical planning figure, provided the cable carries at least 200 A after derating. The consultant
confirms the rating, the breaking capacity and the settings.

### When should I use an MCCB instead of an MCB?

Above the MCB range, usually beyond 63 A (or up to 125 A in some ranges), and wherever you need a higher breaking
capacity, adjustable settings or accessories such as a shunt trip for fire alarm interlocks.

### Is a 30 mA RCCB enough for a whole office floor?

It protects people, but one 30 mA RCCB for a whole floor tends to trip on the combined normal leakage of many
computers and drivers, and one fault blacks out the floor. Spread the circuits across several RCCBs or use RCBOs.

### What is the difference between Icu and Ics on an MCCB?

Icu is the highest fault current the MCCB can break. Ics is the fault current it can break and still remain fit for
service. Specifications often ask for Ics equal to 100% of Icu for main incomers and critical feeders.

### Can the MCCB rating be higher than the cable rating?

No. The breaker's rating, or its adjusted setting on an MCCB, must not exceed the cable's current rating after
derating; otherwise the cable can overheat before the breaker trips.
