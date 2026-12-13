---
title: "Trafikflow"
description: "TomToms trafikflow på kortets landkort: hvor fliserne kommer fra, hvad de koster, og hvordan de tegnes."
---

**Vis trafikflowet** under kontakten for landkortet - slået til som standard - lægger TomToms flowfliser over landkortet: hver vej farvet efter, hvordan trafikken bevæger sig på den, fra grøn over gul og rød til mørkerød. Fliserne leveres gennem integrationen - nøglen når aldrig browseren - og hentes af landkortet for det udsnit, det viser, igen hver gang postens forespørgsel kommer ind, så flowet er lige så gammelt som meldingerne ved siden af; slet ikke, mens ingen kigger. Integrationen gemmer en flise i to minutter, så to kort med samme udsnit deles om én hentning. Hver flise tæller på den post, kortet viste - dens sensor **Flowfliser denne måned** - og på TomTom Generelt; en gratis nøgle har 200.000 af dem om måneden, og et betjeningspanel, der er åbent hele dagen, bruger et par hundrede.

## Farvelægning og knap

**Layout → Landkort** vælger farvelægningen - TomToms standard viser trængsel, hvor trafikken overhovedet bevæger sig; de andre tilføjer de frie veje i grøn, viser absolut hastighed eller forsinkelsen - og hvor dækkende fliserne tegnes. Med indstillingen slået til viser eller skjuler en knap **Trafik** ved siden af opdateringsknappen - og en under titlen i minimalformatets pop-up - flowet for øjeblikket, udfyldt, mens flowet vises; **Vis knappen Trafik** under **Generelt** tager den væk og lader flowet blive tegnet, og **Layout → Knappen Trafik** indstiller dens symbol, dens farver, dens baggrund og dens skrift, ligesom for opdateringsknappen. Virker på begge Home Assistants kortmotorer.
