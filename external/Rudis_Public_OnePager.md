# Rudis Ecosystem — Public One-Pager

## Commercial update — 25 December 2026

The project now offers product-led entry points tailored to each reader. [Investor overview](Investor_Read_First.md) · [El Coliseo](../products/El_Coliseo_EN.md) · [Product map](../products/README.md).

El Coliseo and El Umbral provide a controlled demonstration track for simulation, interaction and habitability. They do not establish enterprise integration, production security or market demand. StateOS, RAL and the Evolutionary Palace retain their distinct theses and validation criteria. The proposed next step is a demonstration and bounded evaluation with agreed deliverables and costs; historical economic terms in this document remain non-binding proposals, not agreements or secured funding. Expansion requires separate diligence and authorization. No recipient endorsement is implied.

## Actualización comercial — 25 de diciembre de 2026

La entrada al proyecto se organiza ahora por producto e interés del interlocutor. [Resumen inversor](Investor_Read_First_ES.md) · [El Coliseo](../products/El_Coliseo_ES.md) · [Mapa de productos](../products/README.md).

El Coliseo y El Umbral ofrecen una línea de demostración controlada de simulación, interacción y habitabilidad. No acreditan por sí mismos integración empresarial, seguridad de producción ni demanda comercial. StateOS, RAL y Palacio Evolutivo conservan su propia tesis y criterios de validación. El siguiente paso propuesto es una demostración y una evaluación acotada con entregables y costes acordados; los términos económicos históricos de este documento siguen siendo propuestas no vinculantes, no acuerdos ni financiación conseguida. Cualquier ampliación requiere diligencia y autorización específica. No se presume respaldo del destinatario.

## What Rudis is

Rudis is an experimental constitutional and systems-architecture project exploring how software, agents, institutions and interactive environments can share one governed state without allowing interfaces, runtime control, identity assertions or technical capability to silently become authority.

Its central engineering problem is simple to state:

> A representation of state does not acquire authority over reality merely by claiming to represent it.

Rudis therefore separates identity, evidence, competence, authority, legal/rule evaluation, mandate, execution, continuity and audit as distinct concerns.

## Core architecture

At a public high level, the execution path is:

```text
ACTOR / CLIENT
    -> INTENT
    -> IDENTITY / CLAIM
    -> COMPETENCE / AUTHORITY RESOLUTION
    -> LAW / RULE EVALUATION
    -> MANDATE
    -> SOVEREIGN EXECUTION
    -> RECEIPT / EFFECT
    -> CONTINUITY
    -> AUDIT / OBSERVABILITY
```

Key invariants:

- `IDENTITY != COMPETENCE`
- `EVIDENCE != AUTHORIZATION`
- `REPRESENTATION != AUTHORITY`
- `CLIENT INTENT != SOVEREIGN DECISION`
- `CI GREEN != ACCREDITATION`
- `MERGE != PRODUCTION`

## Product map

```text
PROJECT RUDIS
├── StateOS
│   └── RAL / Authority Layer
└── Rudis Habitat
```

- **StateOS** is the broader causal institutional-state and authority architecture.
- **RAL** is a specialized authority boundary for consequential execution.
- **Rudis Habitat** is the habitable persistent institutional expression of StateOS across multiple legitimate representations.

## Why this matters

Many modern agentic or distributed systems collapse several of these layers into one trusted runtime, SDK, account, token, UI or policy engine. Rudis investigates a stricter model in which technical capability never becomes political or institutional authority by accident.

This makes Rudis relevant to questions such as:

- governed multi-agent systems;
- durable identity and authority separation;
- replay, revocation and stale-state handling;
- auditable causal execution;
- safe representation of authoritative state in clients and virtual worlds;
- recovery without fabricating authority;
- provider and engine neutrality;
- independent falsification of security and governance claims.

## Current maturity

Rudis has:

- a public constitutional / architectural Corpus;
- a private implementation under active development;
- a PRE-D3 campaign focused on integration, reproducibility, recovery, security and independent falsification.

Current public maturity statement:

```text
PRE-D3 = ACTIVE
D3 OPEN = NO
PRODUCTION = NO
REAL CUSTOMERS = NO
REAL MONEY = NO
```

Component-level technical progress must not be confused with global accreditation or production readiness.

## Security and disclosure posture

Rudis is designed to be auditable without making its public repository an attack inventory.

Public material may include architecture, contracts, invariants, decisions, sanitized audit outcomes, known limitations and HOLD states.

Private operational details such as credentials, private repository locators, branches, hashes, CI identifiers, sensitive internal paths, exploit recipes and unnecessary personal data are not published by default.

`TRANSPARENCY != UNRESTRICTED OPERATIONAL DISCLOSURE`

## Evaluation

External technical evaluation is welcome when it preserves:

- factual maturity;
- provenance;
- minimum necessary disclosure;
- separation between private evidence and public claims;
- explicit treatment of failures, reservations and residual risk.

Rudis does not treat external interest, an NDA, a successful build, a merge or a security review as automatic authority to open D3 or production.

## Recommended next reads

- [Investor Read First](./Investor_Read_First.md)
- [Investor & Strategic Partner Dossier — EN / ES](./Rudis_Investor_Introduction_ES_EN.md)
- [Maturity & Limits Statement](./Maturity_and_Limits_Statement.md)
- [External Reading Hub](./README.md)
