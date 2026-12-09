---
title: "Path of Exile 2: Shock"
source: "https://mobalytics.gg/poe-2/guides/shock"
source_title: "PoE 2 Shock Explained"
author: "Dreamcore"
source_updated: "2026-12-06"
retrieved: "2026-12-09"
language: "en"
topic: "Path of Exile 2 / mechanics / elemental ailments"
---

# Path of Exile 2: Shock

## Overview

**Shock** is a Lightning-aligned, non-damaging elemental ailment in *Path of Exile 2*. Shock-related stats are generally found on Lightning clusters in the passive skill tree, often on its right side.

Shock does not deal damage by itself. Its default effect causes the target to take **20% increased damage**. It is most commonly inflicted by hits, but can also be caused by ground effects.

## Basic Mechanics

### What is Shock?

- By default, Shock can only be inflicted by a **hit that deals Lightning damage**.
- Shock causes the target to take 20% increased damage.
- The increased damage taken from Shock is **additive** with other sources of increased damage taken, such as Wither.
- Damage taken modifiers are applied **after mitigation**.
- By default, Shock does not stack its effect: multiple instances can exist at the same time, each with its own duration, but only the instance with the highest magnitude affects the target at any given time.

### Chance to Shock

The chance to Shock depends on how much Lightning damage a hit deals relative to the target's **Ailment Threshold**. For most monsters, this threshold equals their maximum Life. Stronger monsters, including some Rares and all Unique bosses, use an adjusted threshold so players can inflict ailments on them.

By default, a hit has **1% chance to Shock for every 4% of the target's Ailment Threshold** dealt by that hit's Lightning damage. The calculation uses damage after mitigation and after modifiers that affect the damage the target takes.

Equivalent way to express the base rule:

`base chance to Shock (%) = hit's Lightning damage / target's Ailment Threshold × 25`

Example: if a hit deals damage equal to 100% of the Ailment Threshold, its base chance is 25%. With **50% increased chance to Shock**, that chance becomes 37.5%.

Modifiers to **increased chance to Shock** scale the existing chance; they do not create a separate base chance. Modifiers to **increased chance to inflict Ailments** are additive with increased chance to Shock and also scale the hit's inherent chance to Shock.

Because the calculation uses damage after mitigation, effects that cause the target to take more damage—for example, Elemental Weakness or Exposure—can increase the chance to Shock by increasing the damage dealt by the hit.

### Magnitude of Shock

The default magnitude of Shock causes the target to take 20% increased damage. Modifiers to Shock magnitude multiply this base value.

Example: **30% increased Magnitude of Shock** results in 26% increased damage taken:

`20% × 1.30 = 26%`

Magnitude does not affect duration. A Shock inflicted by a source that does not Hit and does not specify its magnitude will typically have a base magnitude of 20%. Shock magnitude is hard-capped at **100% increased damage taken**.

### Duration of Shock

The default duration is:

- **8 seconds** on monsters;
- **4 seconds** on player characters.

Modifiers such as “increased Shock Duration” can increase these values. Each instance has its own duration, although by default only the instance with the highest magnitude has an effect at any given time.

## Ascendancy Interactions

### Strike Twice

The **Stormweaver Sorceress** ascendancy can access the **Strike Twice** notable. It allows the two highest-magnitude Shock instances you inflicted to affect the target simultaneously. In return, those instances have **25% less magnitude**.

### Shaper of Storms

The Stormweaver ascendancy can also access **Shaper of Storms**. This notable changes the chance-to-Shock calculation to include all non-Lightning damage from a hit in addition to Lightning damage. For example, a Fire skill can then Shock.

## Quick Answers

- **What does Shock do?** It causes the target to take more damage; its base value is 20% increased damage taken.
- **Does Shock deal damage?** No. It is a non-damaging elemental ailment.
- **What normally inflicts Shock?** A hit that deals Lightning damage; ground effects can also inflict Shock.
- **Do multiple Shocks stack?** By default, only the Shock with the highest magnitude has an effect, although each instance has its own duration.
- **How can I increase my chance to Shock?** Deal more Lightning damage relative to the target's Ailment Threshold and use modifiers to increased chance to Shock or increased chance to inflict ailments.
- **How can I increase Shock's effect?** Increase its magnitude. This multiplies the base magnitude of 20% and does not change duration.
- **What is the base duration?** 8 seconds on monsters and 4 seconds on players.
- **Can two Shock instances have an effect at once?** Yes. With Stormweaver's Strike Twice, the two highest-magnitude instances affect the target simultaneously, with 25% less magnitude.
- **Can non-Lightning damage inflict Shock?** With Shaper of Storms, non-Lightning damage from the hit is also included in the chance calculation.

## Related Terms

- **Ailment:** An effect applied to a target; Shock is a non-damaging elemental ailment.
- **Hit:** An instance of an attack or spell that can deal damage and, under the conditions described, inflict Shock.
- **Ailment Threshold:** The target's threshold used to calculate the chance to inflict Shock relative to the hit's damage.
- **Magnitude:** The strength of Shock's effect, expressed as increased damage taken.
- **Duration:** How long an instance of Shock remains on the target.
- **Increased damage taken:** A modifier applied after mitigation; Shock's increased damage taken is additive with sources such as Wither.

## Source and Scope

Translated and structured from **“PoE 2 Shock Explained”** by Dreamcore, published on Mobalytics and updated on December 6, 2026: https://mobalytics.gg/poe-2/guides/shock. The page explains Shock and its interactions; the page comments do not add mechanical information to the guide.
