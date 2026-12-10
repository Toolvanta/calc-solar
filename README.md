# Energy and Solar (toolvanta-solarcalc.netlify.app)

Energy and Solar is a free, browser-only set of calculators for homes and shops dealing with high electricity bills, load-shedding and the move to solar: AC size, UPS backup hours, panel and battery sizing, net metering, generator fuel and the electricity bill slab you are about to cross. It is built for Pakistan first and works anywhere you pay per unit and plan around outages. This README is the build prompt: an AI agent handed only this file must be able to finish the site to a high standard.

## 1. Project at a glance

| Item | Detail |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://toolvanta-solarcalc.netlify.app |
| Category | E. Home, Building & Farm |
| Sister projects | buildcalc (Construction Calculator), homecalc (Home Interior and Moving), farmcalc (Agriculture Tools) |
| Local dev port | 4189 (`npm run dev`, http://localhost:4189) |
| Tools ready | 0 of 16 (all coming soon; the site shows the coming-soon page until the first tool is `ready: true`) |
| Audience 1: households facing big bills | A family in Lahore, Multan or Karachi whose summer bill jumped after crossing a slab, deciding between a second AC, an inverter AC, LED lights or solar. |
| Audience 2: homes and shops with outages | People running a UPS or inverter with batteries for 2 to 6 hours of load-shedding a day, who need to know backup time and which battery to buy. |
| Audience 3: solar buyers | Owners comparing installer quotes for 5 kW to 15 kW systems, on-grid with net metering or hybrid with batteries, who want panel count, inverter size and payback they can check. |
| Audience 4: small businesses | Shops, clinics and small workshops running generators and pumps who need fuel cost per hour and pump or wire sizes. |
| One-line promise | Know the units, the backup hours and the payback before you pay the installer, using your own bill and your own appliances. |

## 2. Prompt for the AI agent

You are building Energy and Solar at toolvanta-solarcalc.netlify.app: 16 calculators about electricity use, backup power, solar, water pumping and fuel, for homes and shops in Pakistan and similar markets. None is finished yet. Your job is to build all 16, apply the identity in section 5, translate the site into 10 languages and make every page rank.

The users are bill payers, not electricians. They have a bill with units and slabs on it, a list of appliances, a UPS that dies before the light comes back, and a solar quote with numbers they cannot check. They want answers in their own terms: units per month, rupees per month, hours of backup, number of panels, years to pay back. Each tool must start from things they know (appliances, hours, the bill), show the working, and flag when a number depends on a rule or tariff that changes.

The standard to beat is the installer's lead-generation calculator (one box for the bill, then a phone number form), outdated slab tables copied without dates, and generic western solar calculators that ignore load-shedding, net metering rules in Pakistan and the habit of running a UPS on tubular batteries. Your tools are neutral, show every assumption, keep tariffs in one dated file and never ask for contact details.

Hard constraints:

- Browser only: no server, no uploads, no database, no paid API, and no live API calls for tariffs or weather. Irradiance and tariff data are bundled as static, dated data files.
- Next.js static export with `trailingSlash: true`; content rendered at build time, tools as client islands.
- English at the root plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh`, as in section 6.
- The "Grid Night" identity in section 5: Orbitron and Montserrat, sunlight yellow `#FDE047` with midnight blue, the `dashboard` layout.
- SEO from sections 7 and 8 and the quality bar in section 9.
- No invented tariffs, rates or yields. Every tariff slab, tax, fuel price, buyback rate, panel price, battery spec and sun-hours figure is "to verify before launch" against the named official source and stored with its effective date.

Order of work:

1. Read `site.config.ts` and the shared `ToolPage`; set `site.theme.accent` to `#FDE047` and build `app/theme.css`.
2. Build the shared appliance list and load model in `lib/load.ts`, and the tariff engine in `lib/tariff.ts` with tests. Most tools reuse them.
3. Ship tools in the build order at the end of section 3, each to the definition of done.
4. Add locales in the rollout order, then blog posts, legal pages, logo and the section 10 checklist.

## 3. Tools and features

| Tool | Route | Status | Priority |
|---|---|---|---|
| AC tonnage calculator | `/` | Coming soon | P1 (home page tool) |
| Solar system size and payback calculator | `/solar-system-size-and-payback-calculator/` | Coming soon | P1 |
| UPS/inverter battery backup calculator | `/ups-inverter-battery-backup-calculator/` | Coming soon | P1 |
| Home electrical load calculator | `/home-electrical-load-calculator/` | Coming soon | P1 |
| Water tank size calculator | `/water-tank-size-calculator/` | Coming soon | P3 |
| Appliance running cost calculator | `/appliance-running-cost-calculator/` | Coming soon | P2 |
| Net metering savings calculator | `/net-metering-savings-calculator/` | Coming soon | P2 |
| Generator fuel cost calculator | `/generator-fuel-cost-calculator/` | Coming soon | P2 |
| Water pump size calculator | `/water-pump-size-calculator/` | Coming soon | P3 |
| Wire gauge calculator | `/wire-gauge-calculator/` | Coming soon | P3 |
| LED bulb savings calculator | `/led-bulb-savings-calculator/` | Coming soon | P3 |
| Fuel average calculator | `/fuel-average-calculator/` | Coming soon | P2 |
| Load-shedding schedule tracker | `/load-shedding-schedule-tracker/` | Coming soon | P2 |
| Solar panel count calculator | `/solar-panel-count-calculator/` | Coming soon | P1 |
| Battery bank size calculator | `/battery-bank-size-calculator/` | Coming soon | P2 |
| Electricity bill slab saver | `/electricity-bill-slab-saver/` | Coming soon | P1 |

**Data files, all to verify before launch:**

- `lib/data/tariffs.ts`: residential and commercial slabs, protected and unprotected categories, fixed charges, time-of-use peak and off-peak rates, fuel charges adjustment and taxes, per distribution company where they differ. Source type: the tariff notified by NEPRA and the Government of Pakistan, cross-checked against the distribution company's (LESCO, IESCO, MEPCO, K-Electric and others) published bill calculator or tariff page. Each entry has `effectiveFrom`, `notification` and `lastChecked`.
- `lib/data/sun.ts`: average daily peak sun hours by month for major cities. Source type: NASA POWER or the Global Solar Atlas (World Bank / ESMAP), downloaded once and bundled with the dataset name and date.
- `lib/data/netMetering.ts`: buyback rate, settlement period and eligibility rules. Source type: the current NEPRA distributed generation and net metering regulations and any later amendment; check the status of policy changes before launch.
- `lib/data/fuel.ts`: petrol, diesel and LPG prices as placeholders only, with the source type "price notified by the Government of Pakistan / OGRA". Fuel tools always let the user type today's price.
- `lib/data/equipment.ts`: typical appliance wattages, panel wattages, battery chemistries and depth of discharge, inverter efficiencies. Source type: manufacturer datasheets and labels; each figure is a default the user can edit.

The page shows "Tariff last checked: <date>, effective from <date>" wherever a tariff is used.

### AC tonnage calculator (`/`, Coming soon)

- **Default flow:** a 12 x 14 ft bedroom, 10 ft ceiling, one sun-facing wall, two people, top floor; the summary tiles show cooling load in BTU/h, recommended tonnage, and estimated monthly units for inverter and non-inverter ACs.
- **Inputs and controls:** room length, width and height (ft or m); floor position (ground, middle, top floor under a roof); sun exposure (none, morning, afternoon, both) per wall; windows (count and size, single or double glazed, shaded or not); occupants (1 to 20); heat-producing appliances (TV, computer, fridge, kitchen); city climate (hot dry, hot humid, moderate) chosen from a city list; insulation (none, roof insulation, foam); AC type (inverter, non-inverter); hours per day; unit price or "use my slab" link.
- **Outputs:** load breakdown tiles (walls, roof, windows, people, appliances); recommended size (0.75, 1, 1.5, 2, 2.5 ton or several units); a bar chart of load sources; monthly units and cost for both AC types; copy, print, share link.
- **Advanced options:** set points (indoor 24 to 28 C); custom U-values; a "two rooms on one AC" check.
- **Validation and edge cases:** rooms over 1,000 sq ft suggest split zones; zero windows allowed; ceilings over 20 ft flagged; result between sizes shows both with the trade-off explained.
- **Presets and examples:** top floor bedroom in Multan, ground floor lounge in Karachi, shop with glass front in Lahore.
- **Formula or method:** sum of heat gains (conduction through walls and roof, solar gain through glass, people, appliances) using a simplified ASHRAE-style load method; 1 ton = 12,000 BTU/h by definition; climate factors and U-values to verify before launch against a published HVAC reference and stored with the source.
- **Privacy note:** inputs stay in the browser and are saved as `solarcalc:ac:inputs`.

### Solar system size and payback calculator (`/solar-system-size-and-payback-calculator/`, Coming soon)

- **Default flow:** a 5 marla home in Lahore using 600 units in a summer month and 250 in winter, on-grid with net metering; the tiles show system size in kW, panel count, inverter size, upfront cost range, yearly savings and payback years.
- **Inputs and controls:** monthly units for 12 months (or summer and winter averages, or import from the bill slab saver); city (for sun hours); system type (on-grid, hybrid, off-grid); roof space in sq ft and shading (none, partial); panel wattage (for example 550 to 600 W, to verify current models); performance ratio (default to verify, editable 0.6 to 0.9); system price per watt (to verify against dated installer quotes); tariff category; net metering on or off; annual tariff increase (%, user-set); panel degradation (%, from datasheet).
- **Outputs:** tiles (kW, panels, inverter kW, cost, savings per year, payback); a monthly generation versus consumption chart; a 25-year cash table with cumulative savings; roof fit check; copy, CSV, print, share link.
- **Advanced options:** battery add-on (links to the Battery bank size calculator); loan financing with an interest rate; self-consumption share for hybrid systems.
- **Validation and edge cases:** roof too small for the system shows the largest that fits; zero units refused; a payback beyond the panel life is shown as "does not pay back"; off-grid with no battery is refused with an explanation.
- **Presets and examples:** 5 kW for a 5 marla home, 10 kW for a 10 marla home with two ACs, 15 kW for a clinic.
- **Formula or method:** kW = yearly units / (365 x average peak sun hours x performance ratio); panels = ceil(kW x 1,000 / panel watts); savings from the tariff engine applied to units offset and exported; payback when cumulative savings exceed cost.
- **Privacy note:** saved as `solarcalc:solar:inputs`.

### UPS/inverter battery backup calculator (`/ups-inverter-battery-backup-calculator/`, Coming soon)

- **Default flow:** 3 fans, 6 LED lights, a router and a TV on a 1 kVA UPS with one 12 V 200 Ah tubular battery; the tiles show load in watts, backup hours and the share of UPS capacity used.
- **Inputs and controls:** appliances list (from the shared appliance library with editable watts and count); UPS or inverter rating (VA or kVA, power factor default to verify) and efficiency; battery chemistry (tubular lead-acid, sealed lead-acid, lithium LiFePO4), voltage (12, 24, 48 V), capacity (Ah) and count; usable depth of discharge per chemistry (defaults from datasheets, to verify).
- **Outputs:** total load, backup hours and minutes, UPS overload warning, a discharge bar showing usable versus reserved energy, recharge time from grid hours; a table per appliance; copy, print, share.
- **Advanced options:** battery age derating; Peukert effect for lead-acid at high loads; run appliances only part of the outage.
- **Validation and edge cases:** load over UPS rating flags an overload before showing hours; zero load refused; 24 V system with one 12 V battery refused with the fix; very long backups (over 24 hours) shown with a note on self-discharge.
- **Presets and examples:** load-shedding kit for a bedroom, a whole-house fans-and-lights setup, a small shop with a freezer.
- **Formula or method:** hours = (battery V x Ah x count x DoD x inverter efficiency) / load W.
- **Privacy note:** saved as `solarcalc:ups:inputs`.

### Home electrical load calculator (`/home-electrical-load-calculator/`, Coming soon)

- **Default flow:** a typical 5 marla home appliance list is loaded; the tiles show connected load (kW), daily units, monthly units and the sanctioned load you would need.
- **Inputs and controls:** rooms and appliances from the shared library (fan, LED, AC by tonnage and type, fridge, freezer, iron, washing machine, water pump, microwave, geyser on electric, computer, TV) with watts, count, hours per day and days per month; a seasonal toggle (summer, winter).
- **Outputs:** connected load, maximum simultaneous load with a diversity factor the user can set, daily and monthly units, a pie of the top consumers, a ranked table; copy, CSV, print, share; "send to" buttons for UPS backup, solar size and bill slab saver.
- **Advanced options:** separate weekday and weekend hours; starting current for motors (pumps, ACs) for inverter sizing.
- **Validation and edge cases:** hours over 24 refused; watts of 0 allowed only for listed items with a "missing" flag; very large loads (over 50 kW) flagged as commercial.
- **Presets and examples:** flat in Karachi, 10 marla home in Islamabad, small office.
- **Formula or method:** units = sum of watts x count x hours x days / 1,000; peak = connected load x diversity factor.
- **Privacy note:** saved as `solarcalc:load:appliances` and shared by the tools that import it.

### Water tank size calculator (`/water-tank-size-calculator/`, Coming soon)

- **Default flow:** a family of 6 with one day of storage; the tiles show daily demand, recommended overhead and underground tank sizes in litres and gallons, and standard tank sizes to buy.
- **Inputs and controls:** people; litres per person per day (default to verify against municipal water agency or WHO guidance, editable); extra uses (car wash, garden, guests); days of storage; supply hours (for areas with timed supply); tank type (overhead, underground, both).
- **Outputs:** daily demand, tank size, dimensions for a concrete tank (L x W x H), nearest plastic tank size from an editable list; copy, print, share.
- **Advanced options:** rooftop rainwater harvesting estimate from roof area and rainfall (rainfall data to verify per city); pump fill time (links to the Water pump size calculator).
- **Validation and edge cases:** zero people refused; very large demands flagged as commercial; gallons shown as imperial gallons in Pakistan (4.546 L) with a toggle for US gallons.
- **Presets and examples:** family of 4 in a flat, family of 8 in a 10 marla house, a small mosque or school.
- **Formula or method:** volume = people x litres per person x days + extras; tank dimensions from volume / 1,000 = m3.
- **Privacy note:** saved as `solarcalc:tank:inputs`.

### Appliance running cost calculator (`/appliance-running-cost-calculator/`, Coming soon)

- **Default flow:** a 1.5 ton inverter AC running 8 hours a day; the tiles show units per day, per month and cost per month at your slab rate.
- **Inputs and controls:** appliance from the library or custom watts; hours per day; days per month; price per unit, or tariff category and current monthly units (to find the marginal slab).
- **Outputs:** units and cost per hour, day, month and season; the marginal cost (what this appliance adds on top of your current bill); comparison of two appliances side by side; copy, print, share.
- **Advanced options:** duty cycle for fridges and ACs; standby power.
- **Validation and edge cases:** hours over 24 refused; zero watts refused; marginal cost can be higher than average cost when the appliance pushes you into a higher slab, and the page explains this.
- **Presets and examples:** fan, fridge, iron, electric geyser, 1.5 ton AC.
- **Formula or method:** units = watts x hours x days / 1,000; cost from the tariff engine as the difference between the bill with and without the appliance.
- **Privacy note:** saved as `solarcalc:running:inputs`.

### Net metering savings calculator (`/net-metering-savings-calculator/`, Coming soon)

- **Default flow:** a 10 kW system in Islamabad with monthly imports and exports estimated; the tiles show units imported, exported, net units, bill with and without solar and yearly savings.
- **Inputs and controls:** system size (kW) or monthly generation; monthly consumption; daytime self-consumption share; tariff category and peak and off-peak split for time-of-use meters; buyback rate and settlement rules (from the dated data file, editable).
- **Outputs:** monthly table of import, export, net, bill before and after; yearly savings; chart of import and export by month; a note on which rule version is used; copy, CSV, print, share.
- **Advanced options:** compare the current rules with a user-entered alternative (for example a different buyback rate) to see the effect of a policy change.
- **Validation and edge cases:** exports greater than generation refused; negative bills shown as credit carried forward according to the rule; rule data older than 6 months shows a warning banner.
- **Presets and examples:** 5 kW, 10 kW and 15 kW homes; a shop with daytime load.
- **Formula or method:** net units = imports minus exports under the settlement rule; bills from the tariff engine; buyback credit = exported units x buyback rate. All rules to verify before launch against the current NEPRA regulations.
- **Privacy note:** saved as `solarcalc:netmeter:inputs`.

### Generator fuel cost calculator (`/generator-fuel-cost-calculator/`, Coming soon)

- **Default flow:** a 5 kVA petrol generator at 50% load for 3 hours a day; the tiles show litres per hour, cost per hour, per day and per month.
- **Inputs and controls:** generator rating (kVA or kW); fuel (petrol, diesel, LPG, natural gas); load (%) or load in watts; consumption at 25, 50, 75 and 100% load from the spec sheet (or a default curve to verify); hours per day; fuel price (user-entered; default placeholder from the dated file).
- **Outputs:** fuel per hour and month, cost per hour and month, cost per unit generated, comparison with grid unit price and with a UPS; copy, print, share.
- **Advanced options:** maintenance cost per 100 hours; oil change intervals; two generators in parallel.
- **Validation and edge cases:** load over rating refused; load under 20% warns about wet stacking for diesel; zero hours shows only fixed costs.
- **Presets and examples:** home petrol 3.5 kVA, shop diesel 10 kVA, LPG converted generator.
- **Formula or method:** interpolate consumption between spec-sheet load points; cost = litres x price; cost per unit = cost / (load kW x hours).
- **Privacy note:** saved as `solarcalc:genset:inputs`.

### Water pump size calculator (`/water-pump-size-calculator/`, Coming soon)

- **Default flow:** lift from an underground tank to an overhead tank 40 ft up, 1,000 litres in 20 minutes, 1 inch pipe; the tiles show total head, flow, pump power in hp and kW, and running cost per fill.
- **Inputs and controls:** suction lift and delivery height (ft or m); pipe length, diameter and material (PVC, GI); bends and valves count; required flow (litres per minute) or tank volume and fill time; pump efficiency (default to verify); motor efficiency.
- **Outputs:** static head, friction loss, total head, hydraulic power, motor power, the next standard pump size (0.5, 0.75, 1, 1.5, 2 hp), electricity per fill; a head diagram; copy, print, share.
- **Advanced options:** boring depth for submersible pumps (links to buildcalc's Boring/borewell cost estimator); solar pump sizing (links to farmcalc's Tube well solar size calculator).
- **Validation and edge cases:** suction lift beyond practical limits for surface pumps (about 7 to 8 m at sea level, to cite) suggests a submersible; zero flow refused; pipe too small for the flow flags high velocity.
- **Presets and examples:** house overhead tank, three-storey building, garden irrigation.
- **Formula or method:** hydraulic power = density x g x flow x head; friction by the Hazen-Williams equation with C by pipe material from a standard hydraulics reference.
- **Privacy note:** saved as `solarcalc:pump:inputs`.

### Wire gauge calculator (`/wire-gauge-calculator/`, Coming soon)

- **Default flow:** a 1.5 ton AC circuit, 230 V, 15 m run; the tiles show current, recommended cable size in mm2 with its local name, voltage drop and breaker size.
- **Inputs and controls:** load (watts or amps); voltage (230 V single phase, 400 V three phase); power factor; run length (one way, m or ft); installation method (in conduit, surface, buried); copper or aluminium; allowed voltage drop (default 3%, to verify against the wiring code used).
- **Outputs:** design current, cable size by ampacity, cable size by voltage drop, the larger of the two, breaker rating; local names (such as 3/29, 7/29, 7/36, 7/44, mapped to mm2 only after checking cable maker catalogues); copy, print, share.
- **Advanced options:** solar DC strings (current at panel Isc, DC drop); grouping derating.
- **Validation and edge cases:** loads beyond the largest listed cable suggest a three-phase supply or an electrician; zero length refused; aluminium flagged as needing larger sizes.
- **Presets and examples:** AC circuit, kitchen sockets, a 20 m feed to a rooftop solar inverter.
- **Formula or method:** I = P / (V x PF); voltage drop = 2 x L x I x R per metre (single phase); ampacity and resistance tables from cable maker datasheets and IEC 60364-5-52 style tables, to verify before launch.
- **Privacy note:** saved as `solarcalc:wire:inputs`. A note says the final choice belongs to a licensed electrician.

### LED bulb savings calculator (`/led-bulb-savings-calculator/`, Coming soon)

- **Default flow:** 10 old 40 W tube lights replaced by 18 W LED tubes, 6 hours a day; the tiles show units saved per month, money saved and payback in months.
- **Inputs and controls:** rows of old bulbs (type: incandescent, CFL, tube light; watts; count); replacement LED watts and price; hours per day; price per unit.
- **Outputs:** units and money saved per month and year, payback months, a before and after bar chart; copy, print, share.
- **Advanced options:** UPS backup gain (longer backup with lower load, linked to the UPS calculator); bulb life comparison.
- **Validation and edge cases:** LED watts higher than old watts flagged; zero hours refused.
- **Presets and examples:** whole house switch, shop lighting, street light on a boundary wall.
- **Formula or method:** saved units = (old W minus new W) x count x hours x days / 1,000; payback = LED cost / monthly savings.
- **Privacy note:** saved as `solarcalc:led:inputs`.

### Fuel average calculator (`/fuel-average-calculator/`, Coming soon)

- **Default flow:** a 70 cc bike filled with 3 litres after 150 km; the tiles show km per litre, litres per 100 km and cost per km.
- **Inputs and controls:** method (tank-to-tank with odometer readings, or distance and litres); distance (km or miles); fuel (litres or gallons); fuel price; vehicle type label (bike, car, rickshaw, van).
- **Outputs:** km/L, L/100 km, mpg (imperial and US), cost per km, monthly fuel cost from daily distance; a log of fill-ups with a trend chart; copy, CSV, print.
- **Advanced options:** CNG or LPG units (kg) for converted cars; compare two vehicles.
- **Validation and edge cases:** odometer readings going backwards refused; zero litres refused; unusual values (over 100 km/L for a car) flagged as a possible typo.
- **Presets and examples:** daily commute on a 125 cc bike, Lahore to Islamabad by car, a loader rickshaw.
- **Formula or method:** km/L = distance / litres; L/100 km = 100 / km/L.
- **Privacy note:** the fill-up log is saved as `solarcalc:fuel:log` with export and delete.

### Load-shedding schedule tracker (`/load-shedding-schedule-tracker/`, Coming soon)

- **Default flow:** the user types their area's outage slots (for example 10:00 to 12:00 and 16:00 to 17:00); a 24-hour ring shows power on and off, with a countdown to the next outage and a UPS charge plan.
- **Inputs and controls:** outage slots per day (start and end), different weekday and weekend schedules, or "paste the schedule text" with a parser for common formats; UPS battery data (from the UPS calculator) to estimate charge state.
- **Outputs:** 24-hour ring, next outage countdown, total hours off per day and week, battery charge simulation across the day, suggested times to run the washing machine and iron; ICS export of outages; print.
- **Advanced options:** several locations (home, shop); in-tab browser notifications 10 minutes before an outage (only after the user allows it, only while the tab is open).
- **Validation and edge cases:** overlapping slots merged; slots crossing midnight handled; a schedule with more than 20 hours off flagged as a likely typo.
- **Presets and examples:** two-hour rotation, a feeder with 6 hours off in summer, a shop with evening outages.
- **Formula or method:** interval arithmetic on minutes since midnight; charge simulation from charger current and battery capacity.
- **Privacy note:** schedules are typed by the user and never fetched from or sent to any company; saved as `solarcalc:outage:schedules`.

### Solar panel count calculator (`/solar-panel-count-calculator/`, Coming soon)

- **Default flow:** 20 units a day in Karachi with 550 W panels; the tiles show panels needed, total kW, roof area and daily generation by month.
- **Inputs and controls:** daily units (or import from the load calculator); city; panel wattage, dimensions and efficiency (from datasheet); losses (temperature, dust, wiring, inverter; defaults to verify); tilt and orientation (south-facing default).
- **Outputs:** panels, kW, roof area, monthly generation chart, worst month coverage; string layout suggestion for the chosen inverter voltage window; copy, print, share.
- **Advanced options:** design for the worst month or the yearly average; bifacial gain; east-west split.
- **Validation and edge cases:** roof area too small shows the most that fits; panel voltage outside the inverter window flagged; zero units refused.
- **Presets and examples:** 10 units a day flat, 30 units a day house, 50 units a day clinic.
- **Formula or method:** panels = ceil(daily units / (panel kW x peak sun hours x (1 minus losses))).
- **Privacy note:** saved as `solarcalc:panels:inputs`.

### Battery bank size calculator (`/battery-bank-size-calculator/`, Coming soon)

- **Default flow:** a 1,200 W night load for 5 hours on a 48 V system; the tiles compare lithium (LiFePO4) and tubular lead-acid: Ah needed, number of batteries, weight, cycle life and cost per usable kWh over life.
- **Inputs and controls:** load (watts, or import from the load calculator); backup hours; system voltage (12, 24, 48 V); chemistry options with DoD, round-trip efficiency, cycle life and price (from datasheets and dated quotes, to verify); days of autonomy for off-grid.
- **Outputs:** Ah, series and parallel arrangement, battery count, usable kWh, cost upfront and per cycle; side-by-side comparison chart; copy, print, share.
- **Advanced options:** temperature derating for hot rooftops; charge current limit from the inverter.
- **Validation and edge cases:** voltage not divisible by the battery voltage refused; mixing chemistries refused; very large banks (over 50 kWh) flagged.
- **Presets and examples:** UPS for a flat, hybrid solar home, off-grid farmhouse.
- **Formula or method:** Ah = load W x hours / (system V x DoD x efficiency); cost per usable kWh over life = price / (usable kWh x cycles).
- **Privacy note:** saved as `solarcalc:battery:inputs`.

### Electricity bill slab saver (`/electricity-bill-slab-saver/`, Coming soon)

- **Default flow:** the user picks a distribution company and category, enters the current meter reading, last reading and reading date; the tiles show units used so far, units left before the next slab, days left in the cycle and a daily budget to stay under it.
- **Inputs and controls:** distribution company; tariff category (protected or not, as defined in the dated data file); previous reading and date; current reading and date; expected reading date; optional appliance list to see which one to cut.
- **Outputs:** units so far, projected units at the reading date, the slab you will land in, units left before the next slab, units per day allowed, estimated bill now and at the projected reading; a slab ladder chart with your position; copy, print, share.
- **Advanced options:** history of past months to warn about protected status rules (where the rule depends on previous months); time-of-use meters.
- **Validation and edge cases:** current reading lower than previous refused (with "meter replaced?" option); reading dates in the wrong order refused; tariff data older than the latest notification shows a banner.
- **Presets and examples:** a LESCO home near 200 units, a K-Electric flat, a MEPCO home in summer.
- **Formula or method:** projected units = used so far / days so far x cycle days; bill from the tariff engine with slabs, fixed charges, adjustments and taxes as notified, all to verify before launch.
- **Privacy note:** readings stay in the browser, saved as `solarcalc:slab:readings` with a clear button.

### Build order

1. Electricity bill slab saver and Appliance running cost calculator: highest local demand, both prove the tariff engine.
2. Home electrical load calculator: the shared appliance list every other tool imports.
3. UPS/inverter battery backup calculator and Battery bank size calculator.
4. AC tonnage calculator (home page tool).
5. Solar panel count calculator, then Solar system size and payback calculator.
6. Net metering savings calculator (needs current rule verification).
7. LED bulb savings, Generator fuel cost and Fuel average calculators.
8. Load-shedding schedule tracker.
9. Water tank size, Water pump size and Wire gauge calculators.

## 4. UI and UX

**Home page.** The AC tonnage calculator sits in the main dashboard panel at the top. Tools are grouped into five named rows, each with a small cell-styled icon tile:

- **Bills and appliances:** Electricity bill slab saver, Appliance running cost calculator, Home electrical load calculator, LED bulb savings calculator, AC tonnage calculator.
- **Solar:** Solar system size and payback calculator, Solar panel count calculator, Net metering savings calculator.
- **Backup power:** UPS/inverter battery backup calculator, Battery bank size calculator, Load-shedding schedule tracker, Generator fuel cost calculator.
- **Water and pumps:** Water tank size calculator, Water pump size calculator.
- **Wiring and fuel:** Wire gauge calculator, Fuel average calculator.

Then "Data and sources" (tariff and sun-hours dates), the two blog posts, an FAQ and the sponsor list.

**Tool page anatomy (dashboard):** H1 and intro; a row of 3 to 5 summary tiles (the answer first); the input panel on the inline start and a chart on the inline end; a detailed table below; then "How it is calculated" with the data dates, "How to use", FAQ, related tools. The sponsor list is a right rail beside the chart and table on desktop, and below the tool on mobile.

**States:**

- **Empty state:** each tool starts with a realistic example (a 5 marla home appliance list) and a "Use my own" button that clears it.
- **Loading:** most results are instant; the 25-year cash table and the charge simulation run in a Web Worker when inputs change quickly, with a thin progress line on the chart.
- **Errors:** next to the field, in plain words: "The UPS is 1 kVA but the load is 1,300 W. Remove an appliance or use a bigger UPS."
- **Success:** the main tile changes and the next step is offered: "Size a battery for this load" or "See if solar pays back".

**Mobile at 360 px:** tiles become a 2-column grid with the main tile full width; inputs come before the chart; charts are full width, 220 px tall, with a table toggle; the appliance list uses steppers for counts.

**Accessibility (WCAG 2.2 AA):** labels with units on every input; tiles are a description list read in order; charts have a data table alternative and `aria-describedby` summaries; the load-shedding ring has a text list of slots; focus rings in sunlight yellow on midnight in dark mode and midnight on yellow in light mode.

**Autosave and reset:** every tool saves to `solarcalc:<tool>:...`; appliance lists are shared across tools; "Reset to example" and "Clear saved data" on every page.

**Undo:** appliance lists, fill-up logs and outage schedules support undo and redo.

**Sharable URLs:** all calculators encode inputs in the URL so an installer and a customer look at the same numbers.

**Print:** a one-page report with the tiles, chart as a line drawing, the table, assumptions and data dates.

**Performance budget:** under 150 KB gzip JS per tool route, LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms. Charts are drawn with a small in-house SVG chart component, loaded per route; tariff and sun data are split per tool so no page loads all of it.

## 5. Visual identity

**Theme name: Grid Night.** Sunlight yellow against a midnight blue sky: the control panel of a solar inverter at dusk. Technical, clear and calm, with numbers at the centre, never alarmist about bills.

**Fonts** (exactly two families):

| Role | Family | Weights | Use |
|---|---|---|---|
| Headings and tile figures | Orbitron | 500, 700 | H1 to H3, numbers in summary tiles (24 px and above only) |
| Body, labels, tables | Montserrat | 400, 600 | Text, form labels, tables with `tabular-nums` |

Orbitron has only the `latin` subset (checked in font-data.json), so Russian, Arabic, Urdu, Hindi and Chinese headings use the body or script font. Montserrat has `latin`, `latin-ext` and `cyrillic`, so Russian headings fall back to Montserrat 600.

```ts
import { Orbitron, Montserrat } from "next/font/google";

export const heading = Orbitron({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--tk-font-heading",
});

export const body = Montserrat({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "600"],
  display: "swap",
  preload: false,
  variable: "--tk-font-body",
});
```

**Colour tokens** (`app/theme.css`; change `site.theme.accent` from `#7bb2ea` to `#FDE047`):

| Token | Light | Dark | Role |
|---|---|---|---|
| `--tk-brand` | `#FDE047` | `#FDE047` | Sunlight yellow: main tile fill, primary button fill, chart highlight |
| `--tk-brand-ink` | `#0B1430` | `#0B1430` | Midnight text on yellow |
| `--tk-accent-2` | `#1D4ED8` | `#7DD3FC` | Links, chart second series |
| `--tk-bg` | `#F4F6FB` | `#0B1430` | Page |
| `--tk-surface` | `#FFFFFF` | `#13204A` | Panels and tiles |
| `--tk-ink` | `#0F172A` | `#E2E8F0` | Body text |
| `--tk-muted` | `#475569` | `#94A3B8` | Units and hints |
| `--tk-border` | `#CBD5E1` | `#24345F` | Panel borders, busbar lines |
| `--tk-success` | `#15803D` | `#4ADE80` | Savings, within limits |
| `--tk-warning` | `#B45309` | `#FBBF24` | Close to a slab, tight backup |
| `--tk-danger` | `#B91C1C` | `#F87171` | Overload, errors |

Yellow is a fill only in light mode, always with `#0B1430` text on it; it is never text on a white or pale background. In dark mode yellow may be used as text on midnight (13.77:1).

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 16.51:1 | 14.72:1 |
| muted on bg | 7.01:1 | 7.08:1 |
| accent-2 on bg | 6.20:1 | 10.89:1 |
| accent-2 on surface | 6.70:1 | 9.45:1 |
| brand-ink on brand | 13.77:1 | 13.77:1 |
| success / warning / danger on surface | 5.02 / 5.02 / 6.47:1 | 9.04 / 9.44 / 5.69:1 |
| brand as text on bg (dark only) | not used | 13.77:1 |

**Layout: `dashboard`.**

- **Header:** a midnight `#0B1430` bar in both modes, logo at the inline start with "Energy and Solar" in Orbitron 500; the five groups in a horizontal menu that scrolls sideways on mobile; a language switcher as a small globe-free text button ("EN") opening a list of languages in their own names.
- **Home page:** the AC tonnage tool in a large panel with tiles, then five group rows, then data and sources, blog, FAQ, sponsors.
- **Tool page grid:** 12 columns, max 1200 px; tiles across the top (3 to 5), inputs in 5 columns, chart in 7, table full width, sponsor rail outside the grid at 1280 px and up, otherwise under the table.
- **Panels and tiles:** radius 4 px, 1 px `--tk-border`, no shadows in dark mode and a faint `0 1px 3px rgba(15,23,42,0.08)` in light mode. Icons: 2 px stroke, square joins, built on a 24 px grid (sun, panel, battery, plug, drop, gauge).
- **Signature detail: solar-cell tiles.** Summary tiles are drawn as photovoltaic cells: the four corners are chamfered by 6 px like mono-crystalline cells, and two thin busbar lines in `--tk-border` run across the tile behind the number. The main tile is filled sunlight yellow. No other project uses chamfered cell tiles.
- **Motion:** tile numbers count up over 300 ms when a result changes; chart bars grow over 240 ms. With `prefers-reduced-motion: reduce` numbers change instantly and bars do not animate.

**How this differs from its sisters.** buildcalc (Construction Calculator) is grey stone with hazard yellow and a measured drawing canvas; homecalc (Home Interior and Moving) is warm terracotta and linen with serif headings and a magazine layout; farmcalc (Agriculture Tools) is olive and soil brown, a searchable reference. Energy and Solar is the only dark-sky, data-first dashboard, with chamfered solar-cell tiles and a technical display font.

**Logo prompt:**

> A flat vector logo mark: a quarter sun in the top-left corner sending five straight rays down to the right, where they meet a solar panel drawn as a 3 by 3 grid of square cells tilted slightly toward the sun. Sun and rays in sunlight yellow #FDE047, panel frame and cell lines in midnight blue #0B1430, cell fills in #1D4ED8. Geometric, flat, 2 px stroke at 64 px, square ends, no gradients, no glow, no text. Must read at 16 px: at that size it becomes a yellow corner arc and a blue 3 by 3 grid.

Negative prompt: no letters, no words, no house, no lightning bolt, no plug, no leaf, no 3D, no lens flare, no gradient, no photorealism, no extra colours.

Variants:

- **Favicon:** the 3 by 3 panel grid with one yellow ray, on midnight, at 16, 32 and 48 px.
- **Horizontal lockup:** the mark plus "ENERGY AND SOLAR" in Orbitron 700 in `#0B1430` (light) or `#FDE047` (dark).
- **Dark mode:** panel lines in `#7DD3FC`, sun stays `#FDE047`, on `#0B1430`.

Deliverables in `public/brand/`: `mark.svg`, `lockup.svg`, `mark-dark.svg`, `favicon.ico`, `apple-touch-icon.png` (180), `og-default.png` (1200 x 630, midnight background, a row of cell tiles and the lockup). Copy `icon.png` (512) and `apple-icon.png` (180) into `app/`.

## 6. Languages

English stays at the root; ten locales are prefixed: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing:** `app/[locale]/...` with `generateStaticParams`; English served at the root from shared components; English slugs everywhere (`/ur/electricity-bill-slab-saver/`). No redirects by IP or browser language; a dismissible suggestion bar, choice saved as `solarcalc:locale`.

**Messages:** typed JSON per locale in `messages/`; missing keys fall back to English and fail CI; a locale is published only when the page is complete.

**Formatting:** `Intl.NumberFormat` and `Intl.DateTimeFormat` with the page locale for units (kWh), money and dates. `ar` offers Arabic-Indic or Latin digits as a user setting; `ur` offers lakh and crore grouping for PKR; `hi` uses lakh grouping (`en-IN` style). Times in the load-shedding tracker follow the locale's 12 or 24-hour habit with a user toggle.

**RTL for `ar` and `ur`:** `dir="rtl"`, logical properties, mirrored chevrons and progress directions; charts, the 24-hour ring, meter readings and number inputs stay LTR.

**Fonts per script:** Arabic uses Noto Naskh Arabic; Urdu uses Noto Nastaliq Urdu for headings and short UI and Noto Naskh Arabic for tables and labels, with extra line height (1.9); Hindi uses Noto Sans Devanagari for body with Orbitron only for Latin numerals in tiles; Chinese uses the system stack; Russian headings fall back to Montserrat because Orbitron lacks Cyrillic.

**Localised content beyond words:**

| Tool | What changes |
|---|---|
| Electricity bill slab saver | Only for markets with verified tariff data (Pakistan at launch); other locales show "enter your unit price" mode and hide the company list. |
| Net metering savings calculator | Rules differ by country; non-Pakistani locales use a generic "export rate" input until rules are verified. |
| Solar system size and payback, Solar panel count | Sun-hours city list per locale audience (Pakistan, India, Gulf, Latin America, Indonesia); currency. |
| Wire gauge calculator | Voltage (230 V in most, 220 V option), cable naming (local names only in `ur`), AWG shown alongside mm2 for `es` and `pt`. |
| Fuel average calculator | km/L in `ur`, `hi`, `id`; L/100 km first in `de`, `fr`, `ru`, `es`, `pt`; mpg as an option. |
| Load-shedding schedule tracker | Text and examples for `ur`, `hi`, `ar`, `id`, `es`, `pt`, `fr` where outages are common. |
| Water tank size calculator | Imperial gallons for `ur`, litres first elsewhere. |

**Rollout order:**

| Order | Locale | Reason |
|---|---|---|
| 1 | `ur` | Home market: bills, slabs and load-shedding searched in Urdu. |
| 2 | `hi` | Inverter batteries and rooftop solar are large search topics in India. |
| 3 | `ar` | AC sizing and solar in the Gulf; Arabic-speaking expats. |
| 4 | `pt` | Brazil has a large rooftop solar market. |
| 5 | `es` | Latin America, solar and generators. |
| 6 | `id` | Outages and fuel average searches. |
| 7 | `fr` | West Africa: generators, off-grid solar. |
| 8 | `de` | Solar-savvy, high-value traffic. |
| 9 | `ru` | Generators and fuel use. |
| 10 | `zh` | Lowest fit; last. |

**SEO per locale:** native titles, descriptions, H1, intros and FAQ built around local searches (for example "بجلی کا بل کیلکولیٹر" in Urdu, "इन्वर्टर बैटरी बैकअप कैलकुलेटर" in Hindi, "calculadora de energia solar" in Portuguese), hreflang for all 11 plus `x-default`, and a locale sitemap.

## 7. Technical SEO

- **Rendering:** static export; H1, intro, method, data dates, steps, FAQ and JSON-LD rendered in server `page.tsx`; tools as client islands. A static worked example in the HTML shows the method even with JavaScript off.
- **URLs:** `trailingSlash: true`, lowercase, one canonical per page; query-string state excluded.
- **Robots and sitemap:** `robots.txt` allows all and points to the sitemap; `sitemap.xml` lists only ready tools, posts and site pages, with hreflang alternates and real dates; coming-soon tools stay `noindex` and out of the sitemap.
- **Metadata:** Open Graph and Twitter cards; a generated OG image per tool on midnight with a yellow cell tile showing the tool name in Orbitron.
- **JSON-LD:** `WebSite` and `Organization` (plus `ItemList`) on home; `WebApplication` per tool (`applicationCategory: "UtilitiesApplication"`, `operatingSystem: "Any"`, price 0); `BreadcrumbList`; `FAQPage` only with visible FAQs; `HowTo` on the slab saver, UPS backup and panel count pages where steps are shown. A `Dataset` description is not used, because the data is a bundled snapshot, not a published dataset.
- **Error pages:** a custom 404 ("No power on this page") with a client-side tool search and the five groups.
- **Performance:** `next/font` with `display: "swap"`, preload only Orbitron; SVG icons inline; raster images AVIF or WebP with width and height; tariff and sun data split per route; workers and the chart module loaded on demand.
- **Headers (`netlify.toml`):** immutable caching for `/_next/static/*` and the data chunks, revalidation for HTML; CSP for a static site with GA4 (`script-src 'self' https://www.googletagmanager.com`, Google Analytics hosts in `connect-src` and `img-src`, `frame-ancestors 'none'`), `nosniff`, `strict-origin-when-cross-origin`, and a `Permissions-Policy` that disables camera, microphone and geolocation.
- **Internal links:** load calculator to UPS, battery, panel count and slab saver; pump size to buildcalc's boring estimator and farmcalc's tube well solar tool; each tool to its group and blog post; footer to buildcalc, homecalc and farmcalc.
- **Monitoring:** Search Console and Bing verification files, Lighthouse CI at 95 or above in every category, link checker in CI, and a scheduled CI check that fails when `tariffs.ts` `lastChecked` is older than 90 days.

## 8. On-page SEO

### AC tonnage calculator (`/`)

- **Intent:** choose the right AC size for a room.
- **Keywords:** ac tonnage calculator, which ac size for my room, 1.5 ton ac room size, ac size calculator by sq ft, btu calculator.
- Title (50 chars): AC Tonnage Calculator: Right AC Size for Your Room
- Meta description (147 chars): Find the AC size in tons and BTU for your room from size, sun, floor and people, and compare monthly units for inverter and non-inverter ACs. Free.
- **H1:** AC Tonnage Calculator
- **Intro:** Enter your room size, sun exposure and floor to get the cooling load and the AC size to buy. See what an inverter and a non-inverter AC would add to your monthly units.
- **How to use:** 1. Enter room size. 2. Set sun, floor and windows. 3. Add people and appliances. 4. Choose AC type and hours. 5. Read size and cost.
- **FAQ:** What size AC for a 12 x 14 room? Is 1 ton enough for a top floor room? How much does an inverter AC save? What is BTU? Can one AC cool two rooms?
- **Related:** Appliance running cost calculator, Home electrical load calculator, Electricity bill slab saver.

### Solar system size and payback calculator (`/solar-system-size-and-payback-calculator/`)

- **Intent:** size a home solar system and see payback.
- **Keywords:** solar system size calculator, solar payback calculator pakistan, how many kw solar do i need, 10kw solar system calculator, solar roi calculator.
- Title (50 chars): Solar System Size and Payback Calculator for Homes
- Meta description (151 chars): Size your solar system from 12 months of units and city sun hours, then see panels, inverter, cost, yearly savings and payback years. Free and private.
- **H1:** Solar System Size and Payback Calculator
- **Intro:** Enter your monthly units and city to get the system size, panel count and inverter size you need. Add a price to see savings by year and when the system pays for itself.
- **How to use:** 1. Enter units by month. 2. Choose city and system type. 3. Check roof space. 4. Enter the quoted price. 5. Read size and payback.
- **FAQ:** How many kW do I need for 600 units? How long is the payback? On-grid or hybrid? How much roof space for 10 kW? Do panels lose power over time?
- **Related:** Solar panel count calculator, Net metering savings calculator, Battery bank size calculator.

### UPS/inverter battery backup calculator (`/ups-inverter-battery-backup-calculator/`)

- **Intent:** backup time of a UPS and battery.
- **Keywords:** ups backup time calculator, battery backup calculator, inverter battery backup hours, 200ah battery backup time, ups load calculator.
- Title (50 chars): UPS Backup Calculator: Battery Hours for Your Load
- Meta description (151 chars): Work out how long your UPS or inverter battery lasts for fans, lights and TV, with overload checks for tubular and lithium batteries. Free and private.
- **H1:** UPS and Inverter Battery Backup Calculator
- **Intro:** Add the appliances you run during load-shedding and your battery details to get backup hours. The page warns you when the load is too much for the UPS.
- **How to use:** 1. Add appliances. 2. Enter UPS rating. 3. Choose battery type and size. 4. Read backup hours. 5. Try removing a load.
- **FAQ:** How long will a 200 Ah battery last? Tubular or lithium? Why does my backup drop in summer? How many fans can a 1 kVA UPS run? How long does recharging take?
- **Related:** Battery bank size calculator, Home electrical load calculator, Load-shedding schedule tracker.

### Home electrical load calculator (`/home-electrical-load-calculator/`)

- **Intent:** total load and monthly units of a home.
- **Keywords:** home load calculator, electrical load calculation for house, how many units does my house use, sanctioned load calculator, appliance wattage list.
- Title (47 chars): Home Electrical Load Calculator: Watts to Units
- Meta description (150 chars): List your appliances to get connected load in kW, daily and monthly units, peak load and the top consumers in your home. Free, private and in browser.
- **H1:** Home Electrical Load Calculator
- **Intro:** Add your appliances with their hours to get your home's load in kW and units per month. Send the list to the UPS, solar or bill tools without typing it again.
- **How to use:** 1. Add appliances by room. 2. Set hours and days. 3. Choose season. 4. Read load and units. 5. Send to another tool.
- **FAQ:** What is connected load? How many units does a fridge use? What is sanctioned load? Why does my bill show more units? What is a diversity factor?
- **Related:** UPS/inverter battery backup calculator, Solar panel count calculator, Electricity bill slab saver.

### Water tank size calculator (`/water-tank-size-calculator/`)

- **Intent:** right size of water tank for a family.
- **Keywords:** water tank size calculator, how many litres water tank for family, overhead tank size, underground tank size calculator, water storage calculator.
- Title (50 chars): Water Tank Size Calculator: Litres for Your Family
- Meta description (143 chars): Find the overhead and underground water tank size for your family from people, daily use and storage days, with concrete tank dimensions. Free.
- **H1:** Water Tank Size Calculator
- **Intro:** Enter the people in your home and how many days of storage you need to get tank sizes in litres and gallons. Concrete tank dimensions are worked out for you.
- **How to use:** 1. Enter people. 2. Set litres per person. 3. Add extra uses. 4. Choose days of storage. 5. Read tank sizes.
- **FAQ:** What size tank for a family of 6? How much water does one person use? Overhead or underground? Imperial or US gallons? How big is a 1,000 gallon tank?
- **Related:** Water pump size calculator, Home electrical load calculator, Load-shedding schedule tracker.

### Appliance running cost calculator (`/appliance-running-cost-calculator/`)

- **Intent:** what an appliance costs to run.
- **Keywords:** appliance running cost calculator, how much does an ac cost per month, electricity cost per appliance, fan running cost, fridge units per month.
- Title (51 chars): Appliance Running Cost Calculator: Units and Rupees
- Meta description (148 chars): See what a fan, fridge, iron or AC adds to your bill per hour, day and month, including the slab effect on your unit price. Free and private to use.
- **H1:** Appliance Running Cost Calculator
- **Intro:** Pick an appliance and how long it runs to see the units and money it adds each month. The page shows when one more appliance pushes your bill into a higher slab.
- **How to use:** 1. Choose an appliance. 2. Enter hours and days. 3. Enter your price or current units. 4. Read cost per month. 5. Compare two appliances.
- **FAQ:** How much does a 1.5 ton AC cost per month? Does a fan use much? Why is my marginal cost higher? What about standby power? Inverter fridge or normal?
- **Related:** Electricity bill slab saver, AC tonnage calculator, LED bulb savings calculator.

### Net metering savings calculator (`/net-metering-savings-calculator/`)

- **Intent:** savings from net metering.
- **Keywords:** net metering calculator, net metering savings pakistan, solar export units calculator, buyback rate calculator, net billing calculator.
- Title (47 chars): Net Metering Savings Calculator for Solar Homes
- Meta description (148 chars): Estimate units imported and exported, your bill before and after solar and yearly savings under the current net metering rules. Free and in browser.
- **H1:** Net Metering Savings Calculator
- **Intro:** Enter your system size and monthly use to see imported and exported units and the bill with and without solar. The rule version and its date are shown with every result.
- **How to use:** 1. Enter system size. 2. Enter monthly use and daytime share. 3. Check the buyback rate. 4. Read the monthly table. 5. Compare with another rule.
- **FAQ:** How does net metering work? What is the buyback rate? What happens to extra units? Does net metering change payback? What if the rules change?
- **Related:** Solar system size and payback calculator, Solar panel count calculator, Electricity bill slab saver.

### Generator fuel cost calculator (`/generator-fuel-cost-calculator/`)

- **Intent:** fuel cost of running a generator.
- **Keywords:** generator fuel consumption calculator, generator petrol per hour, diesel generator cost per hour, generator running cost, kva fuel calculator.
- Title (45 chars): Generator Fuel Cost Calculator: Cost per Hour
- Meta description (149 chars): Find litres per hour and fuel cost per hour, day and month for petrol, diesel or LPG generators at your load, and compare with grid units. Free tool.
- **H1:** Generator Fuel Cost Calculator
- **Intro:** Enter the generator size, fuel and load to get fuel use and cost per hour and month. Compare the cost per unit with your grid price and a UPS.
- **How to use:** 1. Enter generator rating. 2. Choose fuel. 3. Set load and hours. 4. Enter fuel price. 5. Read cost per hour and month.
- **FAQ:** How much petrol does a 5 kVA generator use? Is diesel cheaper to run? Why does low load waste fuel? Generator or UPS? How often should oil be changed?
- **Related:** Fuel average calculator, UPS/inverter battery backup calculator, Load-shedding schedule tracker.

### Water pump size calculator (`/water-pump-size-calculator/`)

- **Intent:** pump horsepower for a lift and flow.
- **Keywords:** water pump size calculator, pump hp calculator, how much hp pump for 3 storey, pump head calculation, motor size for water tank.
- Title (49 chars): Water Pump Size Calculator: HP by Height and Flow
- Meta description (147 chars): Work out total head, friction loss and the pump size in hp and kW to lift water to your tank, with running cost per fill. Free and runs in browser.
- **H1:** Water Pump Size Calculator
- **Intro:** Enter the height, pipe and flow you need to get total head and the right pump size. See how much electricity each tank fill uses.
- **How to use:** 1. Enter suction and delivery height. 2. Enter pipe size and length. 3. Set flow or fill time. 4. Read head and hp. 5. Check running cost.
- **FAQ:** What hp pump for a 3 storey house? What is total head? Why does pipe size matter? Surface or submersible? How long to fill a 1,000 litre tank?
- **Related:** Water tank size calculator, Home electrical load calculator, Wire gauge calculator.

### Wire gauge calculator (`/wire-gauge-calculator/`)

- **Intent:** cable size for a home circuit.
- **Keywords:** wire size calculator, cable size for ac, wire gauge calculator mm2, 7/29 wire load capacity, voltage drop calculator.
- Title (47 chars): Wire Gauge Calculator: Cable Size for Home Load
- Meta description (148 chars): Find the cable size in mm2 for a home circuit from load, length and voltage drop, with local cable names and breaker size. Free and in your browser.
- **H1:** Wire Gauge Calculator
- **Intro:** Enter the load and cable length to get the cable size that is safe for current and voltage drop. Local cable names are shown next to mm2.
- **How to use:** 1. Enter load. 2. Choose voltage. 3. Enter run length. 4. Choose installation. 5. Read cable and breaker size.
- **FAQ:** Which wire for a 1.5 ton AC? What does 7/29 mean? Why does length matter? Copper or aluminium? Which breaker size?
- **Related:** Home electrical load calculator, Water pump size calculator, Solar panel count calculator.

### LED bulb savings calculator (`/led-bulb-savings-calculator/`)

- **Intent:** money saved by switching to LED.
- **Keywords:** led savings calculator, led vs tube light savings, energy saver vs led, how much does led save, led payback calculator.
- Title (46 chars): LED Bulb Savings Calculator: Old Lights vs LED
- Meta description (147 chars): See the units and money you save by switching tube lights and old bulbs to LED, and how many months the new lights take to pay back. Free, private.
- **H1:** LED Bulb Savings Calculator
- **Intro:** List your old lights and the LEDs you plan to buy to see monthly savings and payback. Lower watts also mean longer UPS backup, and the page shows how much.
- **How to use:** 1. Add old lights. 2. Add LED watts and price. 3. Enter hours. 4. Enter unit price. 5. Read savings and payback.
- **FAQ:** How much does an LED save over a tube light? Are LED tubes worth it? How long do LEDs last? Will LEDs extend UPS backup? What about energy savers?
- **Related:** Appliance running cost calculator, UPS/inverter battery backup calculator, Electricity bill slab saver.

### Fuel average calculator (`/fuel-average-calculator/`)

- **Intent:** vehicle fuel average and cost per km.
- **Keywords:** fuel average calculator, bike average calculator, km per litre calculator, car mileage calculator, petrol cost per km.
- Title (46 chars): Fuel Average Calculator: Km per Litre and Cost
- Meta description (148 chars): Work out your bike or car fuel average in km per litre, litres per 100 km and cost per km, and keep a fill-up log in your browser. Free and private.
- **H1:** Fuel Average Calculator
- **Intro:** Enter distance and fuel to get your average in km per litre and the cost per kilometre. Keep a log of fill-ups to see if your average is dropping.
- **How to use:** 1. Choose a method. 2. Enter odometer or distance. 3. Enter litres. 4. Enter fuel price. 5. Read average and cost.
- **FAQ:** How do I calculate bike average? What is tank-to-tank? Why is my average low in the city? km/L to L/100 km? How do I log CNG?
- **Related:** Generator fuel cost calculator, Appliance running cost calculator.

### Load-shedding schedule tracker (`/load-shedding-schedule-tracker/`)

- **Intent:** track outage times and plan around them.
- **Keywords:** load shedding schedule, load shedding timetable tracker, outage planner, ups charging plan, power cut schedule.
- Title (49 chars): Load-Shedding Schedule Tracker and Outage Planner
- Meta description (149 chars): Enter your area's outage times to see a 24-hour power ring, a countdown to the next cut and when to charge the UPS or run the iron. Free and private.
- **H1:** Load-Shedding Schedule Tracker
- **Intro:** Type in your area's outage slots to see when the power is on and off today and how long until the next cut. The page plans UPS charging and heavy appliances around it.
- **How to use:** 1. Enter outage slots. 2. Add weekend schedule. 3. Add your UPS. 4. Read the ring and countdown. 5. Export to your calendar.
- **FAQ:** Does this fetch my schedule from the power company? Can I add two locations? Can it remind me? Will it plan my UPS charging? Does it work offline?
- **Related:** UPS/inverter battery backup calculator, Generator fuel cost calculator, Battery bank size calculator.

### Solar panel count calculator (`/solar-panel-count-calculator/`)

- **Intent:** number of panels for daily units.
- **Keywords:** how many solar panels do i need, solar panel calculator, panels for 20 units per day, 550w panel calculator, solar panel roof area.
- Title (51 chars): Solar Panel Count Calculator: Panels for Your Units
- Meta description (145 chars): Find how many solar panels you need for your daily units in your city, with roof area, losses and month-by-month generation. Free and in browser.
- **H1:** Solar Panel Count Calculator
- **Intro:** Enter your daily units and city to get the number of panels and the roof area they need. Monthly generation shows whether winter will fall short.
- **How to use:** 1. Enter daily units. 2. Choose city. 3. Pick panel wattage. 4. Check losses. 5. Read panel count and area.
- **FAQ:** How many panels for 20 units a day? How much roof per panel? Why is winter lower? What losses should I expect? Which way should panels face?
- **Related:** Solar system size and payback calculator, Battery bank size calculator, Wire gauge calculator.

### Battery bank size calculator (`/battery-bank-size-calculator/`)

- **Intent:** battery bank size and lithium vs tubular comparison.
- **Keywords:** battery bank size calculator, lithium vs tubular battery, how many batteries for solar, battery ah calculator, 48v battery bank calculator.
- Title (48 chars): Battery Bank Size Calculator: Lithium vs Tubular
- Meta description (144 chars): Size a battery bank for your backup hours and compare lithium and tubular batteries by count, weight, cycle life and cost per usable unit. Free.
- **H1:** Battery Bank Size Calculator
- **Intro:** Enter your load, backup hours and system voltage to get the battery bank you need. Lithium and tubular are compared side by side over their whole life.
- **How to use:** 1. Enter load. 2. Set backup hours. 3. Choose system voltage. 4. Check battery specs. 5. Compare results.
- **FAQ:** Lithium or tubular for load-shedding? How many batteries for 48 V? What is depth of discharge? How long do batteries last? Can I mix batteries?
- **Related:** UPS/inverter battery backup calculator, Solar system size and payback calculator, Solar panel count calculator.

### Electricity bill slab saver (`/electricity-bill-slab-saver/`)

- **Intent:** stay under the next tariff slab this month.
- **Keywords:** electricity bill calculator, units left before next slab, bijli bill slab calculator, protected consumer units, lesco bill calculator.
- Title (50 chars): Electricity Bill Slab Saver: Units Left This Month
- Meta description (149 chars): Enter your meter readings to see units used, units left before the next slab, a daily limit until reading day and your likely bill. Free and private.
- **H1:** Electricity Bill Slab Saver
- **Intro:** Enter your last and current meter readings to see how many units you can still use before the next slab. Get a daily limit until reading day and an estimate of the bill.
- **How to use:** 1. Choose your company and category. 2. Enter previous reading and date. 3. Enter today's reading. 4. Enter reading day. 5. Read units left and daily limit.
- **FAQ:** How many units before the next slab? What is a protected consumer? Why does one unit over cost so much? How are taxes added? When are tariffs updated?
- **Related:** Appliance running cost calculator, Home electrical load calculator, LED bulb savings calculator.

### Site pages

| Page | Title (chars) | Description (chars) |
|---|---|---|
| Home | Energy and Solar: Bill, UPS, AC and Solar Calculators (53) | Free calculators for bills, slabs, UPS backup, AC size, solar panels and batteries. Your own bill and appliances, dated tariffs, no sign-up or upload. (150) |
| About | About Energy and Solar and Our Data Sources (43) | Who builds Energy and Solar, why every calculator runs in your browser, and where the tariff, sun-hours and equipment figures come from and how often. (150) |
| Contact | Contact Energy and Solar (24) | Email Shoaib Arif about Energy and Solar: report an outdated tariff, suggest a calculator or ask about a result. Links to GitHub, LinkedIn and portfolio. (153) |
| Privacy | Privacy Policy - Energy and Solar (33) | How Energy and Solar handles data: readings and appliance lists stay in your browser, settings sit in localStorage, and analytics wait for your consent. (152) |
| Cookies | Cookie Policy - Energy and Solar (32) | Every cookie and localStorage key used by Energy and Solar, what each one stores, how long it lasts and how you can clear it from your browser any time. (152) |
| Sponsors | Sponsor Energy and Solar (24) | Show your brand beside free energy, bill and solar calculators for homes and shops. Plain text slots, no tracking pixels, no pop-ups and no ad networks. (152) |

### Blog post outlines

**1. `how-many-units-before-next-slab`**

- **Angle:** a real month of meter readings for a Lahore home near a slab line, showing how one week of AC use changed the bill and how the slab saver set a daily limit.
- **Sections:** reading your meter and bill; how slabs and protected status work under the current notification; the daily limit method; which appliances to cut first; common mistakes (wrong reading date, ignoring fixed charges); FAQ.
- **Links to:** Electricity bill slab saver, Appliance running cost calculator, Home electrical load calculator; sister site homecalc for fan sizes.
- **Verify first:** the slab table, protected consumer rules, fixed charges and taxes from the latest NEPRA and distribution company notification, with the effective date in the post; real meter photos.

**2. `lithium-or-tubular-battery-for-load-shedding`**

- **Angle:** a side-by-side cost over 5 years for a family running fans and lights through 4 hours of daily outages.
- **Sections:** the load and outage pattern; tubular sizing and real backup; lithium sizing; cycle life and cost per usable unit; weight, space and charging; common mistakes; FAQ.
- **Links to:** Battery bank size calculator, UPS/inverter battery backup calculator, Load-shedding schedule tracker; sister site farmcalc's Tube well solar size calculator for rural readers.
- **Verify first:** battery prices from at least two dealers with dates, cycle life and DoD from manufacturer datasheets, measured backup times if possible.

## 9. Quality bar: not vibe coded

**Writing:**

- No em dashes or en dashes anywhere, including tile labels and chart tooltips.
- None of the banned phrases from `docs/PROJECT_RULES.md`: "unlock", "seamless", "elevate", "delve", "robust", "in today's fast-paced world" and the rest. Also no fear-selling ("skyrocketing bills!").
- No fake testimonials, user counts, "installers trust us" claims or invented statistics.
- Plain, steady voice with real situations: a 5 marla home in Johar Town near the 200-unit line, a shop in Saddar running a 10 kVA generator, a clinic in Multan pricing 15 kW. Explain terms once (slab, protected, net metering, DoD).
- Every result lists its assumptions and data dates.

**Design:**

- No generic gradient hero, no stock photos of panels on roofs, no emoji icons, no lorem ipsum.
- No default component-library look: chamfered cell tiles, midnight header and Orbitron numbers on every tool.
- 8 px spacing scale (8, 16, 24, 32, 48), 4 px inside tiles.
- Real empty states with an example appliance list.

**Code:**

- Typed; pure functions in `lib/` (`load.ts`, `tariff.ts`, `solar.ts`, `battery.ts`, `ac.ts`, `pump.ts`, `wire.ts`, `fuel.ts`, `outage.ts`, `tank.ts`) with tests from real worked examples: 1.5 ton AC at 1,500 W for 8 hours over 30 days = 360 units; a 12 V 200 Ah battery at 50% DoD and 90% efficiency on 300 W = 3.6 hours; an outage slot crossing midnight.
- Tariff engine tests built from a real published bill example once verified, with the notification reference in the test name.
- Edge cases tested: zero, negative, overloads, readings going backwards, slots crossing midnight, roof too small.
- No dead code, no commented-out blocks; bundle check passes.

**Accuracy:**

- Each formula has a test and a source comment.
- Tariffs, net metering rules, sun hours, fuel price placeholders and equipment defaults live in dated files under `lib/data/` with `lastChecked` shown on the page. Until verified, tools ask the user for their own unit price.
- Disclaimer on every result: "Estimates for planning. Your bill, your installer's design and the current notification decide."

## 10. Definition of done

- [ ] All 16 tools finished and `ready: true`, with `h1`, `intro`, `keywords`, `related` and `lastModified`.
- [ ] Data files in `lib/data/` verified from official sources, dated, and shown on the page.
- [ ] All 11 locales published with native review; RTL checked for `ar` and `ur`; missing-key check at 0.
- [ ] hreflang with `x-default`, locale sitemaps.
- [ ] Titles, descriptions, H1s, intros, steps and FAQs from section 8; JSON-LD validated.
- [ ] `robots.txt`, `sitemap.xml`, per-tool OG images, custom 404 with search.
- [ ] Cache and security headers in `netlify.toml`.
- [ ] Grid Night identity applied: fonts, tokens, dashboard layout, cell tiles, `site.theme.accent` = `#FDE047`.
- [ ] Logo files in `public/brand/` and icons in `app/`.
- [ ] Accessibility checks pass (axe clean, chart tables, keyboard-only pass, screen reader pass).
- [ ] `npm test`, typecheck, build and bundle check pass.
- [ ] Lighthouse CI 95 or more in all categories on home and three tool pages.
- [ ] Legal pages, cookie policy listing every `solarcalc:` key, sponsor list on every tool.
- [ ] Two blog posts published with verified figures.
- [ ] Deployed to https://toolvanta-solarcalc.netlify.app and checked on a phone.
