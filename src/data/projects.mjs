export const themes = [
  { id: "air", name: "Air & Climate", blurb: "How cities measure, model and manage the air their residents breathe and the emissions that shape a changing climate." },
  { id: "water", name: "Water & Watersheds", blurb: "How urban water systems recover value from wastewater and protect the rivers and watersheds that receive it." },
  { id: "materials", name: "Materials & Circularity", blurb: "How materials flow through cities and industries, and how life-cycle evidence can steer those flows toward circular use." },
  { id: "land", name: "Land & Ecosystems", blurb: "How satellite observation and field surveys reveal land-use change and its effects on ecosystems at the city's edge." }
];

export const researchIntro = {
  heading: "Better environmental decisions need better evidence",
  lede: "Our research measures how cities and industries use air, water, land and materials, then turns those measurements into models and tools that planners, utilities and communities can act on."
};

export const projects = [
  {
    id: "city-air",
    title: "Breathable streets: a low-cost sensor network for city air quality",
    theme: "air",
    status: "Ongoing",
    period: "2023 - present",
    cover: "air",
    coverAlt: "Illustration of a city skyline seen from street level, with small air-quality sensors mounted on rooftops.",
    summary: "The lab is deploying a city-wide network of low-cost particulate and nitrogen dioxide sensors to map pollution street by street. The data feeds open dashboards used by schools, councils and public-health teams.",
    overview: "Official monitoring stations are accurate but sparse, so most streets have never had a reliable air-quality measurement. That leaves residents, schools and city planners making decisions with little local evidence. Working with two partner municipalities, we are calibrating a network of several hundred low-cost sensors and blending their readings with dispersion models. The result is a daily, street-level pollution map, plus guidance that helps non-specialists interpret it and target traffic and heating interventions where they matter most.",
    approach: [
      "We co-locate low-cost sensors at reference stations and derive correction models that account for humidity, temperature and season.",
      "Sensor readings are fused with traffic counts, meteorology and a street-network dispersion model to estimate concentrations where no sensor hangs.",
      "Annual mobile campaigns measure black carbon and ultrafine particles along fixed routes to check the network against instruments it cannot replace."
    ],
    findings: [
      "Night-time nitrogen dioxide beside the ring road runs about 42 percent above the citywide average, concentrated on four named corridors.",
      "School playgrounds within 150 metres of major roads showed average fine-particle levels of 14.5 micrograms per cubic metre, versus 9.2 at greener sites.",
      "Calibration with a random-forest correction cut low-cost sensor error from 31 to 11 percent against reference instruments."
    ],
    team: ["nadia-rahal", "kenji-watanabe", "sofia-marino", "peter-lindgren", "kwame-mensah"],
    collaborators: "The project runs with two partner municipalities, the regional public-health authority and a national environmental research institute.",
    funding: "Supported by the Sample Science Foundation through the Clean Cities grant programme, award number SSF-CC-2023-114."
  },
  {
    id: "city-carbon",
    title: "Carbon budgets that cities can actually keep",
    theme: "air",
    status: "Ongoing",
    period: "2021 - present",
    cover: "carbon",
    coverAlt: "Illustration of a city with rooftop solar panels beside a forest, with the two weighed against each other on a balance scale.",
    summary: "Cities adopt climate targets faster than they can account for emissions, so plans often overpromise. We build transparent carbon budgets that tie every tonne of reduction to a funded, measurable action.",
    overview: "Many cities have declared net-zero targets for 2040 or earlier, yet few can show a year-by-year account of the emissions they control and the measures meant to cut them. The project builds carbon budgets that start from measured data: fuel sales, grid records, building energy certificates and atmospheric observations. Each budget sets sector-by-sector trajectories that a city can audit, and flags where announced measures fall short. Three partner cities now use the method to negotiate funding with their regional governments.",
    approach: [
      "We assemble sectoral emission inventories from fuel sales, electricity grid data and building registries, publishing every assumption in an open workbook.",
      "Atmospheric measurements at three urban towers provide an independent check on the inventories through inverse modelling.",
      "Budget scenarios are stress-tested with city finance teams so that every planned reduction has a named funding source and owner."
    ],
    findings: [
      "Announced measures in the three partner cities cover only about 58 percent of the reduction their 2040 targets require.",
      "Building heating accounts for roughly 31 percent of territorial emissions but just 12 percent of funded measures, the largest gap we found.",
      "The inverse-model check found the transport inventory overestimated diesel emissions by about 9,000 tonnes of carbon dioxide per year."
    ],
    team: ["nadia-rahal", "kenji-watanabe", "camila-rojas", "arjun-mehta"],
    collaborators: "We work with three partner city governments, a regional development bank and two partner universities on budget methods and validation.",
    funding: "Funded by the Sample Climate Research Agency under the Urban Decarbonisation programme, grant UD-2021-048."
  },
  {
    id: "water-reuse",
    title: "Closing the loop: recovering water and nutrients from wastewater",
    theme: "water",
    status: "Ongoing",
    period: "2022 - present",
    cover: "water",
    coverAlt: "Illustration of a wastewater treatment plant beside a clean river, with treated water flowing back toward the city.",
    summary: "Wastewater is usually treated once and discharged, losing both the water and the nutrients it carries. This project tests treatment trains that return both safely to farms and city systems.",
    overview: "Growing cities face tightening water supplies while their treatment plants discharge nutrient-rich effluent that harms receiving rivers. The paradox is that the nitrogen, phosphorus and water being thrown away are exactly what agriculture and industry pay for elsewhere. With the regional water utility, we are running pilot treatment trains that pair membrane filtration with nutrient-recovery steps. The project measures treatment performance, recovered-product quality, energy demand and cost, and works with regulators on the permits needed to put recovered products to real use.",
    approach: [
      "Pilot treatment trains at the utility's plant combine ultrafiltration, reverse osmosis and struvite precipitation, monitored continuously over two years.",
      "Recovered water and struvite are characterised against agricultural and irrigation standards, including pathogens, micropollutants and heavy metals.",
      "Life-cycle costing and energy profiling compare each configuration with conventional treatment on a per-cubic-metre basis."
    ],
    findings: [
      "The pilot train recovers about 85 percent of influent phosphorus as struvite, roughly 190 tonnes per year at full scale.",
      "Reclaimed water met irrigation standards in all but two sampling months, when rainfall diluted the plant's incoming load.",
      "Energy demand fell 23 percent after we staggered membrane aeration to match the plant's diurnal flow pattern."
    ],
    team: ["nadia-rahal", "adaeze-okonkwo", "peter-lindgren", "hana-sato"],
    collaborators: "The pilot runs at the regional water utility's main plant with support from a national environmental research institute and one partner university.",
    funding: "Supported by the Sample Water Innovation Fund through the Resource Recovery grant, award WIF-2022-076."
  },
  {
    id: "material-flows",
    title: "Mapping urban material flows for a circular city",
    theme: "materials",
    status: "Ongoing",
    period: "2024 - present",
    cover: "materials",
    coverAlt: "Illustration of a recycling hall filled with sorted materials, arranged around a large circular arrow showing reuse.",
    summary: "Cities rarely know where their concrete, metals and plastics end up, which blocks serious circular-economy policy. We build material-flow accounts that show stocks, flows and realistic reuse options.",
    overview: "Circular-economy strategies are often written without a basic account of what materials a city consumes, stores in its buildings and infrastructure, and discards each year. This project constructs that account for one partner city, combining import records, construction permits, waste-collection data and industry statistics into a consistent material-flow model. The model highlights where a tonne of steel, concrete or plastic has a realistic second life, and where collection systems lose materials that policy assumes are recovered. The city planning department uses the outputs to set its first material-reuse targets.",
    approach: [
      "We reconcile customs, freight and retail data into consumption-based flow accounts, cross-checked against waste-composition studies.",
      "Building-stock analysis from permit archives estimates materials locked in the city and predicts demolition flows for the next two decades.",
      "Scenario workshops with the city's waste agency test which circular-economy measures actually close the loops the model identifies."
    ],
    findings: [
      "Construction and demolition waste makes up about 62 percent of the city's solid waste by mass, yet only 28 percent is currently recycled to a graded standard.",
      "The building stock holds an estimated 4.1 million tonnes of concrete and 340,000 tonnes of steel available for recovery before 2045.",
      "About 15,000 tonnes of plastic packaging leave the formal waste system each year, most of it in commercial streams that no policy currently covers."
    ],
    team: ["nadia-rahal", "kenji-watanabe", "mei-lin-chen", "ximena-quispe"],
    collaborators: "The project partners with one city's planning department, its waste management agency and a national environmental research institute.",
    funding: "Funded by the Sample Circular Economy Initiative, grant CEI-2024-019."
  },
  {
    id: "lca-tools",
    title: "Life-cycle assessment of emerging energy technologies",
    theme: "materials",
    status: "Ongoing",
    period: "2020 - present",
    cover: "tools",
    coverAlt: "Illustration of a factory, a wind turbine and a bus linked by a looping life-cycle arrow, showing production, use and end of life.",
    summary: "New energy technologies are promoted on operating emissions alone, before their full life-cycle costs are known. We build open assessment tools that count impacts from raw material to end of life.",
    overview: "Batteries, hydrogen systems and novel solar materials are deployed faster than their life-cycle evidence matures, so procurement decisions rest on optimistic single-number claims. Since 2020 the lab has maintained open life-cycle assessment models for emerging energy technologies, updated as real production data replace lab-scale assumptions. The tools let utilities, transit agencies and manufacturers compare options on carbon, materials demand and end-of-life burden under consistent, documented assumptions. We publish the models so that public buyers can audit every number behind a comparison.",
    approach: [
      "We build parametric life-cycle models whose background data can be swapped, so results are transparent to inventory choice.",
      "Sensitivity and uncertainty analysis identifies which assumptions drive each comparison, and which claims are robust across plausible ranges.",
      "Prospective scenarios use projected grid decarbonisation and recycling rates to test how each technology's profile changes through 2040."
    ],
    findings: [
      "Grid carbon intensity dominates battery results: the same storage system varies by about 45 percent between the cleanest and dirtiest regional grids we modelled.",
      "Green-hydrogen buses repay their vehicle-cycle emissions only after roughly 220,000 kilometres when the hydrogen is made from grid electricity.",
      "Recycling at end of life cuts the metal-depletion score of sodium-ion storage by about 34 percent, but collection rates above 70 percent remain the binding assumption."
    ],
    team: ["nadia-rahal", "sofia-marino", "arjun-mehta", "amara-diallo"],
    collaborators: "The toolset is developed with two partner universities and reviewed by a public transit agency and a national environmental research institute.",
    funding: "Supported by the Sample Energy Research Council under the Technology Assessment programme, grant ERC-TA-2020-092."
  },
  {
    id: "land-change",
    title: "Watching the frontier: satellite monitoring of land-use change",
    theme: "land",
    status: "Completed",
    period: "2019 - 2023",
    cover: "land",
    coverAlt: "Illustration of a satellite scanning patchwork farmland, with field boundaries and change areas highlighted beneath its beam.",
    summary: "Farmland at the city's edge converts faster than field surveys can record it. This completed project built a satellite-based system that maps land-use change annually and alerts planners early.",
    overview: "Where cities meet farmland, plots convert to housing, greenhouses and logistics sites faster than planning records capture, weakening both environmental assessment and agricultural policy. Between 2019 and 2023 this project built an annual land-use change mapping system combining open satellite imagery with machine-learning classification and targeted field visits. It delivered yearly change maps at field scale, a public archive going back a decade, and an alert service piloted with the regional planning authority. The methods were handed to that authority's GIS team with full documentation and training.",
    approach: [
      "Annual satellite composites are classified into field-level land-use categories and differenced against the previous year to isolate change.",
      "Classification is trained on several thousand field-verified plots collected with the regional agricultural service.",
      "Change alerts were validated against planning permits to measure what the satellite record sees that the paperwork misses."
    ],
    findings: [
      "The system mapped 4,300 hectares of land-use change over the study period, about 18 percent of it unrecorded in planning files.",
      "Overall classification accuracy reached 91 percent, with the largest confusion between orchard and vineyard classes.",
      "Alerts reached planners a median of 7 months before the corresponding permit appeared in the public register."
    ],
    team: ["nadia-rahal", "adaeze-okonkwo", "peter-lindgren", "camila-rojas"],
    collaborators: "The project was run with the regional planning authority, the regional agricultural service and one partner university's remote-sensing group.",
    funding: "Funded by the Sample Geospatial Applications Programme, grant GAP-2019-031."
  }
];
