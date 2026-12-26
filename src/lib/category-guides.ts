/**
 * Original buying advice shown under the guide list on each category hub page.
 * Research-based: no hands-on claims, no scores, no prices.
 */
export interface HubSection { heading: string; paragraphs?: string[]; bullets?: string[] }

export const CATEGORY_GUIDES: Record<string, HubSection[]> = {
  'jump-starters': [
    {
      heading: 'How to choose a jump starter',
      paragraphs: [
        'A portable jump starter is a lithium battery pack with clamps, built to deliver a short, strong burst of current to a battery that is too weak to crank the engine. The right one depends on three things: the size and type of your engine, the climate you park in, and whether you want it to double as a phone charger or tire inflator.',
        'Start with the engine rating, not the peak-amp number. Manufacturers print engine ratings such as "8.0L gas / 6.0L diesel" on the box, and those tell you far more than a headline figure like 2,000A, which is measured in ways that are not comparable between brands. Pick a model rated comfortably above your engine size, and add more headroom for a diesel, an older engine, or a car that sits outside in winter.',
      ],
    },
    {
      heading: 'Battery size decides how many tries you get',
      paragraphs: [
        'Watt-hours (Wh) tell you how much energy is stored. A small 20 to 30Wh pack is fine for one or two jumps on a four-cylinder car, then it needs recharging. A 60Wh or larger pack can handle repeat attempts on a stubborn engine, help a neighbour, and still charge a phone. If a listing only gives mAh, multiply by 3.7 and divide by 1,000 to get an approximate Wh figure.',
      ],
    },
    {
      heading: 'Details that matter more than they look',
      bullets: [
        'Clamps and cable length: short leads and stubby clamps are the most common complaint. Check where your battery sits; trucks, some European cars and hybrids put it under covers or far back in the engine bay.',
        'Safety protections: reverse-polarity and short-circuit protection are standard on good units. A manual "override" mode for very dead batteries usually switches those protections off, so use it carefully.',
        'Cold weather: lithium packs lose power in deep cold. If you park outside in a northern winter, look for a pre-heat or cold-start feature and store the pack indoors when you can.',
        'Storage: top it up every three to six months. A jump starter that has been in a hot trunk all summer may not hold a full charge.',
      ],
    },
    {
      heading: 'Jump starter or combo with an air compressor?',
      paragraphs: [
        'A combo unit saves space and covers both a dead battery and a soft tire, which makes sense in a small car or a commuter\'s trunk. The trade-off is that the compressor drains the same battery you may need for a jump, and combo compressors are usually slower than a dedicated inflator. If you have room for two boxes, a dedicated jump starter plus a dedicated tire inflator is more capable.',
      ],
    },
  ],
  'tire-inflators': [
    {
      heading: 'How to choose a portable tire inflator',
      paragraphs: [
        'A portable tire inflator lets you top up your tires at home in a few minutes instead of hunting for a gas-station air machine. Tires lose a little air every month and more in cold weather, and underinflated tires wear faster, use more fuel and handle worse. The right inflator depends on your tire size, where you keep it, and how often you will actually use it.',
      ],
    },
    {
      heading: 'Power source: cordless, tool battery or 12V',
      bullets: [
        'Built-in battery: the easiest to grab and use. It has to be kept charged, and small units may only manage a few top-ups per charge.',
        'Removable tool battery: a good buy if you already own batteries from Milwaukee, DEWALT, Ryobi or similar, and often faster than small cordless units.',
        '12V plug or battery clamps: never runs out while the engine runs. Clamp-on compressors draw more current and suit big truck tires and airing back up after off-roading.',
        'Both: a cordless unit with a 12V backup cord covers the case where the battery is flat after months in the trunk.',
      ],
    },
    {
      heading: 'Speed claims and how to read them',
      paragraphs: [
        'Makers quote inflation times on different tire sizes and pressure ranges, so the numbers on two boxes are rarely comparable. Independent tests that time every unit on the same tire are much more useful. As a rule, bigger tires take longer: if you drive a full-size truck or a large SUV, favour the faster units and a longer duty cycle, which is how long the pump can run before it needs to cool down.',
      ],
    },
    {
      heading: 'Features worth paying for',
      bullets: [
        'Auto shut-off with presets: set the target pressure and walk away. It prevents over-inflation and is the single most useful convenience feature.',
        'Hose length: a longer hose reaches the valve more easily, especially on trucks and on rear wheels.',
        'A readable display: small screens can be hard to read in bright sun.',
        'A separate gauge: built-in gauges can drift, so keep a cheap digital tire gauge in the glovebox to double-check.',
      ],
    },
    {
      heading: 'Use the right pressure',
      paragraphs: [
        'Always inflate to the pressure on the placard in the driver\'s door jamb or in the owner\'s manual, not the maximum printed on the tire sidewall. Check when the tires are cold. An inflator will not fix a leak: if a tire keeps losing air, have it inspected.',
      ],
    },
    {
      heading: 'Inflator or tire sealant kit?',
      paragraphs: [
        'Many newer cars ship without a spare tire and include a small compressor with a can of sealant instead. Sealant can get you home after a nail puncture in the tread, but it will not fix a sidewall cut, and some tire shops charge extra to clean it out. A good portable inflator is better for the everyday job of keeping pressures right. For a flat on the road, carry both, or check what your car came with before you buy.',
      ],
    },
  ],
  'dash-cams': [
    {
      heading: 'How to choose a dash cam',
      paragraphs: [
        'A dash cam records the road while you drive, and many keep watching while the car is parked. The footage can settle an insurance dispute, show what happened in a hit-and-run, or simply record a scenic drive. The best camera for you depends on whether you need a rear view, whether you want coverage while parked, and whether you drive for a rideshare service.',
      ],
    },
    {
      heading: 'Front only, front and rear, or three channels',
      bullets: [
        'Front only: the simplest and cheapest. It covers the most common collision, the one in front of you.',
        'Front and rear: adds a second camera on the rear window, which records rear-end collisions and tailgaters. This is the setup most drivers should buy.',
        'Three channels: adds a cabin camera, usually with infrared for night. It is mainly useful for rideshare and delivery drivers.',
      ],
    },
    {
      heading: 'Image quality: sensor first, resolution second',
      paragraphs: [
        'A high resolution number on the box does not guarantee readable license plates. The image sensor and HDR processing matter more, especially at night and when bright headlights sit in a dark scene. Look for a current low-light sensor, HDR, and a good front resolution. Rear cameras often have lower resolution, which is acceptable because they mostly need to capture what happened, not read distant plates.',
      ],
    },
    {
      heading: 'Parking mode and power',
      paragraphs: [
        'Parking mode records when the camera detects a bump or motion while the car is off. It needs constant power, usually from a hardwire kit connected to the fuse box or an OBD cable, and a low-voltage cutoff so it cannot drain your battery. Buffered parking mode keeps a few seconds of video from before the event, which is often the most useful part. If you park on the street, prioritise parking features over extra resolution.',
      ],
    },
    {
      heading: 'Heat, memory cards and installation',
      bullets: [
        'Heat: cameras with supercapacitors instead of lithium batteries cope better with a car parked in summer sun.',
        'Memory cards: use a high-endurance microSD card rated for continuous recording, and format it every few weeks.',
        'Placement: mount the front camera behind the rear-view mirror so it does not block your view, and route cables along the headliner and pillar trim, away from side airbags.',
        'Local laws: some places restrict windshield mounting or audio recording, so check the rules where you drive.',
      ],
    },
    {
      heading: 'Keeping footage you can use',
      paragraphs: [
        'After an incident, lock the clip with the camera\'s emergency button or app before it is overwritten, then copy it to your phone or computer. Check every few months that the camera is still recording and that the date and time are correct, because footage with a wrong timestamp is harder to rely on.',
      ],
    },
  ],
  'floor-mats': [
    {
      heading: 'How to choose floor mats and liners',
      paragraphs: [
        'Floor protection does more than keep a car looking clean. Salt, mud and spilled drinks soak into carpet, cause odours and lower resale value. The choice comes down to how much coverage you need, how well a product fits your exact vehicle, and how much water, snow and dirt it has to handle.',
      ],
    },
    {
      heading: 'Mats versus liners',
      paragraphs: [
        'Mats are mostly flat and cover the middle of the footwell. Liners are molded trays with raised walls that run up the sides, so they hold water, snow and grit instead of letting it reach the carpet. If you live with winter, kids, pets or work boots, a liner is worth the extra cost. A flat mat is fine for a car that mostly sees dry weather and clean shoes.',
      ],
    },
    {
      heading: 'Custom fit versus universal',
      paragraphs: [
        'Custom-fit liners are cut for one vehicle and use the factory anchors, so they stay put and cover the whole footwell. Universal mats are cheaper and move with you to your next car, but they leave gaps at the edges and rely on grip to stay in place. For older or rare vehicles with no custom pattern, a trim-to-fit universal set is a sensible option, as long as you check that the driver\'s mat cannot slide toward the pedals.',
      ],
    },
    {
      heading: 'Getting the fit right the first time',
      bullets: [
        'Know your exact year, make, model, body style and trim. Hybrids, EVs and AWD versions often have different floor shapes.',
        'Note your seating: a second-row bench and captain\'s chairs need different rear liners.',
        'Check what is included: some listings cover only the first row, others include the second row or cargo area.',
        'Use the brand\'s vehicle selector or the listing\'s fit check, and read the listing notes about which rows and which build dates are covered.',
      ],
    },
    {
      heading: 'Safety and care',
      paragraphs: [
        'Never stack a new mat on top of an old one: the top mat can slide forward and interfere with the pedals. Fasten the driver\'s mat to the factory hooks, then press the accelerator and brake fully to make sure nothing catches. To clean liners, rinse them, scrub with mild soap and let them dry. Avoid tire shine or silicone dressings on the driver\'s side, which make the surface slippery.',
      ],
    },
    {
      heading: 'Do not forget the cargo area',
      paragraphs: [
        'The trunk or cargo floor takes groceries, sports gear, wet umbrellas and dogs. A matching cargo liner with a raised lip protects it the same way footwell liners protect the cabin. In SUVs with folding third rows, look for a liner that is cut for your seating layout, and consider a seat-back protector if you often fold the second row down to carry bulky loads.',
      ],
    },
  ],
  'seat-covers': [
    {
      heading: 'How to choose car seat covers',
      paragraphs: [
        'Seat covers protect upholstery from dogs, kids, work clothes, sweat and sun, and they can refresh tired seats in an older car. The right cover depends on the job: heavy-duty protection for a work truck, a hammock for a dog, or a breathable, inexpensive cover to freshen up the front seats.',
      ],
    },
    {
      heading: 'Side airbags come first',
      paragraphs: [
        'Many front seats have airbags built into the outer bolster. A cover that is not designed for them can slow or block deployment. Look for covers sold as side-airbag compatible, with a tear-away seam on the airbag side, and check that it matches where your seat\'s airbag is. Custom-patterned covers are made around these details; with universal covers, read the fit notes carefully.',
      ],
    },
    {
      heading: 'Materials and what they suit',
      bullets: [
        'Canvas and duck weave: very tough and water-repellent. Good for work trucks, tools and muddy gear, but firm to sit on.',
        'Neoprene: the wetsuit material resists water and is comfortable. A good match for beach trips, swimming and active families.',
        'Breathable fabrics and linen blends: cooler in summer and less icy in winter. A good everyday choice in hot climates.',
        'Faux leather: easy to wipe clean and looks smart, but can get hot in direct sun.',
      ],
    },
    {
      heading: 'Custom versus universal fit',
      paragraphs: [
        'Custom covers are cut for your exact seats, including headrests, armrests, seat controls and split rear benches, so they look neater and stay put. Universal covers are cheaper and quicker to buy, but can bunch up and cover controls or seat-belt buckles. If you keep the car for years, or the covers will see heavy daily use, custom fit is usually worth it.',
      ],
    },
    {
      heading: 'Dogs and the back seat',
      paragraphs: [
        'For dogs, a hammock-style cover that clips to the front and rear headrests protects the whole back seat and keeps a dog from sliding into the footwell. Look for a waterproof layer, a non-slip backing and openings for seat-belt buckles, and never use a hammock instead of a proper dog harness or crate for restraint.',
      ],
    },
    {
      heading: 'Installation and care',
      paragraphs: [
        'Set aside 30 minutes to an hour for a full set. Pull covers tight and tuck straps between the seat back and cushion, so they do not slide when you get in and out. Check that seat-belt buckles, child-seat anchors (LATCH or ISOFIX) and seat controls are still easy to reach. Most fabric covers can be washed on a gentle cycle and air dried; neoprene and faux leather usually only need wiping down. Heated and cooled seats work through most covers, but thick, padded materials slow them down.',
      ],
    },
  ],
  detailing: [
    {
      heading: 'How to choose a car detailing kit',
      paragraphs: [
        'Washing your own car is cheaper than a detailer and gentler on paint than many automatic washes. A good kit gives you the products and tools for a safe routine: wash without scratching, dry without water spots, and protect the paint afterwards. The best kit for you depends mostly on the tools you already own.',
      ],
    },
    {
      heading: 'Start with what you already have',
      bullets: [
        'A pressure washer: a kit with a foam cannon makes sense, because thick pre-wash foam loosens grit before you touch the paint.',
        'Only a garden hose: look for a kit with a hose-end foam gun, or skip foam and focus on a good two-bucket wash.',
        'Buckets, mitts and towels already: a chemicals-only kit with soap, wheel cleaner, clay and wax is the better buy.',
      ],
    },
    {
      heading: 'The two-bucket method',
      paragraphs: [
        'Most swirl marks come from rubbing dirt across the paint. Use one bucket with soapy water and a second with plain rinse water, ideally both with grit guards at the bottom. Rinse the mitt in the plain bucket before loading it with soap again. Wash from the roof down, do the wheels last with a separate brush, and dry with a clean microfiber towel instead of letting water evaporate.',
      ],
    },
    {
      heading: 'What a complete kit should include',
      bullets: [
        'A pH-balanced car shampoo, not dish soap, which strips wax and dries out trim.',
        'A wheel and tire cleaner and a separate brush, so brake dust never touches your paint mitt.',
        'Microfiber wash mitt and large drying towels.',
        'A protection step: spray wax, sealant or a paste wax, depending on how much time you want to spend.',
        'An interior cleaner suitable for plastics, screens and upholstery.',
      ],
    },
    {
      heading: 'Paint correction and protection',
      paragraphs: [
        'Polishes and clay bars remove light scratches and bonded contamination that washing alone cannot. Start with the least aggressive product and work on a small area first. Wax adds gloss and a few weeks of protection; synthetic sealants and ceramic sprays last longer. Whatever you choose, work in the shade on cool paint, and wash microfiber towels separately without fabric softener.',
      ],
    },
    {
      heading: 'How often to wash, and what it costs over time',
      paragraphs: [
        'Every two weeks suits most cars; wash more often in winter if roads are salted, and remove bird droppings, tree sap and bug splatter as soon as you can, because they can etch clear coat. Concentrated shampoos last for many washes, so the cost per wash of a kit is low once you own buckets, mitts and towels. Replace wash mitts and drying towels when they get stiff or stop absorbing, and keep a separate, older set of towels for wheels and door jambs.',
      ],
    },
  ],
  organization: [
    {
      heading: 'How to choose a trunk organizer',
      paragraphs: [
        'A trunk organizer stops groceries rolling around, keeps an emergency kit in one place and makes room for sports gear or work tools. The right one depends on how much space you can give up, what you carry most often, and whether the organizer needs to fold away when you need the whole trunk.',
      ],
    },
    {
      heading: 'Measure before you buy',
      paragraphs: [
        'Measure the trunk floor\'s width at its narrowest point, between the wheel arches, and its depth from the seatback to the lip. Note the height under a parcel shelf or cargo cover. Large organizers listed for SUVs can be too wide for a sedan or a small hatchback, and a box that does not fit flat will slide or tip.',
      ],
    },
    {
      heading: 'Soft, rigid or a simple crate',
      bullets: [
        'Rigid-sided organizers keep their shape, stack loads and protect fragile items, but they take up more room when empty.',
        'Collapsible fabric organizers fold flat, which suits cars that sometimes need the full trunk. Thin panels can sag over time.',
        'Folding crates are simple and sturdy, ideal for grocery runs and carrying things into the house, but have no pockets or lid.',
        'Seat-back and front-seat organizers suit families and people who work from the car, keeping essentials within reach.',
      ],
    },
    {
      heading: 'Stop cargo sliding',
      paragraphs: [
        'An organizer that slides under braking defeats the point. Look for hook-and-loop strips on the base, tie-down straps that clip to the cargo anchors, or a non-slip bottom. A rubber cargo mat underneath helps any organizer stay put. Put heavy items low and toward the seatback, and never leave loose heavy objects in the cabin, where they can become projectiles in a crash.',
      ],
    },
    {
      heading: 'What to keep in it',
      paragraphs: [
        'A good starting kit for most drivers: a jump starter or jumper cables, a tire inflator or sealant kit, a first aid kit, a flashlight, gloves, a reflective triangle or vest, and a blanket in winter. Keep these in one compartment so they are easy to find in the dark, and check every few months that battery-powered items are charged.',
      ],
    },
    {
      heading: 'Organizers for families, pets and work',
      paragraphs: [
        'Families get the most from a mix: a trunk organizer for groceries and sports gear, plus seat-back organizers with tablet holders and pockets for wipes and snacks. Dog owners should leave room for a crate or barrier and keep leashes, bowls and towels in one bin. People who work from the car, such as sales reps and contractors, often prefer a front-seat organizer for a laptop and files and a sturdy crate in the back for tools. In each case, choose one place for each item and put it back after use.',
      ],
    },
  ],
  'obd2-scanners': [
    {
      heading: 'Code reader or bi-directional scanner?',
      paragraphs: [
        'A basic code reader plugs into the OBD2 port and reads and clears check-engine codes. A bi-directional scanner goes further: it talks to every module in the car, including ABS, airbags, transmission and body electronics, and it can command parts to act. That means switching on a cooling fan, cycling ABS valves during a brake bleed, or running a window motor, which is how you confirm a repair instead of guessing.',
      ],
    },
    {
      heading: 'What to check before you buy',
      bullets: [
        'Vehicle coverage: check the maker\'s coverage list for your make, model and year, especially for European and Asian brands.',
        'Service functions: oil reset, electronic parking brake, battery registration, steering angle and throttle relearn are the ones most owners use.',
        'Newer protocols: cars built from about 2020 onward may use CAN FD or DoIP, so a scanner without them can miss newer models.',
        'Updates: some tools include lifetime updates, others charge after the first year or two. Read the listing for the exact terms.',
        'Security gateways: some newer cars lock advanced functions behind a manufacturer gateway that needs an authorised unlock.',
      ],
    },
    {
      heading: 'Using a scanner safely',
      paragraphs: [
        'Read and save the fault codes before clearing them, because clearing also wipes freeze-frame data that helps explain the fault. Follow the on-screen instructions for service resets, keep the battery charged or on a maintainer during coding, and leave ECU coding and key programming to people who understand the risks.',
      ],
    },
  ],
  carplay: [
    {
      heading: 'Portable screen or AI box?',
      paragraphs: [
        'A portable CarPlay screen mounts on the dash or windshield and adds wireless Apple CarPlay and Android Auto to almost any car, even one with no screen at all. An AI box is different: it plugs into a car that already has wired CarPlay and runs Android on the factory screen, which adds apps such as video streaming. If your car has no CarPlay, a portable screen is the simpler route.',
      ],
    },
    {
      heading: 'What to compare',
      bullets: [
        'Screen size and brightness: larger screens are easier to read, but check they do not block your view or vents.',
        'Mounting: adhesive dash mounts and suction windshield mounts behave differently in heat, so check what is in the box.',
        'Audio: portable screens usually play through the car speakers over FM, AUX or Bluetooth, and AUX gives the cleanest sound.',
        'Cameras: many portable screens include a front dash cam, a backup camera, or both.',
        'Compatibility: AI boxes need factory wired CarPlay. Check the maker\'s compatibility list for your car.',
      ],
    },
  ],
};
