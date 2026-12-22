---
title: "Hospital wiring: FRLS vs HFFR cable and which brands"
description: "Which wire and cable a hospital or clinic uses where: FRLS, HFFR (LSZH), fire-survival and armoured cable, and how they differ in a fire."
date: 2026-12-22
category: Electrical
keywords: hospital wiring cable, FRLS vs HFFR cable, LSZH cable for hospital, halogen free cable for hospital, fire survival cable for fire alarm, which wire is used in hospital, clinic electrical wiring, HFFR wire brands, hospital electrical material list
related: fr-vs-frls-vs-hrfr-vs-hffr-house-wire, polycab-vs-havells-vs-finolex-house-wire, factory-armoured-cable-size-panels-cable-trays, mcb-rccb-distribution-board-sizing-flat, electrical-material-supplier-gurgaon
download: hospital-cable-type-comparison
quoteTitle: "Want your hospital cable schedule priced grade by grade?"
quoteIntro: "I'd like a quote for hospital wiring and cables."
---

> **Short answer:** No single cable does every job in a hospital. Hospital specifications commonly call for halogen-free (HFFR, also sold as LSZH) wire in patient areas, ICUs, operation theatres and escape routes, fire-survival cable for fire alarm and other life-safety circuits, and FRLS or HFFR-sheathed armoured cable for feeders. The difference that matters is the gas in a fire: low-smoke PVC (FRLS) still gives off hydrochloric acid gas, limited to 20% by weight, while halogen-free compounds give off practically none.

This guide is for hospital and clinic owners, their electrical consultants and contractors, and anyone checking a cable schedule for a healthcare building. It explains which grade is used where and why. Which grade goes on which circuit in your building is set by the project specification, the electrical consultant and the fire consultant; the tables below show common practice, not a rule for every project. The grades themselves are explained in more depth in [FR vs FRLS vs HRFR vs HFFR wire](/blog/fr-vs-frls-vs-hrfr-vs-hffr-house-wire/).

## FRLS, HFFR and fire-survival cable compared

| | FR | FRLS | HFFR (LSZH) | Fire-survival (FS) |
|---|---|---|---|---|
| Insulation or sheath | PVC | PVC with low-smoke additives | Halogen-free compound, no PVC | Fire-resistant layer (often mica tape) under a halogen-free sheath |
| Resists spreading a fire | Yes | Yes | Yes | Yes |
| Smoke when it burns | Dense | Much less than FR | Very little | Very little |
| Acid gas when it burns | High | Limited to 20% by weight | Practically none | Practically none |
| Keeps the circuit working in a fire | No | No | No | Yes, for the tested time |
| Common use in a hospital | Not usually specified | Service and plant areas where the specification allows | Patient areas, ICU, OT, corridors and escape routes | Fire alarm, emergency lighting, fire pumps, smoke extract, fire lifts |
| Price | Lowest | A step above FR | Higher than FRLS | Highest |

How the table was put together: FR and FRLS figures follow the tests that PVC house wire made to IS 694 must pass, oxygen index and temperature index for FR, plus smoke density and acid gas for FRLS. Halogen-free wire is made to IS 17048 and is tested for acid gas and smoke density as well. "Keeps the circuit working" refers to circuit-integrity tests such as IEC 60331, which fire-survival cables are made to pass. Check each claimed property against the maker's datasheet and test certificate for the exact product.

## Why does halogen-free cable matter more in a hospital?

Because patients cannot always be moved quickly, so smoke and corrosive gas in corridors and wards matter more than in most buildings.

- **Smoke.** Dense smoke hides exit signs and slows evacuation. In a hospital, evacuation is often horizontal, moving patients to another part of the same floor, so corridors must stay usable for longer.
- **Acid gas.** PVC contains chlorine. When it burns it gives off hydrochloric acid gas, which irritates the lungs and eyes and corrodes electronics. FRLS reduces this; halogen-free compounds avoid it.
- **Equipment.** ICUs, OTs, imaging rooms and server rooms hold expensive electronic equipment. Acid gas from a small cable fire can damage equipment well beyond the area that burned.

FRLS is still a large step up from plain FR wire, and many specifications accept it in plant rooms, stores and service areas. The project specification decides where the line is drawn.

## Which cable goes where in a hospital?

Halogen-free wire in clinical and public areas, fire-survival cable for life-safety circuits, and armoured cable for feeders.

| Area or circuit | Commonly specified | Notes |
|---|---|---|
| Wards, rooms, OPD, corridors, lobbies | HFFR (LSZH) wire in conduit | Same sizes as any building: 1.5, 2.5, 4 sq mm |
| ICU, OT, recovery, NICU | HFFR wire; isolated (IT) supply for critical equipment where the design calls for it | See the section on medical locations below |
| Imaging, labs, server and UPS rooms | HFFR wire; armoured feeder to the room DB | Dedicated circuits and earthing as per the equipment maker |
| Plant rooms, stores, workshops | FRLS or HFFR, as per the specification | |
| Fire alarm, PA and voice evacuation | Fire-survival cable | Rating and test from the fire consultant's specification |
| Emergency and exit lighting circuits | Fire-survival cable | Where not self-contained battery fittings |
| Fire pumps, smoke extract fans, fire lifts | Fire-survival power cable | Sized and specified by the consultant |
| Main and sub-main feeders | XLPE armoured cable (IS 7098-1) with FRLS or halogen-free outer sheath | Size from load and route; see our [armoured cable size guide](/blog/factory-armoured-cable-size-panels-cable-trays/) |
| Data and nurse call | CAT-6 and signal cable with LSZH sheath | LSZH-sheathed data cable is widely available |

