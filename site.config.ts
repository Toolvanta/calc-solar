import type { SiteConfig } from "#shared/seo";

// Project #20 · Home, Building & Farm · local: http://localhost:4189
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Energy and Solar",
  tagline: "Free Energy and Solar tools that run in your browser",
  description: "Energy and Solar for homes and shops dealing with bills and outages: AC tonnage calculator, Solar system size and payback calculator, UPS/inverter battery backup calculator, Home electrical load calculator, Water tank size calculator, Appliance running cost calculator, Net metering savings calculator, Generator fuel cost calculator, Water pump size calculator, Wire gauge calculator, LED bulb savings calculator, Fuel average calculator, Load-shedding schedule tracker, Solar panel count calculator, Battery bank size calculator, Electricity bill slab saver. Free tools that run in your browser — your files never leave your device.",
  url: "https://toolvanta-solarcalc.netlify.app",
  theme: { accent: "#7bb2ea" },
  tools: [
    { slug: "", name: "AC tonnage calculator", description: "AC tonnage calculator — By room size and sun exposure. Free, private and works in your browser; nothing is uploaded." },
    { slug: "solar-system-size-and-payback-calculator", name: "Solar system size and payback calculator", description: "Solar system size and payback calculator — Panels, inverter, payback years. Free, private and works in your browser; nothing is uploaded." },
    { slug: "ups-inverter-battery-backup-calculator", name: "UPS/inverter battery backup calculator", description: "UPS/inverter battery backup calculator — Backup hours by load. Free, private and works in your browser; nothing is uploaded." },
    { slug: "home-electrical-load-calculator", name: "Home electrical load calculator", description: "Home electrical load calculator — Appliances to watts to units. Free, private and works in your browser; nothing is uploaded." },
    { slug: "water-tank-size-calculator", name: "Water tank size calculator", description: "Water tank size calculator — By family size. Free, private and works in your browser; nothing is uploaded." },
    { slug: "appliance-running-cost-calculator", name: "Appliance running cost calculator", description: "Appliance running cost calculator — What a fan or AC costs per month. Free, private and works in your browser; nothing is uploaded." },
    { slug: "net-metering-savings-calculator", name: "Net metering savings calculator", description: "Net metering savings calculator — Solar export savings. Free, private and works in your browser; nothing is uploaded." },
    { slug: "generator-fuel-cost-calculator", name: "Generator fuel cost calculator", description: "Generator fuel cost calculator — Hourly fuel cost. Free, private and works in your browser; nothing is uploaded." },
    { slug: "water-pump-size-calculator", name: "Water pump size calculator", description: "Water pump size calculator — By height and flow. Free, private and works in your browser; nothing is uploaded." },
    { slug: "wire-gauge-calculator", name: "Wire gauge calculator", description: "Wire gauge calculator — For home wiring. Free, private and works in your browser; nothing is uploaded." },
    { slug: "led-bulb-savings-calculator", name: "LED bulb savings calculator", description: "LED bulb savings calculator — Old vs LED bills. Free, private and works in your browser; nothing is uploaded." },
    { slug: "fuel-average-calculator", name: "Fuel average calculator", description: "Fuel average calculator — Km per litre for bikes and cars. Free, private and works in your browser; nothing is uploaded." },
    { slug: "load-shedding-schedule-tracker", name: "Load-shedding schedule tracker", description: "Load-shedding schedule tracker — Plan around outages. Free, private and works in your browser; nothing is uploaded." },
    { slug: "solar-panel-count-calculator", name: "Solar panel count calculator", description: "Solar panel count calculator — Panels needed for daily units. Free, private and works in your browser; nothing is uploaded." },
    { slug: "battery-bank-size-calculator", name: "Battery bank size calculator", description: "Battery bank size calculator — Lithium vs tubular for backup hours. Free, private and works in your browser; nothing is uploaded." },
    { slug: "electricity-bill-slab-saver", name: "Electricity bill slab saver", description: "Electricity bill slab saver — Units left before the next slab. Free, private and works in your browser; nothing is uploaded." },
  ],
};
