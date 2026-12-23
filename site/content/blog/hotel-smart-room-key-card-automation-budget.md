---
title: "Hotel smart rooms: key cards, automation and budget"
description: "Four tiers of hotel room automation, from a basic key-card switch to full room control: what each adds per room, the wiring it needs and what drives the budget."
date: 2026-12-23
category: Home Automation
keywords: hotel key card switch, hotel room automation cost, hotel energy saver switch, RFID key card switch hotel, guest room management system, GRMS hotel, hotel DND make up room panel, hotel room control unit, hotel smart room budget
related: hotel-electrical-plumbing-material-list, home-automation-supplier-gurgaon, home-automation-starter-kit-gurgaon-flat, mcb-rccb-distribution-board-sizing-flat, legrand-vs-schneider-vs-anchor-vs-gm-modular-switches
download: hotel-room-automation-tiers
quoteTitle: "Want your room automation tier priced for every room?"
quoteIntro: "I'd like a quote for hotel room automation."
---

> **Short answer:** Hotel room automation comes in about four tiers. The basic tier adds 3 items per room: a
> key-card switch, a contactor or relay, and a DND / make-up-room panel. Room control adds about 6 to 10 more:
> a room controller, keypads, a thermostat, door and occupancy sensors and network cabling. Budget it per room,
> from one priced mock-up room, because the price is set mostly by the tier, not the brand.

This is for hotel owners and fit-out contractors deciding how much automation to put in each room before the
electrical drawings are frozen. The table assumes a standard room of about 250 to 300 sq ft with a split AC or fan
coil unit, an attached bathroom and its own room DB, as in our [40-room hotel material list](/blog/hotel-electrical-plumbing-material-list/).
Item counts are approximate and change with the room layout and the system chosen.

## Hotel room automation tiers and what each adds per room

| Tier | What the guest and the hotel get | Items added per room (approx) | Wiring it needs | What drives the budget |
|---|---|---|---|---|
| 1. Basic key card (energy saver) | Lights, AC and most sockets go off a short time after the card is removed | Key-card switch, contactor or relay, DND / make-up-room panel with bell | Card switch to contactor coil; "card" and "always live" circuits kept separate in the room DB | Switch series; contactor rating |
| 2. RFID key card | As tier 1, but only the hotel's cards work, so a spare card cannot keep the AC running | RFID card switch instead of a plain one, plus tier 1 items | Same as tier 1 | RFID switch; card type must match the door lock cards |
| 3. Room control (GRMS) | Front desk sees occupancy, DND and make-up requests; AC sets back when the room is empty; scene keypads | Room controller, 2 to 4 keypads, thermostat, door contact, 1 or 2 occupancy sensors, balcony door contact if any, plus tier 2 items | Low-voltage control cable from each device to the controller; a data link (RS-485 or Ethernet) from each room to the floor network | Controller and software; network; programming and commissioning |
| 4. Full automation | Dimmable lighting scenes, curtain motors, bathroom scenes, TV or tablet control | Dimmer modules, dimmable drivers, 1 or 2 curtain motors, extra keypads, plus tier 3 items | Supply and control at every curtain track; dimmable fittings matched to the dimmer type | Number of dimmed circuits and motors; integration work |

How the figures were worked out: one entrance, one bedside and one bathroom keypad for tier 3 (a fourth at the
desk in larger rooms); one occupancy sensor over the bed area, a second in the bathroom where the controller supports it;
one door contact on the room door and one on any balcony door. The RFID door lock, the card encoder at reception and
the property management system (PMS) are usually a separate package from a hotel lock supplier.

## Why give a budget per tier, not a price?

Because the tier sets the cost more than the brand does, and prices change with each quote. We do not print rupee
figures here. Instead, price one mock-up room at the tier you want and multiply:

1. **Room items.** Count the items in the table for your room type and add the room's other electrical material.
2. **Per-floor items.** For tier 3 and 4: network switches, floor controllers or gateways, and their UPS supply.
3. **Central items.** Front-desk software and licences, the server or PC, card encoder (if the lock package does not include it).
4. **Labour.** Programming, commissioning and staff training, often quoted by the system supplier per room.
5. **Spares.** A few of each room item, from the same batch, for maintenance.

The jumps in cost come at three points: moving from a plain card switch to RFID, moving from a card switch to a room
controller with software (tier 3), and adding dimming and curtain motors (tier 4). A 40-room hotel at tier 1 is
mostly a switch-and-contactor order; at tier 3 it becomes a small control system that needs a supplier who will
commission it and support it.

## How does a key-card switch actually work?

The card switch does not carry the room's load; it switches the coil of a contactor or relay that does.

- **Insert the card:** the switch closes, the contactor pulls in and the card-controlled circuits are live.
- **Remove the card:** most switches hold the circuits on for a short delay, often adjustable, so the guest can
  leave the room with the lights on, then the contactor drops out.
- **Plain vs RFID:** a plain switch accepts any card or even a folded piece of paper. An RFID switch reads the
  card and works only with the hotel's cards. The switch and the door lock must use the same card technology, for
  example 13.56 MHz MIFARE cards or 125 kHz proximity cards; confirm this with the lock supplier before ordering.
- **Contactor rating:** the contactor must be rated for the current of everything it switches, including the AC.
  Many designs keep the AC on its own circuit and set it back through the thermostat (tier 3) instead of cutting
  its power, which is gentler on the compressor.