The same thinking applies to a clinic or nursing home on a smaller scale: halogen-free wire in patient and public areas, fire-survival cable for the fire alarm, and FRLS or better elsewhere.

## What is different about wiring ICUs and operation theatres?

Many hospital designs follow IEC 60364-7-710 for medical locations, which adds an isolated supply and extra bonding in the most critical areas.

- **Groups of rooms.** IEC 60364-7-710 sorts medical locations into groups by how the medical equipment touches the patient and what a loss of supply would mean: group 0 (no applied parts, such as consulting rooms), group 1 (applied parts on or in the body, where a supply cut is not life-threatening, such as wards) and group 2 (surgery, procedures near the heart and life support, where a supply cut can endanger life, such as OTs and ICUs).
- **Medical IT system.** In group 2 locations, circuits feeding critical medical equipment are commonly supplied through a medical isolation transformer with an insulation monitoring device. A first earth fault then raises an alarm instead of tripping the supply in the middle of a procedure.
- **Bonding.** Extra equipotential bonding connects metal parts and earth terminals in the patient area to a local bonding bar.
- **Standby supply.** OT lights and life-support circuits need a standby or uninterrupted supply as set by the design.

These are design decisions for the electrical consultant; the material list (isolation transformer panels, insulation monitors, bonding bars, RCCBs for other circuits) follows from them. General earthing follows IS 3043.

## Which brands make halogen-free and fire-survival cable?

Most large Indian wire makers list halogen-free wire, but range names change, so order by the grade printed on the wire and the datasheet, not the box.

- **Polycab** labels its halogen-free wire HFFR (IS 17048). Its Green Wire is heat-resistant and low-smoke (HR FR-LSH), not halogen-free, which is a common mix-up.
- **Havells** sells its halogen-free wire as Life Shield (HFFR); Life Guard is its low-smoke FR-LSH wire.
- **Finolex** sells FR and FR-LSH house wire, and in 2024 launched single-core halogen-free (HFFR) cable as FinoGreen; check the sizes and datasheet against the specification.

Fire-survival cable and halogen-free armoured cable are specialist products; not every maker offers every size and core count, so confirm availability early for long-lead items. Our [Polycab vs Havells vs Finolex comparison](/blog/polycab-vs-havells-vs-finolex-house-wire/) covers the wire makers more broadly.

## How do you check hospital cable on delivery?

Read the printing on the wire itself, match it to the approved make and grade, and keep the test certificates.

- **Printing.** The grade (FRLS, HFFR or similar), size, voltage grade, maker and standard should be printed along the wire or cable, not only on the coil box.
- **Datasheet and test reports.** For HFFR and fire-survival cable, ask for the test reports the specification lists (smoke density, acid gas, circuit integrity), for the exact product.
- **Approved makes.** Hospital projects usually have an approved-makes list; check the make on the drum against it before it is pulled.
- **Mixed grades.** Keep FRLS and HFFR coils apart on site so the wrong grade does not end up in a ward. Different sheath colours or tags help.
- **Genuine material.** Counterfeit wire often passes for the real thing at a glance; our guide to [checking fake vs genuine material](/blog/fake-vs-genuine-electrical-plumbing-material-how-to-check/) lists what to look for.

## Getting a quote

JP Pro Supply is based in Sector 52, Gurugram and delivers project material across India. Send the cable schedule or wire list with the grade (FRLS, HFFR, fire-survival), size, cores, colours and quantity per line, and the approved-makes list if there is one, and we quote each line with the make, on WhatsApp (+91 93107 65871). Genuine brands with a GST invoice; orders start from ₹50,000. Our [electrical material supply page](/electrical-material-supplier-gurgaon/) lists the ranges we cover. Send your BOQ. Brand-wise quote in 24 hours, delivered across India.

## Frequently asked questions

### Which wire is best for hospital wiring?

Halogen-free (HFFR or LSZH) wire is commonly specified for patient areas, ICUs, operation theatres and escape routes, because it gives off very little smoke and practically no acid gas in a fire. The project specification decides the grade for each area.

### What is the difference between FRLS and HFFR cable?

Both resist spreading a fire and give off less smoke than plain FR wire. FRLS is still PVC, so it releases hydrochloric acid gas when it burns, limited to 20% by weight; HFFR contains no halogens and releases practically none.

### Is LSZH the same as HFFR?

In practice the terms describe the same kind of product: low smoke, zero (or free of) halogen, flame retardant. Check the maker's datasheet for the tests the product has passed rather than relying on the name.

### Which cable is used for the fire alarm in a hospital?

Fire-survival (fire-resistant) cable, which keeps the circuit working for a tested time in a fire, so alarms and voice evacuation keep working. The fire consultant's specification sets the cable type and test.

### Can a small clinic use FRLS wire?

FRLS is a clear step up from plain FR wire. Whether it is enough depends on the specification and the local fire authority; where patients cannot move quickly, halogen-free wire in patient areas is the safer choice.
