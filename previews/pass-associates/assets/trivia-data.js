(function (root) {
  var QUESTIONS = [
    {
      id: "env-01",
      topic: "environmental",
      kicker: "Radon awareness",
      q: "What indoor radon level does EPA recommend using as the action level for fixing a home?",
      choices: ["0.4 pCi/L", "1.3 pCi/L", "4 pCi/L", "20 pCi/L"],
      answer: 2,
      explain: "EPA recommends fixing a home when the radon level is 4 pCi/L or higher. Because there is no known safe level of radon, EPA also advises considering a fix between 2 and 4 pCi/L."
    },
    {
      id: "env-02",
      topic: "environmental",
      kicker: "Radon awareness",
      q: "Why is radon easy to miss in a building without a test?",
      choices: [
        "It only appears as a yellow stain on concrete",
        "It is a colorless, odorless radioactive gas",
        "It can be seen as a fine white dust on windowsills",
        "It has a strong sulfur smell that fades quickly"
      ],
      answer: 1,
      explain: "Radon cannot be seen or smelled. Testing is the only way to know the radon level in a home, school, or workplace."
    },
    {
      id: "env-03",
      topic: "environmental",
      kicker: "Radon awareness",
      q: "Where does most indoor radon come from?",
      choices: [
        "Paint that was manufactured after 1978",
        "Uranium that naturally decays in soil and rock under and around a building",
        "Chlorine used in municipal drinking water",
        "Fiberglass insulation in attic spaces"
      ],
      answer: 1,
      explain: "Radon forms as uranium in soil, rock, and water breaks down. It can enter buildings through cracks, construction joints, and other openings in contact with the ground."
    },
    {
      id: "env-04",
      topic: "environmental",
      kicker: "Asbestos awareness",
      q: "What is asbestos?",
      choices: [
        "A synthetic plastic used only in modern flooring",
        "A group of naturally occurring fibrous minerals once widely used in building materials",
        "A type of mold that grows on wet drywall",
        "A radioactive gas that rises from soil"
      ],
      answer: 1,
      explain: "Asbestos is a group of naturally occurring mineral fibers. It was used in many building products because it is strong and heat resistant, and it becomes a concern when fibers are released into the air."
    },
    {
      id: "env-05",
      topic: "environmental",
      kicker: "Asbestos awareness",
      q: "What does “friable” mean when describing asbestos-containing material?",
      choices: [
        "The material is brand new and still sealed",
        "The material can be crumbled, pulverized, or reduced to powder by hand pressure when dry",
        "The material contains lead as well as asbestos",
        "The material has already been painted twice"
      ],
      answer: 1,
      explain: "Friable material can be reduced to powder by hand pressure when dry, which makes fiber release more likely. Intact non-friable materials can still become hazardous if they are sanded, cut, or crumbled."
    },
    {
      id: "env-06",
      topic: "environmental",
      kicker: "Asbestos awareness",
      q: "Can someone reliably tell whether a building material contains asbestos just by looking at it?",
      choices: [
        "Yes, if the material is gray and fibrous",
        "No. Laboratory analysis of a properly collected sample is needed to confirm asbestos",
        "Yes, if the building was built before 1990",
        "Only a magnet test is required"
      ],
      answer: 1,
      explain: "Asbestos cannot be identified by sight, smell, or touch. Suspect materials should be sampled and analyzed by a qualified laboratory before they are disturbed."
    },
    {
      id: "env-07",
      topic: "environmental",
      kicker: "Hidden materials",
      q: "Which group of materials is often overlooked because the asbestos is not obvious on the surface?",
      choices: [
        "New copper water lines and untreated glass",
        "Floor tile mastic, joint compound, and pipe insulation",
        "Modern PVC drain piping installed after 2010",
        "Stainless steel handrails and aluminum window frames"
      ],
      answer: 1,
      explain: "Asbestos was widely used in less obvious building materials. Floor tile mastic, drywall joint compound, and thermal pipe insulation can be disturbed during renovation even when a room looks updated."
    },
    {
      id: "env-08",
      topic: "environmental",
      kicker: "NESHAP inspections",
      q: "Before renovation or demolition of a facility, what does EPA’s asbestos NESHAP generally require?",
      choices: [
        "A visual walkthrough by the general contractor only",
        "A thorough inspection of the affected area for asbestos-containing materials",
        "A radon test in the lowest occupied level",
        "A lead-based paint inspection of every painted surface in the state"
      ],
      answer: 1,
      explain: "EPA’s asbestos NESHAP requires the owner or operator to thoroughly inspect the affected facility, or part of the facility, where demolition or renovation will occur, so asbestos-containing materials can be identified before they are disturbed."
    },
    {
      id: "env-09",
      topic: "environmental",
      kicker: "AHERA",
      q: "The federal AHERA rules for asbestos management apply primarily to which buildings?",
      choices: [
        "Only single-family homes built after 2000",
        "Schools",
        "Only open-air parking lots",
        "Only buildings taller than 20 stories"
      ],
      answer: 1,
      explain: "AHERA, the Asbestos Hazard Emergency Response Act, set inspection and management requirements for asbestos in schools. Other asbestos rules, including NESHAP and OSHA standards, apply more broadly to demolition, renovation, and worker protection."
    },
    {
      id: "env-10",
      topic: "environmental",
      kicker: "Lead awareness",
      q: "Under the federal HUD and EPA definition, lead-based paint is generally paint or another surface coating with lead at or above:",
      choices: [
        "0.1 mg/cm² or 0.06% by weight",
        "1.0 mg/cm² or 0.5% by weight",
        "5.0 mg/cm² or 5% by weight",
        "Any detectable amount of lead, even a trace"
      ],
      answer: 1,
      explain: "The federal definition of lead-based paint is paint or another surface coating that contains lead equal to or greater than 1.0 mg/cm² or 0.5 percent by weight."
    },
    {
      id: "env-11",
      topic: "environmental",
      kicker: "Lead awareness",
      q: "Federal lead-based paint disclosure rules generally apply to most housing built before which year?",
      choices: ["1950", "1965", "1978", "1995"],
      answer: 2,
      explain: "The federal government banned consumer uses of lead-based paint in 1978. HUD and EPA disclosure rules generally apply to most pre-1978 housing."
    },
    {
      id: "env-12",
      topic: "environmental",
      kicker: "Lead awareness",
      q: "Why is deteriorated lead-based paint a particular concern for young children?",
      choices: [
        "Lead paint makes floors slippery",
        "Children can ingest lead dust or chips, and lead can harm developing brains and nervous systems",
        "Lead paint blocks sunlight needed for vitamin D",
        "Lead paint is only a cosmetic issue"
      ],
      answer: 1,
      explain: "Lead is especially harmful to children. Dust from deteriorated paint, renovation, or friction surfaces is a common exposure pathway, which is why intact paint and lead-safe work practices matter."
    },
    {
      id: "env-13",
      topic: "environmental",
      kicker: "Mold awareness",
      q: "What condition does mold need most in order to grow indoors?",
      choices: [
        "Direct desert sunlight on every wall",
        "Moisture, such as leaks, condensation, or high humidity",
        "A completely dry, air-conditioned room",
        "Asbestos fibers in the air"
      ],
      answer: 1,
      explain: "Mold needs moisture to grow. Finding and fixing the water source is the key step; cleaning visible growth without correcting moisture usually lets the problem return."
    },
    {
      id: "env-14",
      topic: "environmental",
      kicker: "Indoor air quality",
      q: "Which of the following is a common indoor air quality concern in buildings?",
      choices: [
        "Only outdoor pollen counts",
        "Moisture, ventilation, combustion gases, and chemical vapors from products or materials",
        "The color of exterior brick",
        "The brand of roof shingles, regardless of leaks"
      ],
      answer: 1,
      explain: "Indoor air quality is shaped by ventilation, moisture, combustion sources, and pollutants such as particles and volatile chemicals. A musty odor or ongoing dampness is a reason to look more closely."
    },
    {
      id: "env-15",
      topic: "environmental",
      kicker: "Air quality",
      q: "How many “criteria” air pollutants does EPA regulate with National Ambient Air Quality Standards?",
      choices: ["Two", "Four", "Six", "Twelve"],
      answer: 2,
      explain: "The Clean Air Act requires EPA to set National Ambient Air Quality Standards for six criteria pollutants: carbon monoxide, lead, nitrogen dioxide, ground-level ozone, particulate matter, and sulfur dioxide."
    },
    {
      id: "env-16",
      topic: "environmental",
      kicker: "Air quality",
      q: "Which statement about ozone is accurate?",
      choices: [
        "All ozone is harmful, including the ozone layer high in the atmosphere",
        "Ground-level ozone is a harmful air pollutant, while stratospheric ozone helps shield Earth from ultraviolet radiation",
        "Ozone is a type of asbestos fiber",
        "Ozone is produced only by mold growth"
      ],
      answer: 1,
      explain: "Ozone high in the stratosphere protects life from UV radiation. Ground-level ozone, a main ingredient of smog, can irritate the lungs and is one of EPA’s criteria air pollutants."
    },
    {
      id: "env-17",
      topic: "environmental",
      kicker: "Air quality",
      q: "What does PM2.5 refer to?",
      choices: [
        "Paint that contains 2.5 percent lead",
        "Fine particulate matter 2.5 micrometers in diameter or smaller",
        "A radon test lasting 2.5 days",
        "Mold spores that are visible without a microscope"
      ],
      answer: 1,
      explain: "PM2.5 is fine particle pollution. These particles are small enough to be inhaled deeply into the lungs and are regulated as part of EPA’s particulate matter standards."
    },
    {
      id: "env-18",
      topic: "environmental",
      kicker: "Air quality",
      q: "Carbon monoxide is especially dangerous indoors because it is:",
      choices: [
        "Bright green and easy to see",
        "A colorless, odorless gas produced by incomplete combustion",
        "A mineral fiber found in floor tile",
        "Harmless unless it mixes with chlorine"
      ],
      answer: 1,
      explain: "Carbon monoxide comes from incomplete burning of fuels in appliances, engines, and fires. It cannot be seen or smelled, which is why working CO alarms matter."
    },
    {
      id: "env-19",
      topic: "environmental",
      kicker: "Environmental law",
      q: "Which federal law is the primary U.S. statute for outdoor air quality?",
      choices: ["The Clean Water Act", "The Clean Air Act", "The Safe Drinking Water Act", "The Oil Pollution Act"],
      answer: 1,
      explain: "The Clean Air Act is the main federal law governing outdoor air pollution, including the criteria pollutant standards EPA sets to protect public health."
    },
    {
      id: "env-20",
      topic: "environmental",
      kicker: "Environmental law",
      q: "Which federal law is the primary U.S. statute regulating pollutant discharges into the nation’s waters?",
      choices: ["The Clean Air Act", "The Clean Water Act", "AHERA", "The Noise Control Act"],
      answer: 1,
      explain: "The Clean Water Act regulates discharges of pollutants into waters of the United States and is the core federal water-pollution control statute."
    },
    {
      id: "env-21",
      topic: "environmental",
      kicker: "Water conservation",
      q: "What is a watershed?",
      choices: [
        "A building used only to store drinking water",
        "An area of land that drains rainfall and snowmelt to a common stream, lake, or other water body",
        "A laboratory method for counting asbestos fibers",
        "A type of air filter"
      ],
      answer: 1,
      explain: "A watershed is the land area that drains to a shared water body. Activities on that land, including construction and landscaping, can affect downstream water quality."
    },
    {
      id: "env-22",
      topic: "environmental",
      kicker: "Water conservation",
      q: "How do wetlands often help a watershed?",
      choices: [
        "They increase the speed of floodwaters with no other effect",
        "They can store floodwater, filter pollutants, and provide habitat",
        "They produce asbestos fibers",
        "They prevent all rainfall from reaching streams"
      ],
      answer: 1,
      explain: "Wetlands can slow and store floodwater, trap sediment and pollutants, and support plants, fish, and wildlife. Filling or draining them can reduce those benefits."
    },
    {
      id: "env-23",
      topic: "environmental",
      kicker: "Water quality",
      q: "Stormwater runoff is a concern because it can:",
      choices: [
        "Only occur in deserts",
        "Carry sediment, oil, litter, and other pollutants into streams and lakes",
        "Neutralize radon in soil",
        "Remove lead from old paint automatically"
      ],
      answer: 1,
      explain: "Rain that runs off roofs, streets, and construction sites can pick up pollutants and deliver them to waterways. Slowing runoff and controlling sediment helps protect water quality."
    },
    {
      id: "env-24",
      topic: "environmental",
      kicker: "Water quality",
      q: "What is nonpoint source pollution?",
      choices: [
        "Pollution that comes from a single pipe or outfall",
        "Pollution that comes from diffuse runoff over land rather than one discharge pipe",
        "Pollution that exists only in the stratosphere",
        "A laboratory blank sample"
      ],
      answer: 1,
      explain: "Point sources discharge from a specific pipe or outfall. Nonpoint source pollution comes from rainfall or snowmelt moving over and through the ground, picking up pollutants along the way."
    },
    {
      id: "env-25",
      topic: "environmental",
      kicker: "Water quality",
      q: "Excess nitrogen and phosphorus in lakes and bays can lead to:",
      choices: [
        "Immediate conversion of the water into drinking-water ice",
        "Algal blooms and low-oxygen conditions that harm aquatic life",
        "The formation of asbestos in sediment",
        "A permanent drop in water temperature to freezing"
      ],
      answer: 1,
      explain: "Nutrient pollution can fuel algal blooms. When the algae die and decay, oxygen in the water can drop, stressing or killing fish and other aquatic organisms."
    },
    {
      id: "env-26",
      topic: "environmental",
      kicker: "Soil conservation",
      q: "Why is topsoil especially important?",
      choices: [
        "It is the layer that contains most plant nutrients and organic matter",
        "It is made entirely of asbestos",
        "It never erodes once a building is nearby",
        "It is found only under pavement"
      ],
      answer: 0,
      explain: "Topsoil is the fertile upper layer that supports plants. Erosion can strip it away, which is why cover, contour practices, and sediment controls matter on farms and construction sites."
    },
    {
      id: "env-27",
      topic: "environmental",
      kicker: "Soil conservation",
      q: "Which practice helps reduce soil erosion on sloping land?",
      choices: [
        "Leaving bare soil exposed through the rainy season",
        "Contour farming, cover crops, or other methods that keep soil covered and slow runoff",
        "Paving every field",
        "Removing all vegetation before storms"
      ],
      answer: 1,
      explain: "Keeping soil covered and slowing water across a slope reduces erosion. Cover crops, contour farming, mulch, and sediment barriers are common conservation tools."
    },
    {
      id: "env-28",
      topic: "environmental",
      kicker: "Ecosystems",
      q: "What does biodiversity describe?",
      choices: [
        "The number of parking spaces on a site",
        "The variety of living organisms in an area, including plants, animals, and microorganisms",
        "Only the tallest trees in a forest",
        "The age of a building"
      ],
      answer: 1,
      explain: "Biodiversity is the variety of life. Diverse ecosystems are often more resilient, and habitat loss is a major pressure on that variety."
    },
    {
      id: "env-29",
      topic: "environmental",
      kicker: "Ecosystems",
      q: "The federal Endangered Species Act is designed primarily to:",
      choices: [
        "Set indoor radon action levels",
        "Protect and recover species listed as threatened or endangered and the ecosystems they depend on",
        "License asbestos consulting",
        "Ban all construction nationwide"
      ],
      answer: 1,
      explain: "The Endangered Species Act provides a framework for listing, protecting, and recovering imperiled species and conserving the habitats they need."
    },
    {
      id: "env-30",
      topic: "environmental",
      kicker: "Ecosystems",
      q: "An invasive species is generally one that:",
      choices: [
        "Has always been native to a place and causes no harm",
        "Is introduced outside its native range and can harm the environment, economy, or health",
        "Exists only in laboratory samples",
        "Is another name for a native wildflower"
      ],
      answer: 1,
      explain: "Invasive species can outcompete native plants and animals, alter habitat, and create costly management problems. Prevention and early detection are often the most effective responses."
    },
    {
      id: "env-31",
      topic: "environmental",
      kicker: "Ecosystems",
      q: "Photosynthesis in plants mainly:",
      choices: [
        "Releases radon into indoor air",
        "Uses sunlight to convert carbon dioxide and water into sugars and oxygen",
        "Creates asbestos fibers in leaves",
        "Removes all nitrogen from soil overnight"
      ],
      answer: 1,
      explain: "Photosynthesis is how green plants make food from sunlight, carbon dioxide, and water, releasing oxygen in the process. It is a foundation of most food webs."
    },
    {
      id: "env-32",
      topic: "environmental",
      kicker: "Water cycle",
      q: "Which sequence is part of the water cycle?",
      choices: [
        "Evaporation, condensation, and precipitation",
        "Demolition, renovation, and clearance",
        "Friable, non-friable, and encapsulated",
        "Survey, abatement, and invoice"
      ],
      answer: 0,
      explain: "Water evaporates, condenses into clouds, and returns as precipitation. The cycle connects oceans, atmosphere, soil, rivers, and groundwater."
    },
    {
      id: "env-33",
      topic: "environmental",
      kicker: "Groundwater",
      q: "What is an aquifer?",
      choices: [
        "A rooftop rain barrel",
        "An underground layer of rock or sediment that can store and transmit groundwater",
        "A type of HEPA filter",
        "A school asbestos management plan"
      ],
      answer: 1,
      explain: "Aquifers hold groundwater in pores and fractures. Many communities rely on them for drinking water, so protecting recharge areas and preventing contamination matters."
    },
    {
      id: "env-34",
      topic: "environmental",
      kicker: "Filtration",
      q: "A HEPA filter is defined by its ability to capture:",
      choices: [
        "50% of particles larger than 10 microns",
        "99.97% of particles 0.3 micron in size",
        "Only visible dust on floors",
        "Radon gas molecules"
      ],
      answer: 1,
      explain: "HEPA filters are rated to capture 99.97 percent of particles 0.3 micron in diameter. They are used in asbestos work and other settings where fine particle control is needed; they do not remove radon gas."
    },
    {
      id: "env-35",
      topic: "environmental",
      kicker: "Hazardous sites",
      q: "CERCLA, commonly called Superfund, is the federal program focused on:",
      choices: [
        "Funding school lunch menus",
        "Cleaning up uncontrolled hazardous waste sites",
        "Issuing driver’s licenses",
        "Setting highway speed limits"
      ],
      answer: 1,
      explain: "Superfund gives EPA authority and funding tools to investigate and clean up sites contaminated with hazardous substances."
    },
    {
      id: "env-36",
      topic: "environmental",
      kicker: "Indoor moisture",
      q: "Relative humidity that stays high indoors can:",
      choices: [
        "Guarantee that mold will never grow",
        "Encourage mold growth and dust mites",
        "Convert lead paint into harmless chalk",
        "Remove carbon monoxide from a garage"
      ],
      answer: 1,
      explain: "Damp indoor conditions support mold and dust mites. Controlling leaks, condensation, and humidity is a basic indoor air quality step."
    },
    {
      id: "env-37",
      topic: "environmental",
      kicker: "Lead in water",
      q: "Lead in drinking water most often comes from:",
      choices: [
        "The chlorine used to disinfect water at the treatment plant",
        "Corrosion of lead service lines, solder, or fixtures as water sits in plumbing",
        "Bluebonnet pollen in outdoor air",
        "Radon decay in the atmosphere"
      ],
      answer: 1,
      explain: "Lead is rarely present in source water at high levels. It usually enters drinking water when plumbing materials that contain lead corrode, especially in older buildings."
    },
    {
      id: "env-38",
      topic: "environmental",
      kicker: "Air quality",
      q: "Trees and other vegetation in cities can help the local environment by:",
      choices: [
        "Increasing pavement temperature",
        "Providing shade, cooling the air, and capturing some airborne particles",
        "Producing indoor radon",
        "Replacing the need for any stormwater control"
      ],
      answer: 1,
      explain: "Urban trees shade buildings and streets, cool the surrounding air, and can intercept some particulate pollution. They are one piece of a healthy urban environment, not a substitute for pollution control."
    },
    {
      id: "env-39",
      topic: "environmental",
      kicker: "Soil and water",
      q: "A riparian buffer is:",
      choices: [
        "A painted stripe in a parking lot",
        "A vegetated strip along a stream or river that helps filter runoff and stabilize banks",
        "A radon mitigation fan",
        "An asbestos warning label"
      ],
      answer: 1,
      explain: "Riparian buffers are planted or preserved strips beside waterways. Roots hold soil, vegetation slows runoff, and the corridor provides wildlife habitat."
    },
    {
      id: "env-40",
      topic: "environmental",
      kicker: "Conservation",
      q: "Native plants are often useful in landscaping because they:",
      choices: [
        "Always need more irrigation than turfgrass",
        "Are adapted to local climate and soils and, once established, often need less water and care",
        "Contain asbestos fibers",
        "Prevent all flooding by themselves"
      ],
      answer: 1,
      explain: "Native plants evolved with local rainfall, soils, and wildlife. In the right setting they can reduce irrigation demand and support pollinators and other native species."
    },
    {
      id: "tx-01",
      topic: "texas",
      kicker: "Texas geography",
      q: "What is the capital of Texas?",
      choices: ["Houston", "Dallas", "Austin", "San Antonio"],
      answer: 2,
      explain: "Austin is the capital of Texas and the seat of state government. Houston is the largest city, while Dallas and Fort Worth anchor the North Texas metroplex."
    },
    {
      id: "tx-02",
      topic: "texas",
      kicker: "Texas geography",
      q: "Which city is the most populous in Texas?",
      choices: ["Austin", "Fort Worth", "Houston", "El Paso"],
      answer: 2,
      explain: "Houston is Texas’s largest city. It is a major Gulf Coast port city and home to NASA’s Johnson Space Center."
    },
    {
      id: "tx-03",
      topic: "texas",
      kicker: "Texas history",
      q: "On what date did Texas become the 28th state of the United States?",
      choices: ["March 2, 1836", "April 21, 1836", "December 29, 1845", "June 19, 1865"],
      answer: 2,
      explain: "Texas joined the Union as the 28th state on December 29, 1845, after nearly a decade as an independent republic."
    },
    {
      id: "tx-04",
      topic: "texas",
      kicker: "Texas history",
      q: "Texas declared independence from Mexico on which date, now celebrated as Texas Independence Day?",
      choices: ["March 2, 1836", "July 4, 1776", "December 29, 1845", "April 21, 1836"],
      answer: 0,
      explain: "Delegates at Washington-on-the-Brazos adopted the Texas Declaration of Independence on March 2, 1836. April 21 marks the later victory at San Jacinto."
    },
    {
      id: "tx-05",
      topic: "texas",
      kicker: "Texas history",
      q: "The Battle of San Jacinto, which secured Texas independence, was fought on:",
      choices: ["March 2, 1836", "April 21, 1836", "December 29, 1845", "June 19, 1865"],
      answer: 1,
      explain: "On April 21, 1836, Texian forces under Sam Houston defeated Santa Anna’s army at San Jacinto, near present-day Houston. San Jacinto Day is still observed in Texas."
    },
    {
      id: "tx-06",
      topic: "texas",
      kicker: "Texas landmarks",
      q: "The Alamo, site of the 1836 siege, is located in which city?",
      choices: ["Austin", "Dallas", "San Antonio", "Galveston"],
      answer: 2,
      explain: "The Alamo is in downtown San Antonio. It began as Mission San Antonio de Valero and later became a lasting symbol of the Texas Revolution."
    },
    {
      id: "tx-07",
      topic: "texas",
      kicker: "Texas history",
      q: "Juneteenth commemorates June 19, 1865, when Union troops arrived in which Texas city to announce freedom for enslaved people?",
      choices: ["Austin", "Galveston", "Amarillo", "El Paso"],
      answer: 1,
      explain: "On June 19, 1865, Union Maj. Gen. Gordon Granger issued General Order No. 3 in Galveston, announcing that enslaved people in Texas were free. Juneteenth later became a federal holiday."
    },
    {
      id: "tx-08",
      topic: "texas",
      kicker: "State symbols",
      q: "What is the state bird of Texas?",
      choices: ["Northern cardinal", "Whooping crane", "Northern mockingbird", "Greater roadrunner"],
      answer: 2,
      explain: "The northern mockingbird has been the Texas state bird since 1927. It is known for mimicking the songs of other birds."
    },
    {
      id: "tx-09",
      topic: "texas",
      kicker: "State symbols",
      q: "What is the state flower of Texas?",
      choices: ["Indian paintbrush", "Bluebonnet", "Yellow rose", "Prickly pear bloom"],
      answer: 1,
      explain: "The bluebonnet is the Texas state flower. Several lupine species, including Lupinus texensis, are covered by the designation, and they typically bloom in spring."
    },
    {
      id: "tx-10",
      topic: "texas",
      kicker: "State symbols",
      q: "What is the state tree of Texas?",
      choices: ["Live oak", "Pecan", "Bald cypress", "Ashe juniper"],
      answer: 1,
      explain: "The pecan was named the Texas state tree in 1919. It is also the state health nut, and pecan pie is the state pie."
    },
    {
      id: "tx-11",
      topic: "texas",
      kicker: "State symbols",
      q: "What is the state gemstone of Texas?",
      choices: ["Diamond", "Texas blue topaz", "Opal", "Turquoise"],
      answer: 1,
      explain: "Texas blue topaz was designated the state gem in 1969. The state stone is petrified palmwood."
    },
    {
      id: "tx-12",
      topic: "texas",
      kicker: "State symbols",
      q: "Which animal is the Texas state reptile?",
      choices: ["American alligator", "Texas horned lizard", "Western diamondback rattlesnake", "Green anole"],
      answer: 1,
      explain: "The Texas horned lizard, sometimes called a horned toad, became the state reptile in 1993. It is native to Texas and feeds largely on ants."
    },
    {
      id: "tx-13",
      topic: "texas",
      kicker: "State symbols",
      q: "What is the small state mammal of Texas?",
      choices: ["Nine-banded armadillo", "Black-tailed jackrabbit", "Fox squirrel", "Opossum"],
      answer: 0,
      explain: "The nine-banded armadillo is the small state mammal, named in 1995 along with the longhorn as the large state mammal."
    },
    {
      id: "tx-14",
      topic: "texas",
      kicker: "State symbols",
      q: "What is the flying mammal of Texas?",
      choices: ["Bald eagle", "Mexican free-tailed bat", "Monarch butterfly", "Purple martin"],
      answer: 1,
      explain: "The Mexican free-tailed bat is the Texas flying mammal. Large colonies roost in caves and under bridges, including Austin’s Congress Avenue Bridge."
    },
    {
      id: "tx-15",
      topic: "texas",
      kicker: "Texas geography",
      q: "What is the highest natural point in Texas?",
      choices: ["Enchanted Rock", "Guadalupe Peak", "Cadillac Ranch", "Davis Mountains lookout"],
      answer: 1,
      explain: "Guadalupe Peak, in Guadalupe Mountains National Park, is the highest natural point in Texas at 8,751 feet."
    },
    {
      id: "tx-16",
      topic: "texas",
      kicker: "Texas landmarks",
      q: "Big Bend National Park is named for a dramatic bend in which river?",
      choices: ["Trinity River", "Brazos River", "Rio Grande", "Red River"],
      answer: 2,
      explain: "Big Bend National Park takes its name from the great bend of the Rio Grande in far West Texas, where the river forms the border with Mexico."
    },
    {
      id: "tx-17",
      topic: "texas",
      kicker: "Texas geography",
      q: "Palo Duro Canyon, one of the largest canyons in the United States, is located in which part of Texas?",
      choices: ["The Gulf Coast", "The Panhandle", "East Texas Piney Woods", "The Lower Rio Grande Valley"],
      answer: 1,
      explain: "Palo Duro Canyon is in the Texas Panhandle south of Amarillo. The Prairie Dog Town Fork of the Red River carved the canyon over geologic time."
    },
    {
      id: "tx-18",
      topic: "texas",
      kicker: "Texas geography",
      q: "Which river forms much of the international border between Texas and Mexico?",
      choices: ["Sabine River", "Rio Grande", "Trinity River", "Canadian River"],
      answer: 1,
      explain: "The Rio Grande forms the Texas–Mexico border from El Paso to the Gulf of Mexico. In Mexico it is known as the Río Bravo del Norte."
    },
    {
      id: "tx-19",
      topic: "texas",
      kicker: "Texas geography",
      q: "Texas’s coastline lies along which body of water?",
      choices: ["Pacific Ocean", "Gulf of Mexico", "Chesapeake Bay", "Great Salt Lake"],
      answer: 1,
      explain: "Texas has a long Gulf of Mexico coast, with barrier islands, bays, estuaries, and ports from the Sabine River to the Rio Grande."
    },
    {
      id: "tx-20",
      topic: "texas",
      kicker: "Texas landmarks",
      q: "Padre Island National Seashore protects a long stretch of undeveloped barrier island along which Texas coast?",
      choices: ["The Panhandle lake country", "The Gulf of Mexico", "The Red River", "The Pecos River"],
      answer: 1,
      explain: "Padre Island National Seashore protects about 70 miles of Gulf beach, dunes, and coastal prairie on Padre Island, the world’s longest undeveloped barrier island."
    },
    {
      id: "tx-21",
      topic: "texas",
      kicker: "State facts",
      q: "How many counties does Texas have?",
      choices: ["64", "100", "254", "500"],
      answer: 2,
      explain: "Texas has 254 counties, more than any other U.S. state. County governments handle many local services, from roads to courts."
    },
    {
      id: "tx-22",
      topic: "texas",
      kicker: "State facts",
      q: "By total area, Texas ranks as which largest U.S. state?",
      choices: ["Largest", "Second largest, after Alaska", "Fifth largest", "Tenth largest"],
      answer: 1,
      explain: "Alaska is the largest state by area. Texas is second, covering a vast range of prairies, forests, deserts, hills, and coastline."
    },
    {
      id: "tx-23",
      topic: "texas",
      kicker: "Texas history",
      q: "The “Six Flags over Texas” refer to the six governments that have claimed sovereignty over the land. Which list is correct?",
      choices: [
        "Spain, France, Mexico, Republic of Texas, United States, and Confederate States",
        "England, Spain, Portugal, France, Mexico, and Canada",
        "Mexico, Texas, Oklahoma, Louisiana, New Mexico, and Arkansas",
        "Spain, England, Germany, France, Mexico, and the United States"
      ],
      answer: 0,
      explain: "Texas has flown the flags of Spain, France, Mexico, the Republic of Texas, the United States, and the Confederate States. That sequence is why the state is associated with six flags."
    },
    {
      id: "tx-24",
      topic: "texas",
      kicker: "Texas landmarks",
      q: "NASA’s Johnson Space Center is located in which Texas metro area?",
      choices: ["El Paso", "Houston", "Lubbock", "Amarillo"],
      answer: 1,
      explain: "Johnson Space Center, NASA’s home for human spaceflight operations and astronaut training, is in the Houston area."
    },
    {
      id: "tx-25",
      topic: "texas",
      kicker: "Texas landmarks",
      q: "The San Antonio Missions, including the Alamo, are recognized as a:",
      choices: [
        "National Football League stadium district",
        "UNESCO World Heritage Site",
        "State capitol complex",
        "Deep-water oil terminal"
      ],
      answer: 1,
      explain: "The San Antonio Missions are a UNESCO World Heritage Site. They include Mission San Antonio de Valero, known as the Alamo, and four other Spanish colonial missions along the San Antonio River."
    },
    {
      id: "tx-26",
      topic: "texas",
      kicker: "Texas ecology",
      q: "The last wild flock of endangered whooping cranes winters primarily at which Texas refuge?",
      choices: [
        "Palo Duro Canyon State Park",
        "Aransas National Wildlife Refuge",
        "Big Bend Ranch State Park",
        "Guadalupe River State Park"
      ],
      answer: 1,
      explain: "Whooping cranes breed in Canada and winter on the Texas coast at and around Aransas National Wildlife Refuge near Rockport. They are the tallest birds in North America."
    },
    {
      id: "tx-27",
      topic: "texas",
      kicker: "Texas ecology",
      q: "Austin’s Congress Avenue Bridge is famous for hosting:",
      choices: [
        "The world’s largest urban bat colony, mostly Mexican free-tailed bats",
        "A nesting colony of whooping cranes",
        "Wild longhorn cattle",
        "A population of Guadalupe fur seals"
      ],
      answer: 0,
      explain: "The Congress Avenue Bridge in downtown Austin hosts the largest urban bat colony in the world, estimated at about 1.5 million Mexican free-tailed bats."
    },
    {
      id: "tx-28",
      topic: "texas",
      kicker: "Texas ecology",
      q: "The Edwards Aquifer is especially important as a water source for which Texas city?",
      choices: ["Amarillo", "San Antonio", "Beaumont", "Texarkana"],
      answer: 1,
      explain: "The Edwards Aquifer supplies drinking water to San Antonio and communities across south-central Texas. Springs such as those at New Braunfels and San Marcos are part of the same limestone system."
    },
    {
      id: "tx-29",
      topic: "texas",
      kicker: "Texas ecology",
      q: "The golden-cheeked warbler, a federally endangered songbird, nests almost exclusively in which Texas region?",
      choices: ["The High Plains", "The Hill Country and nearby juniper-oak woodlands", "The Gulf beach dunes only", "The Piney Woods of far East Texas only"],
      answer: 1,
      explain: "Golden-cheeked warblers nest in mature Ashe juniper and oak woodlands of central Texas. The species breeds in Texas and winters in Mexico and Central America."
    },
    {
      id: "tx-30",
      topic: "texas",
      kicker: "Texas geography",
      q: "The Trinity River is closely associated with which major Texas metro area?",
      choices: ["El Paso", "Dallas–Fort Worth", "Corpus Christi", "Amarillo"],
      answer: 1,
      explain: "The Trinity River flows through the Dallas–Fort Worth region on its way to Trinity Bay and the Gulf. North Texas lakes and floodways are part of that watershed."
    },
    {
      id: "tx-31",
      topic: "texas",
      kicker: "DFW / North Texas",
      q: "PASS Associates is headquartered in Flower Mound. In which Texas county is Flower Mound primarily located?",
      choices: ["Harris County", "Denton County", "El Paso County", "Travis County"],
      answer: 1,
      explain: "Flower Mound is a North Texas town in the Dallas–Fort Worth metroplex, primarily in Denton County, northwest of Dallas."
    },
    {
      id: "tx-32",
      topic: "texas",
      kicker: "DFW / North Texas",
      q: "Dallas/Fort Worth International Airport covers more land area than which New York City borough?",
      choices: ["Manhattan", "Brooklyn", "Queens", "The Bronx"],
      answer: 0,
      explain: "DFW Airport reports that it covers more than 26.9 square miles. U.S. Census figures put Manhattan’s land area at about 22.7 square miles, so DFW is larger than Manhattan. Brooklyn, Queens, and the Bronx each cover more land than the airport."
    },
    {
      id: "tx-33",
      topic: "texas",
      kicker: "DFW / North Texas",
      q: "The Fort Worth Stockyards historic district is best known for:",
      choices: [
        "A preserved cattle-trading and Western heritage district",
        "NASA mission control",
        "The Texas State Capitol",
        "Padre Island beaches"
      ],
      answer: 0,
      explain: "The Fort Worth Stockyards grew from the city’s cattle industry. Today the district preserves livestock heritage, brick streets, and Western landmarks in North Texas."
    },
    {
      id: "tx-34",
      topic: "texas",
      kicker: "DFW / North Texas",
      q: "Fort Worth is the county seat of which county?",
      choices: ["Dallas County", "Tarrant County", "Collin County", "Denton County"],
      answer: 1,
      explain: "Fort Worth is the seat of Tarrant County. Dallas is the seat of Dallas County, and the two cities anchor the metroplex."
    },
    {
      id: "tx-35",
      topic: "texas",
      kicker: "DFW / North Texas",
      q: "The Barnett Shale, a major natural-gas formation, lies mainly in which part of Texas?",
      choices: ["The Lower Rio Grande Valley", "North Texas, including the Fort Worth Basin", "The Trans-Pecos only", "Galveston Island"],
      answer: 1,
      explain: "The Barnett Shale is a hydrocarbon-producing formation centered in North Texas. The Railroad Commission of Texas and TCEQ both publish information on the play and related activity."
    },
    {
      id: "tx-36",
      topic: "texas",
      kicker: "Texas environment",
      q: "Which Texas agency is the state’s primary environmental regulator for air, water, and waste?",
      choices: [
        "Texas Parks and Wildlife Department",
        "Texas Commission on Environmental Quality (TCEQ)",
        "Texas Department of Transportation",
        "Texas Education Agency"
      ],
      answer: 1,
      explain: "TCEQ is the Texas Commission on Environmental Quality. It administers state environmental programs for air quality, water quality, and waste, working alongside federal EPA rules."
    },
    {
      id: "tx-37",
      topic: "texas",
      kicker: "Texas environment",
      q: "In Texas, asbestos consultant licensing is administered by which agency?",
      choices: [
        "Texas Department of State Health Services (DSHS)",
        "Texas Parks and Wildlife Department",
        "Texas Alcoholic Beverage Commission",
        "Texas Lottery Commission"
      ],
      answer: 0,
      explain: "The Texas DSHS Asbestos Program licenses asbestos professionals and works to prevent unnecessary exposure in workplaces and buildings. PASS Associates lists Darryl R. Carter as a Texas DSHS licensed consultant."
    },
    {
      id: "tx-38",
      topic: "texas",
      kicker: "State facts",
      q: "Texas has long led the United States in which renewable electricity source?",
      choices: ["Tidal power", "Wind power", "Geothermal power from volcanoes", "Ocean thermal energy"],
      answer: 1,
      explain: "Texas has led the nation in wind generation for many years, with large wind resources especially in West Texas and the Panhandle. The state is also a leading oil and natural gas producer."
    },
    {
      id: "tx-39",
      topic: "texas",
      kicker: "Texas history",
      q: "The 1901 Spindletop oil strike, which launched the modern Texas oil industry, occurred near which city?",
      choices: ["Lubbock", "Beaumont", "El Paso", "Wichita Falls"],
      answer: 1,
      explain: "The Spindletop gusher south of Beaumont in 1901 transformed Texas into a major oil producer and reshaped Gulf Coast industry."
    },
    {
      id: "tx-40",
      topic: "texas",
      kicker: "Texas geography",
      q: "Most of Texas is in the Central Time Zone. Which Texas city is in the Mountain Time Zone?",
      choices: ["Dallas", "Houston", "El Paso", "Austin"],
      answer: 2,
      explain: "El Paso and Hudspeth County in far West Texas observe Mountain Time. The rest of the state is on Central Time."
    }
  ];

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function localDateKey(date) {
    var d = date || new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function formatLongDate(date) {
    var d = date || new Date();
    try {
      return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    } catch (err) {
      return localDateKey(d);
    }
  }

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function byTopic(topic) {
    if (!topic || topic === "all") return QUESTIONS.slice();
    return QUESTIONS.filter(function (item) { return item.topic === topic; });
  }

  function topicLabel(topic) {
    return topic === "texas" ? "Texas" : "Environmental";
  }

  function dailySet(dateKey) {
    var key = dateKey || localDateKey();
    var env = byTopic("environmental");
    var texas = byTopic("texas");
    var envStart = hashString(key + ":env") % env.length;
    var txStart = hashString(key + ":tx") % texas.length;
    var featuredTexas = hashString(key + ":featured") % 2 === 1;
    var set = [
      env[envStart],
      texas[txStart],
      env[(envStart + 11) % env.length],
      texas[(txStart + 17) % texas.length]
    ];
    if (featuredTexas) set = [set[1], set[0], set[3], set[2]];
    return set;
  }

  function dailyQuiz(topic, count, dateKey) {
    var pool = byTopic(topic);
    var key = dateKey || localDateKey();
    var n = Math.min(count || 8, pool.length);
    var start = hashString(key + ":quiz:" + (topic || "all")) % pool.length;
    var step = 7;
    while (gcd(step, pool.length) !== 1) step += 1;
    var picked = [];
    var used = {};
    var i = 0;
    while (picked.length < n && i < pool.length * 2) {
      var idx = (start + i * step) % pool.length;
      if (!used[idx]) {
        used[idx] = true;
        picked.push(pool[idx]);
      }
      i += 1;
    }
    return picked;
  }

  function gcd(a, b) {
    while (b) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a;
  }

  root.PASS_TRIVIA = {
    questions: QUESTIONS,
    localDateKey: localDateKey,
    formatLongDate: formatLongDate,
    byTopic: byTopic,
    topicLabel: topicLabel,
    dailySet: dailySet,
    dailyQuiz: dailyQuiz
  };
})(window);