Several modular switch makers offer a key-card switch in some of their series, among them Legrand, Schneider Electric
and GM Modular. Check that the series you choose for the room also has the DND / make-up-room panel and bell push,
so every plate in the room matches. Our [switch brand comparison](/blog/legrand-vs-schneider-vs-anchor-vs-gm-modular-switches/) covers the ranges.

## Which circuits should stay live without the card?

Usually the minibar fridge, one charging socket and the circuit feeding the room controller and door lock electronics.
Everything else is card-controlled.

| Circuit | Card-controlled? | Notes |
|---|---|---|
| Room lights | Yes | One or two circuits |
| 6A sockets | Yes, except one | Leave one charging socket live if the hotel wants it |
| Minibar fridge | No | Food spoils otherwise |
| Split AC or FCU | Yes (tier 1, 2) or setback by thermostat (tier 3, 4) | Decide before the DB is wired |
| Geyser | Hotel's choice | Switching it saves power; water must reheat when the guest returns |
| Room controller, sensors, network | No | Needs to stay on to report occupancy |
| Bathroom exhaust fan | Often yes | Some hotels run it on a timer after the card is removed |

Mark these on the electrical drawing. The room DB then has two groups of MCBs: those fed through the contactor and
those fed directly. Sizing the room DB and its 30 mA RCCB is covered in our
[MCB, RCCB and DB sizing guide](/blog/mcb-rccb-distribution-board-sizing-flat/).

## What extra wiring does a room control system (GRMS) need?

Low-voltage control cable inside each room, a data link out of each room, and a powered network on each floor.

- **Inside the room:** control cable from the room controller to each keypad, the thermostat, the door contact and
  each occupancy sensor, in its own conduit, kept apart from the power wiring. The system maker's wiring diagram
  names the cable type and the maximum run.
- **The controller:** usually mounted in or near the room DB or above the false ceiling at the entrance, with a
  live supply that the card does not cut.
- **Out of the room:** a data link to the floor, RS-485 bus cable or Ethernet (CAT-6), depending on the system.
  Ethernet systems need network switch ports on each floor; plan them with the hotel's IT network.
- **Floor and central:** network switches or gateways on each floor, a UPS supply for them, and a PC or server at
  the front desk.

Fit the conduit and back boxes at the rough-in stage even if the hotel starts at tier 1 or 2. Adding control cable
after the walls are finished is the expensive part of upgrading later.

## What does tier 4 (full automation) add on site?

Dimming and motors, each of which affects the electrical BOQ.

- **Dimming:** the light fittings' drivers must be dimmable and match the dimmer type: phase-cut (leading or
  trailing edge), 0–10 V or DALI. A non-dimmable driver on a dimmer flickers or fails. Confirm the match on the
  fitting's datasheet before ordering lights in bulk.
- **Curtain motors:** a supply point and a control connection at the head of each curtain track, set out before the
  false ceiling or pelmet is built.
- **Scenes:** "welcome", "sleep" and "bathroom night light" scenes are programmed by the system supplier; agree the
  list early so the keypads have the right number of buttons.

## Wired or wireless automation for an existing hotel?

Wired is the norm for a new building; wireless is the usual route for a refurbishment where walls will not be opened.

| | Wired room control | Wireless (Zigbee, Wi-Fi or similar) |
|---|---|---|
| Best for | New build or full gut renovation | Refurbishment, phased upgrades |
| Reliability | High once commissioned | Depends on signal, batteries and the hub |
| Disruption | Chasing walls for conduit | Little; devices replace switches and plates |
| Maintenance | Few batteries | Sensor batteries to replace on a schedule |

Whichever route you take, build and test one mock-up room first, with the actual switches, keypads, card and lock,
and let the operations team use it for a few days before ordering for every room.

## Getting a quote

JP Pro Supply is based in Sector 52, Gurugram and delivers project material across India. For hotel rooms we quote
the switch series, key-card switches, DND panels, room DBs, MCBs, RCCBs, wire and conduit together, every line with
its make, in genuine brands such as Legrand, Schneider Electric, GM Modular, Havells and Polycab, with a GST invoice.
Tell us the tier and the number of rooms, or send the room's electrical drawing, on WhatsApp (+91 93107 65871).
Orders start from ₹50,000. Our [home automation supply page](/home-automation-supplier-gurgaon/) lists what we cover.
Send your BOQ. Brand-wise quote in 24 hours, delivered across India.

## Frequently asked questions

### Does a key-card switch really save electricity?

It stops lights and the AC running in an empty room, which is where much of a hotel room's wasted power goes. The
saving depends on occupancy, climate and guest habits, so treat any fixed percentage with caution. An RFID switch
saves more than a plain one because guests cannot leave a spare card in the slot.

### Can guests bypass a key-card switch with any card?

With a plain card switch, yes: any card-sized object closes it. An RFID card switch reads the card and accepts
only the hotel's cards, which is why many hotels choose it.

### Do I need a guest room management system for a 40-room hotel?

Not necessarily. Many hotels of that size run well on RFID card switches and DND panels. A GRMS earns its cost
where the hotel wants occupancy-based AC setback, live housekeeping status at the front desk, or central control.
Lay the conduit for it either way, so the upgrade stays possible.

### Should the key card cut power to the AC?

On a basic system it usually does, through a contactor rated for the AC load. With a room controller, many hotels
instead set the AC back to a higher temperature when the room is empty, so the room cools quickly when the guest
returns.

### Which brands make hotel key-card switches?

Several modular switch makers offer them in some series, including Legrand, Schneider Electric and GM Modular.
Choose the series first and check that it has the card switch, the DND / make-up-room panel and the bell push in
the same finish.
