# Lampjes in de knoop

Een kerstpuzzel voor één speler. Draai de stukjes snoer tot alle lampjes in de boom branden en er nergens een los eindje overblijft.

- Oplopende levels, met bevroren stukjes vanaf level 4 en twee stroomkringen vanaf level 10
- Elke dag een nieuwe dagpuzzel, met een reeks
- Installeerbaar als app en speelbaar zonder internet

## Op je iPhone zetten

Open de pagina in Safari, tik op Deel en kies Zet op beginscherm.

## Techniek

Alles staat in `index.html`, zonder bibliotheken en zonder bouwstap. `sw.js` zorgt voor offline spelen. De voortgang staat in de browser van de speler (`localStorage`).

## Een nieuwe versie uitbrengen

Hoog het versienummer op in `sw.js` en in `<meta name="versie">` in `index.html`. Beide nummers moeten gelijk zijn. De app op de telefoon ziet de update bij het openen en toont een knop om bij te werken. De voortgang blijft staan.

## Lokaal draaien

Lokaal draaien kan met `python3 -m http.server`.

De lettertypen Lilita One en Nunito vallen onder de SIL Open Font License, zie de map `fonts`.
