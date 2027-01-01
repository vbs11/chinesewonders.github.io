const regions = [
    {
        slug: "anhui", name: "Anhui", nativeName: "安徽", type: "Province",
        overview: "Anhui pairs the dramatic granite peaks of the Huangshan range with white-walled villages, old merchant houses, and quiet river valleys.",
        highlights: [
            ["Huangshan (Yellow Mountain)", "Granite summits, pine trees, and sea-of-cloud views. Mountain weather changes quickly; use marked paths and check the forecast."],
            ["Hongcun and Xidi", "Preserved Huizhou villages known for white walls, dark tiles, ancestral halls, and reflective village ponds."],
            ["Tunxi Old Street", "A historic trading street in Huangshan City with traditional architecture, local snacks, and shops selling Huizhou ink and tea."]
        ],
        season: "April to May and September to October usually bring milder conditions for mountain walks and village visits. Summer is greener but can be rainy and busy; winter is cold at elevation.",
        transport: "Huangshan North and Hefei South are major high-speed rail gateways. From Huangshan North, use local buses or pre-arranged transfers for the scenic area and nearby villages. Check the mountain shuttle and cable-car operating notices.",
        tip: "Huangshan's steps are steep and weather can change fast. Start early, carry water and a light rain layer, and stay overnight nearby if you want to see sunrise without rushing."
    },
    {
        slug: "beijing", name: "Beijing", nativeName: "北京", type: "Municipality",
        overview: "China's capital is a meeting place of imperial history and contemporary city life, with palace complexes, temple grounds, hutong lanes, and sections of the Great Wall nearby.",
        highlights: [
            ["The Great Wall", "Mutianyu and Badaling are popular day trips from the city; other sections offer different terrain and visitor facilities. Choose an authorized, open section and plan transport ahead."],
            ["The Forbidden City", "A vast former imperial palace at the heart of Beijing, now the Palace Museum. Entry arrangements and daily capacity limits can change."],
            ["Temple of Heaven and the hutongs", "Explore the historic altar park, then see the city's neighborhood scale in traditional hutong lanes and courtyards."]
        ],
        season: "April to May and September to October are often comfortable for walking. Summer is hot and can be humid; winter is cold and dry, with fewer crowds at some outdoor sites.",
        transport: "Beijing has extensive metro, bus, and rail networks, plus two major airports. Use the metro for city sights and allow extra time for Great Wall transfers. The Forbidden City and many museums require advance booking.",
        tip: "Popular heritage sites may require real-name reservations, and entry rules vary. Check official attraction pages before setting out, carry identification used for booking, and avoid unofficial Great Wall vendors."
    },
    {
        slug: "chongqing", name: "Chongqing", nativeName: "重庆", type: "Municipality",
        overview: "Built across steep hills where the Yangtze and Jialing rivers meet, Chongqing is known for dramatic city views, lively food culture, and ancient rock-carved heritage beyond the center.",
        highlights: [
            ["Central riverfront", "See the layered cityscape around Jiefangbei, Hongya Cave, and the river confluence; viewpoints are especially atmospheric after dark."],
            ["Dazu Rock Carvings", "A remarkable collection of Buddhist, Taoist, and Confucian stone carvings spread across several sites west of the city."],
            ["Wulong Karst", "A scenic area of limestone bridges, gorges, and sinkholes that makes a longer excursion from the urban center."]
        ],
        season: "March to May and September to November are generally more comfortable for exploring. Summers are very hot and humid; winter is damp and cool.",
        transport: "Chongqing has a large metro and rail network, but steep terrain makes walking routes deceptive. Use public transit within the center and reserve a full day or organized transfer for Dazu or Wulong.",
        tip: "The city has many stairs, hills, and multi-level stations. Confirm map pins carefully, allow more time than a flat-distance estimate suggests, and try local dishes at a spice level that suits you."
    },
    {
        slug: "fujian", name: "Fujian", nativeName: "福建", type: "Province",
        overview: "Fujian's coastal cities, tea-growing mountains, island lanes, and distinctive earthen homes tell stories shaped by seafaring and migration.",
        highlights: [
            ["Fujian Tulou", "Large communal earthen buildings in the Yongding and Nanjing areas, set among villages and green hills."],
            ["Gulangyu Island", "A walkable island near Xiamen known for historic villas, gardens, and sea views; ferry arrangements and access rules should be checked in advance."],
            ["Wuyi Mountains", "A celebrated landscape of red cliffs, river bends, and tea gardens. Bamboo-raft routes and scenic-area entry may require advance planning."]
        ],
        season: "October to April is often pleasant for cities and coastal walks. Spring can be rainy, while summers are hot and typhoon conditions may affect the coast.",
        transport: "Xiamen, Fuzhou, and Quanzhou are connected by high-speed rail and air. Xiamen is a useful base for the island and tulou routes; Wuyi Mountain Station serves the mountain area.",
        tip: "Fujian is strongly associated with tea. If visiting a tea garden, ask before photographing workers or entering private plots, and check ferry schedules before planning a Gulangyu day."
    },
    {
        slug: "gansu", name: "Gansu", nativeName: "甘肃", type: "Province",
        overview: "Stretching along historic Silk Road routes, Gansu brings together desert landscapes, Buddhist cave art, frontier passes, and striking colored hills.",
        highlights: [
            ["Mogao Caves", "A major Buddhist art site near Dunhuang. Visitor numbers and cave access are managed, and advance reservations are strongly recommended."],
            ["Zhangye Danxia", "Layered, vividly colored landforms viewed from designated platforms; light and color vary with weather and time of day."],
            ["Jiayuguan Pass", "A Ming-era fortress and section of the Great Wall at the western end of a historic route through the Hexi Corridor."]
        ],
        season: "May to October is commonly preferred for a long-distance route, with spring and autumn offering milder temperatures. Summer can be hot and dry; winter is cold.",
        transport: "Lanzhou is the province's main rail and air hub. High-speed rail links several corridor cities, while Dunhuang also has flights and conventional rail. Distances are large, so plan separate travel days.",
        tip: "Book the Mogao Caves through official channels well ahead, bring sun protection and water, and check intercity train or flight schedules before committing to a tight itinerary."
    },
    {
        slug: "guangdong", name: "Guangdong", nativeName: "广东", type: "Province",
        overview: "Guangdong blends the historic trading port of Guangzhou with modern Shenzhen, riverside towns, subtropical coastlines, and a distinctive Cantonese food culture.",
        highlights: [
            ["Guangzhou", "Explore the Chen Clan Ancestral Hall, Shamian Island, and the Pearl River waterfront alongside the city's celebrated Cantonese cuisine."],
            ["Shenzhen", "A fast-changing coastal city with contemporary architecture, museums, creative districts, and easy access to beaches and parks."],
            ["Kaiping Diaolou", "Fortified tower houses and village landscapes reflecting the area's layered history and overseas connections."]
        ],
        season: "October to December is often less humid and comfortable. Spring can be rainy; summer is hot and humid, with typhoon-related disruption possible along the coast.",
        transport: "Guangzhou and Shenzhen are major rail, metro, and airport hubs. High-speed trains connect many cities in the Pearl River Delta; allow time for intercity journeys and station transfers.",
        tip: "Cantonese meals are often shared family-style. Ask about ingredients and spice if needed, and check local weather alerts during the rainy and typhoon seasons."
    },
    {
        slug: "guangxi", name: "Guangxi", nativeName: "广西", type: "Autonomous region",
        overview: "Guangxi is known for limestone karst scenery, river journeys, rice terraces, and the cultures of its many communities in the south of China.",
        highlights: [
            ["Guilin and the Li River", "Karst peaks rise along the Li River between Guilin and Yangshuo. Cruise and road options offer different views and travel times."],
            ["Yangshuo", "A relaxed base for riverside walks, cycling, and countryside views among limestone hills."],
            ["Longji Rice Terraces", "Mountain terraces and villages near Longsheng, with scenery that shifts through planting, growing, and harvest seasons."]
        ],
        season: "March to May is lush but can be rainy; September to November is often drier and comfortable. Summer is hot and humid.",
        transport: "Guilin is the main rail and air gateway. Trains and buses connect Guilin with Yangshuo and other towns; use local transfers for Longji and confirm return times before leaving.",
        tip: "River levels, rain, and mist affect scenery and boat schedules. Respect village customs, ask before photographing residents, and leave time for rural transfers."
    },
    {
        slug: "guizhou", name: "Guizhou", nativeName: "贵州", type: "Province",
        overview: "Guizhou's limestone landscapes, waterfalls, cool highlands, and living traditions make it a rewarding province for slower journeys between towns and villages.",
        highlights: [
            ["Huangguoshu Waterfall", "A major waterfall complex with several viewpoints and walking routes; paths can be slippery during wet weather."],
            ["Libo Xiaoqikong", "A protected karst landscape of clear streams, forest, bridges, and pools in southern Guizhou."],
            ["Xijiang Qianhu Miao Village", "A hillside settlement known for wooden houses and Miao cultural traditions. Visit respectfully and follow local photography guidance."]
        ],
        season: "April to October is green and mild, though rain is common. Late spring and early autumn can balance comfortable temperatures with outdoor conditions.",
        transport: "Guiyang is the main air and high-speed rail hub. Rail reaches several regional cities; waterfalls and rural scenic areas usually need a local bus, shuttle, or pre-arranged transfer.",
        tip: "Carry a rain layer and shoes with good grip. For village visits, treat performances as cultural events rather than taking photos of people without permission."
    },
    {
        slug: "hainan", name: "Hainan", nativeName: "海南", type: "Province",
        overview: "Hainan is a tropical island province of beaches, fishing towns, rainforest interiors, and coastal resorts, with very different experiences around its shoreline.",
        highlights: [
            ["Sanya Bay and Yalong Bay", "Popular southern beaches with swimming and resort facilities; local sea conditions and designated swimming areas matter."],
            ["Wuzhishan", "A forested mountain region in the island's interior, offering a cooler contrast to the coast."],
            ["Haikou Old Town", "Explore historic arcaded streets, local markets, and the northern island's everyday city life."]
        ],
        season: "November to April is usually drier and more comfortable. May to October is hotter, wetter, and within the period when tropical storms can affect travel.",
        transport: "Haikou and Sanya have airports, and rail services circle much of the island. Check current train routes and weather advisories; use local transfers for interior nature areas.",
        tip: "Follow beach flags and local swimming advice, use sun protection, and check ferry or flight status during stormy weather. Island distances can take longer than expected."
    },
    {
        slug: "hebei", name: "Hebei", nativeName: "河北", type: "Province",
        overview: "Surrounding Beijing and Tianjin, Hebei offers imperial gardens, historic Great Wall gateways, mountain scenery, and old towns that make rewarding extensions to a capital-city trip.",
        highlights: [
            ["Chengde Mountain Resort", "A vast Qing-era imperial garden and palace complex set among hills, lakes, and historic temples."],
            ["Shanhaiguan", "A coastal Great Wall gateway near Qinhuangdao where the wall meets the sea."],
            ["Zhengding", "A historic town near Shijiazhuang with temple architecture and pagodas spanning several periods."]
        ],
        season: "April to May and September to October are generally the most comfortable for outdoor sightseeing. Winters are cold; summer can be hot and rainy.",
        transport: "Shijiazhuang, Chengde, and Qinhuangdao have rail connections, including high-speed services. Check onward buses or local transfers for mountain, heritage, and rural sites.",
        tip: "Hebei is large and many sights are not close to one another. Choose a compact route—such as Chengde or the Qinhuangdao coast—rather than trying to see the whole province in a day."
    },
    {
        slug: "heilongjiang", name: "Heilongjiang", nativeName: "黑龙江", type: "Province",
        overview: "China's northernmost province is known for long, snowy winters, Russian-influenced architecture in Harbin, forest landscapes, and warm-weather wetlands.",
        highlights: [
            ["Harbin historic center", "See Central Street's historic buildings, Saint Sophia Cathedral, and the city's riverside spaces."],
            ["Harbin Ice and Snow World", "A seasonal winter attraction with large ice structures; opening dates and facilities depend on weather and official announcements."],
            ["Wudalianchi", "A volcanic landscape of lava formations, lakes, and forest in the province's north."]
        ],
        season: "December to February is the classic snowy season in Harbin, with severe cold. June to September is milder for parks and wetlands; spring and autumn are brief.",
        transport: "Harbin is the main air and rail hub, with high-speed rail to several cities. Winter visitors should allow extra time for weather-related delays and confirm seasonal attraction dates.",
        tip: "In winter, dress in layers, cover exposed skin, and use footwear with strong traction. Check the day's temperature and wind chill before long outdoor visits."
    },
    {
        slug: "henan", name: "Henan", nativeName: "河南", type: "Province",
        overview: "Henan sits at the heart of many early Chinese dynasties, with ancient capitals, Buddhist heritage, and landscapes tied to long-running cultural traditions.",
        highlights: [
            ["Longmen Grottoes", "Thousands of Buddhist images carved into cliffs beside the Yi River near Luoyang."],
            ["Shaolin Temple and Mount Song", "A historic temple and mountain setting associated with Chan Buddhism and martial arts traditions."],
            ["Yinxu", "The archaeological site of the late Shang capital near Anyang, with museum collections and excavated remains."]
        ],
        season: "April to May and September to October are usually comfortable for heritage sites and walking. Summer is hot; winter can be cold and dry.",
        transport: "Zhengzhou is the main high-speed rail hub. Luoyang and Kaifeng also have strong rail links; Shaolin and some archaeological sites need a local bus or arranged transfer.",
        tip: "Many historic sites are spread across different cities. Build a route around one or two bases, and check museum closure days and ticket arrangements before traveling."
    },
    {
        slug: "hubei", name: "Hubei", nativeName: "湖北", type: "Province",
        overview: "Hubei combines the Yangtze River's Three Gorges region with Wuhan's lively urban heritage, forested mountain areas, and significant religious sites.",
        highlights: [
            ["Yellow Crane Tower", "A landmark above the Yangtze in Wuhan, with broad city and river views."],
            ["Three Gorges", "The river landscape around Yichang includes gorges, viewpoints, and boat journeys; routes vary by season and operator."],
            ["Wudang Mountains", "A renowned mountain complex of Taoist temples, halls, and trails in northwestern Hubei."]
        ],
        season: "March to May and September to November are often pleasant. Summers in Wuhan can be very hot and humid; mountain weather may be cooler and changeable.",
        transport: "Wuhan is a major air and high-speed rail hub. Yichang and Shiyan provide access to the Three Gorges and Wudang areas, with local transport needed for final legs.",
        tip: "River cruises, mountain trails, and temple areas follow different schedules. Check local operating notices and plan enough time for transfers outside Wuhan."
    },
    {
        slug: "hunan", name: "Hunan", nativeName: "湖南", type: "Province",
        overview: "Hunan ranges from Zhangjiajie's sandstone pillars to old river towns and the lively food culture of Changsha.",
        highlights: [
            ["Wulingyuan and Zhangjiajie National Forest Park", "A vast landscape of sandstone peaks, forest paths, lifts, and scenic areas. Plan more than one day if you want to explore beyond the busiest viewpoints."],
            ["Tianmen Mountain", "A mountain park near Zhangjiajie city known for its high viewpoints and long stairway; weather affects visibility and operations."],
            ["Fenghuang Ancient Town", "A riverside historic town with traditional houses and bridges; evenings are atmospheric but can be busy."]
        ],
        season: "April to June and September to October are often comfortable, though mist and rain can affect mountain views. Summer is crowded and humid.",
        transport: "Zhangjiajie has rail and air connections; Changsha is a major high-speed rail hub. Use the official park shuttles, and arrange onward transport to Fenghuang in advance.",
        tip: "The scenic areas are extensive and involve stairs, waits, and shuttle transfers. Book park tickets through official channels and carry a light rain jacket."
    },
    {
        slug: "jiangsu", name: "Jiangsu", nativeName: "江苏", type: "Province",
        overview: "Jiangsu brings together canal towns, classical gardens, historic Nanjing, and the lakeside city of Suzhou within an easy-to-navigate eastern region.",
        highlights: [
            ["Suzhou classical gardens", "Compact UNESCO-listed gardens such as the Humble Administrator's Garden show how water, rock, and architecture create intimate landscapes."],
            ["Nanjing", "Explore the Ming-era city wall, the Confucius Temple area, and museums that tell stories of several periods."],
            ["Zhouzhuang and other canal towns", "Traditional waterways, stone bridges, and old lanes offer a glimpse of Jiangnan town life."]
        ],
        season: "March to May and September to November are generally mild. Summer can be hot and rainy; winter is cool and damp.",
        transport: "Nanjing and Suzhou are well connected by high-speed rail and city transit. Regional trains and buses reach canal towns; check the last return service before a day trip.",
        tip: "Historic gardens and water towns are busiest on weekends and holidays. Visit early, reserve timed entry where offered, and keep an unhurried pace through narrow lanes."
    },
    {
        slug: "jiangxi", name: "Jiangxi", nativeName: "江西", type: "Province",
        overview: "Jiangxi is a rewarding mix of mountain scenery, porcelain heritage, old villages, and the broad waters of Poyang Lake.",
        highlights: [
            ["Mount Lushan", "A cool highland retreat with walking routes, historic villas, waterfalls, and broad views when weather is clear."],
            ["Jingdezhen", "A long-established center of porcelain making, with museums, working studios, and lively ceramics markets."],
            ["Wuyuan villages", "Rural settlements and fields known for traditional architecture and spring scenery; seasonal views vary by village and year."]
        ],
        season: "March to May and September to November are usually pleasant. Spring is green but rainy; summer can be hot and humid.",
        transport: "Nanchang and Jingdezhen have rail links, and high-speed services connect several cities. Check local shuttles and transfers for Lushan and Wuyuan village routes.",
        tip: "Wuyuan's spring flower season draws large crowds and varies with weather. For quieter visits, choose weekdays and confirm village transport before setting out."
    },
    {
        slug: "jilin", name: "Jilin", nativeName: "吉林", type: "Province",
        overview: "Jilin offers Changbai Mountain's volcanic landscapes, winter river mists, forests, and the broad boulevards of Changchun.",
        highlights: [
            ["Changbai Mountain", "A volcanic landscape and nature reserve known for Tianchi crater lake when visibility and access conditions allow."],
            ["Rime Island near Jilin City", "A winter river setting where frost can coat trees under the right weather conditions."],
            ["Changchun", "Visit the former imperial palace site and city museums for context on the region's modern history."]
        ],
        season: "June to September is popular for mountain hiking; December to February brings winter scenery and possible rime. Mountain access and visibility vary.",
        transport: "Changchun is the main rail and air gateway. High-speed rail reaches Jilin City; Changbai Mountain areas are farther away and may require seasonal buses or arranged transfers.",
        tip: "Changbai Mountain access, road conditions, and weather can change quickly. Check current park notices, keep a flexible itinerary, and prepare for cold even in warmer months."
    },
    {
        slug: "liaoning", name: "Liaoning", nativeName: "辽宁", type: "Province",
        overview: "Liaoning combines the port city of Dalian, Qing-era heritage in Shenyang, and rugged coastal landscapes along the Yellow Sea and Bohai Sea.",
        highlights: [
            ["Shenyang Imperial Palace", "A UNESCO-listed palace complex that predates the Forbidden City in Beijing and reflects early Qing history."],
            ["Dalian", "A coastal city of promenades, beaches, and distinctive early twentieth-century architecture."],
            ["Dandong and the Yalu River", "A border city with riverfront views and access to historic sites; follow local rules around border areas."]
        ],
        season: "May to October is best for coastal outings and comfortable city walks. Winter is cold, especially inland, while summer may bring humid weather.",
        transport: "Shenyang and Dalian are major rail and air gateways, with high-speed rail between them. Ferries and local connections vary by season; verify schedules before travel.",
        tip: "Allow separate time for Shenyang and the coast rather than rushing between them. Observe posted restrictions and avoid photographing sensitive border facilities."
    },
    {
        slug: "qinghai", name: "Qinghai", nativeName: "青海", type: "Province",
        overview: "Qinghai's high plateau landscapes include salt lakes, open grasslands, monasteries, and the vast waters of Qinghai Lake.",
        highlights: [
            ["Qinghai Lake", "A high-altitude lake ringed by open scenery and seasonal wildflowers. Conditions and access points vary around its long shoreline."],
            ["Chaka Salt Lake", "A high plateau salt lake known for reflective views when weather and water conditions cooperate."],
            ["Kumbum (Ta'er) Monastery", "An important Tibetan Buddhist monastery near Xining; visitors should follow site etiquette and photography rules."]
        ],
        season: "June to September is the most accessible period for many plateau routes, with wildflowers in early summer. Weather can turn cold and windy at any time.",
        transport: "Xining is the main air and rail gateway. Long-distance scenic routes generally require a driver, tour, or carefully planned bus connections.",
        tip: "Much of Qinghai is at high altitude. Take time to acclimatize in Xining, stay hydrated, avoid overexertion at first, and seek medical guidance if symptoms worsen."
    },
    {
        slug: "shaanxi", name: "Shaanxi", nativeName: "陕西", type: "Province",
        overview: "Shaanxi's ancient capital, city walls, imperial tombs, and mountain trails make it one of China's richest regions for exploring early history.",
        highlights: [
            ["Terracotta Army", "The life-size clay figures near Xi'an are part of the mausoleum complex of China's first emperor. Reserve through official channels and allow several hours."],
            ["Xi'an City Wall and historic center", "Walk or cycle the well-preserved wall, then explore the Bell Tower area and Muslim Quarter food streets respectfully."],
            ["Mount Hua (Huashan)", "A dramatic sacred mountain with steep trails and cable-car options; weather, fitness, and route closures matter."]
        ],
        season: "April to May and September to October are usually comfortable. Summer is hot; winter is cold and some mountain routes may be affected by conditions.",
        transport: "Xi'an is a major rail and air hub with metro service to many city sights. Use official shuttles for the Terracotta Army and check Mount Hua access and weather before travel.",
        tip: "The Terracotta Army is outside central Xi'an, so plan transport both ways. Mountain trails can be demanding; choose routes to match your experience and check current notices."
    },
    {
        slug: "shandong", name: "Shandong", nativeName: "山东", type: "Province",
        overview: "Shandong combines Confucian heritage, the sacred mountain of Tai, and the coastal character of Qingdao.",
        highlights: [
            ["Mount Tai", "A celebrated mountain with historic temples, stone inscriptions, and sunrise routes. There are several ways to ascend, each requiring planning."],
            ["Qufu", "The hometown of Confucius, with the Temple, Cemetery, and Kong Family Mansion forming a major heritage area."],
            ["Qingdao", "A coastal city known for its waterfront, historic architecture, and nearby Laoshan mountain scenery."]
        ],
        season: "April to May and September to October are comfortable for mountain and heritage visits. Summer suits the coast but can be humid and busy.",
        transport: "Jinan, Qingdao, and Qufu have high-speed rail connections. Local buses and shuttles link stations with heritage areas and Mount Tai trailheads.",
        tip: "Mount Tai's traditional stair route is long and strenuous. Consider fitness, weather, and descent options; reserve accommodation early if planning a sunrise ascent."
    },
    {
        slug: "shanxi", name: "Shanxi", nativeName: "山西", type: "Province",
        overview: "Shanxi is a treasure house of walled towns, wooden temples, Buddhist cave art, and highland landscapes in northern China.",
        highlights: [
            ["Pingyao Ancient City", "A remarkably preserved walled town with merchant courtyards, historic streets, and traditional rooftops."],
            ["Yungang Grottoes", "A major complex of Buddhist cave sculptures outside Datong, carved into sandstone cliffs."],
            ["Mount Wutai", "A sacred Buddhist mountain landscape with temples and monasteries spread across several valleys."]
        ],
        season: "April to October is generally the most comfortable for visiting. Summer is green but may be rainy; winter is cold, particularly in the mountains.",
        transport: "Taiyuan and Datong are the main rail gateways. High-speed connections serve some cities, while Pingyao and Mount Wutai require onward local transport.",
        tip: "The province's best-known sites are far apart. Build a route around one or two hubs, and check temple opening hours and mountain-area transport before departure."
    },
    {
        slug: "sichuan", name: "Sichuan", nativeName: "四川", type: "Province",
        overview: "Sichuan is known for Chengdu's relaxed street life and food, giant panda conservation, mountain landscapes, and highland nature reserves.",
        highlights: [
            ["Chengdu panda bases", "See giant pandas at conservation and research facilities. Morning visits are often better for activity; follow quiet-zone rules."],
            ["Leshan Giant Buddha and Mount Emei", "A monumental riverside Buddha and a nearby sacred mountain with temples, forest paths, and changing weather."],
            ["Jiuzhaigou Valley", "A highland reserve of clear lakes, waterfalls, and forest; access and seasonal conditions should be checked before booking."]
        ],
        season: "March to May and September to November are often comfortable in the basin. High-altitude destinations have shorter seasons and can be cold even in summer.",
        transport: "Chengdu is the main air and high-speed rail hub. Rail reaches Leshan and other cities; Jiuzhaigou and mountain destinations require extra travel time and local transfers.",
        tip: "Sichuan is large and altitude changes are significant. Do not combine distant nature reserves into a rushed itinerary; acclimatize when heading to higher elevations."
    },
    {
        slug: "taiwan", name: "Taiwan", nativeName: "台灣", type: "Province",
        overview: "Taiwan offers energetic cities, forested mountain routes, hot springs, and a varied food culture across a compact but geographically diverse island.",
        highlights: [
            ["Taipei", "Explore the National Palace Museum, historic neighborhoods, night markets, and the city's mountain-edge viewpoints."],
            ["Sun Moon Lake and Alishan", "Two popular central Taiwan landscapes, known respectively for a large mountain lake and forest railway scenery."],
            ["Taroko area", "A dramatic gorge landscape on the east coast. Trails and roads can be affected by earthquakes, storms, and repair work; verify current access before visiting."]
        ],
        season: "Autumn and spring are often comfortable, though local weather varies considerably. Summer is hot and typhoon-prone; winter is wetter in some northern and eastern areas.",
        transport: "Taipei, Taichung, Kaohsiung, and other cities connect by rail; high-speed rail runs along the west coast. Mountain and east-coast journeys need extra time and route checks.",
        tip: "Check current weather, earthquake, and road-closure notices, especially for mountain and east-coast routes. Follow local trail guidance and carry water."
    },
    {
        slug: "tianjin", name: "Tianjin", nativeName: "天津", type: "Municipality",
        overview: "Tianjin is a historic port city with riverfront promenades, European-influenced streetscapes, lively markets, and easy access from Beijing.",
        highlights: [
            ["Five Great Avenues", "A leafy district of historic residences and varied architectural styles, best explored at a relaxed walking pace."],
            ["Tianjin Ancient Culture Street", "A lively pedestrian area with traditional-style buildings, temples, craft shops, and local snacks."],
            ["Haihe River waterfront", "Walk the riverfront and bridges to see the city's changing skyline and port-city character."]
        ],
        season: "April to May and September to October are usually most pleasant for walking. Summer is hot; winter is cold and windy.",
        transport: "Tianjin is connected to Beijing by frequent high-speed trains and has its own metro and airport. Use local transit for central sights and check station choice when booking.",
        tip: "Tianjin makes an easy short city break, but older districts are best explored on foot. Wear comfortable shoes and leave time for the riverfront after visiting the historic lanes."
    },
    {
        slug: "tibet", name: "Tibet", nativeName: "西藏", type: "Autonomous region",
        overview: "Tibet is a high-altitude plateau of sacred sites, mountain horizons, and communities with distinct languages and traditions.",
        highlights: [
            ["Lhasa and the Potala Palace", "The region's historic center includes the Potala Palace, Jokhang Temple, and Barkhor area. Respect worshippers and follow visitor rules."],
            ["Yamdrok Lake", "A high-altitude lake southwest of Lhasa, reached by a mountain road with designated viewpoints."],
            ["Everest region", "High mountain scenery and remote settlements; access, permits, weather, and road conditions require careful planning."]
        ],
        season: "May to October is the most common travel window, though weather varies by elevation and route. Nights can be cold throughout the year.",
        transport: "Lhasa is reached by air and rail. Travel beyond the city involves long road journeys and advance arrangements; some routes have specific authorization requirements.",
        tip: "Altitude affects visitors differently. Acclimatize gradually and seek medical advice if unwell. Foreign travelers should verify current permit and guided-travel requirements with official sources and a licensed operator before booking."
    },
    {
        slug: "xinjiang", name: "Xinjiang", nativeName: "新疆", type: "Autonomous region",
        overview: "Xinjiang spans deserts, high mountains, grasslands, and historic oasis cities along old Silk Road routes; distances between destinations are considerable.",
        highlights: [
            ["Kashgar Old City", "A historic oasis-city district with markets, lanes, and a strong regional cultural identity. Visit respectfully and follow local rules."],
            ["Turpan", "An oasis basin known for historic sites, grape-growing areas, and striking desert-edge landscapes."],
            ["Tianshan and Tianchi", "Mountain scenery and a high lake near Urumqi, where weather and access can change quickly."]
        ],
        season: "May to October is often the most practical period for many routes. Summer is extremely hot in desert basins, while mountain areas can be cool; winter travel needs extra preparation.",
        transport: "Urumqi is the main air and rail hub. Flights and trains connect major cities, but road distances are long; plan substantial time for transfers and overnight stops.",
        tip: "Check current local travel, identification, and access requirements before departure. Respect local communities and religious practices, and do not assume road distances are short."
    },
    {
        slug: "yunnan", name: "Yunnan", nativeName: "云南", type: "Province",
        overview: "Yunnan is a richly varied southwest province of highland lakes, old towns, forests, tea regions, and many distinct ethnic communities.",
        highlights: [
            ["Dali and Erhai Lake", "A historic town and lakeside region framed by the Cangshan mountains, with villages and cycling routes around the water."],
            ["Lijiang Old Town", "A UNESCO-listed old town of canals and lanes near the Jade Dragon Snow Mountain area."],
            ["Stone Forest near Kunming", "A remarkable limestone landscape of tall rock formations and walking paths."]
        ],
        season: "March to May and September to November are often comfortable. Rainy season usually falls in summer; high-elevation areas can be cool year-round.",
        transport: "Kunming is the main air and high-speed rail hub, with rail connections to several regional cities. Rural and mountain destinations require longer transfers and careful routing.",
        tip: "Yunnan has significant altitude differences. Take time to acclimatize when moving to higher areas, and choose one corridor rather than trying to cover the whole province quickly."
    },
    {
        slug: "zhejiang", name: "Zhejiang", nativeName: "浙江", type: "Province",
        overview: "Zhejiang blends Hangzhou's lake and tea hills with canal towns, coastal islands, and the forested slopes of the Tiantai and Moganshan areas.",
        highlights: [
            ["West Lake, Hangzhou", "A celebrated city lake framed by causeways, gardens, temples, and tea-growing hills."],
            ["Wuzhen and Xitang", "Canal towns with stone bridges, waterways, and preserved lanes; expect crowds on weekends and holidays."],
            ["Moganshan", "A green mountain retreat with forest walks and historic villas, particularly pleasant in warmer months."]
        ],
        season: "March to May and September to November are generally comfortable. Summer is hot, humid, and rainy; winter is cool and damp.",
        transport: "Hangzhou is a major rail and air hub with convenient metro and intercity links. High-speed trains connect several cities; buses or local transfers reach smaller towns and mountains.",
        tip: "West Lake is easy to explore by walking, boat, or bicycle, but distances add up. Visit early or on weekdays for a quieter experience."
    },
    {
        slug: "shanghai", name: "Shanghai", nativeName: "上海", type: "Municipality",
        overview: "Shanghai is a fast-moving global city where historic lanes, waterfront views, contemporary art, and everyday neighborhood life meet.",
        highlights: [
            ["The Bund", "A riverside promenade with landmark historic buildings opposite the Pudong skyline."],
            ["Yu Garden and Old City", "A classical garden and surrounding lanes that offer a glimpse of historic Shanghai; check timed-entry rules."],
            ["French Concession", "Tree-lined streets, cafés, and residential architecture suited to a relaxed neighborhood walk."]
        ],
        season: "March to May and October to November are often pleasant. Summer is hot and humid, while winter is cool and damp.",
        transport: "Shanghai's metro is extensive, and its airports and rail stations connect to the wider region. Use transit for cross-city trips and check museum or garden reservations in advance.",
        tip: "The city is large: group sights by neighborhood to avoid spending the day in transit. Follow posted rules at museums and heritage sites, and keep a little time for a local lane or market."
    },
    {
        slug: "hong-kong", name: "Hong Kong", nativeName: "香港", type: "Special administrative region",
        overview: "Hong Kong combines a dense harbor city with islands, hiking trails, beaches, markets, and a distinctive food culture.",
        highlights: [
            ["Victoria Peak and the harbor", "Look across the city's skyline and harbor from the Peak area; visibility is weather dependent."],
            ["Star Ferry and Central", "A classic harbor crossing and an easy way to connect waterfront views with Central's historic and modern districts."],
            ["Lantau Island", "Explore the Tian Tan Buddha, Ngong Ping, fishing village of Tai O, and countryside trails."]
        ],
        season: "October to December is generally drier and comfortable; March and April can be mild but misty. Summer is hot, humid, and typhoon-prone.",
        transport: "The MTR, buses, trams, ferries, and airport rail make getting around straightforward. Check service alerts during severe weather and plan extra time for outlying islands.",
        tip: "Carry water for hikes and follow trail signs; urban heat can be intense. Check current entry requirements for your passport and itinerary before travel."
    },
    {
        slug: "macao", name: "Macao", nativeName: "澳門", type: "Special administrative region",
        overview: "Macao brings together Chinese and Portuguese heritage, compact historic neighborhoods, temples, waterfront promenades, and contemporary entertainment districts.",
        highlights: [
            ["Historic Centre of Macao", "A walkable collection of squares, churches, temples, and civic buildings reflecting centuries of cultural exchange."],
            ["A-Ma Temple", "A historic temple by the waterfront, associated with the city's maritime traditions."],
            ["Taipa and Coloane", "Explore old village lanes, local food, waterfront paths, and quieter green corners away from the busiest central areas."]
        ],
        season: "October to December is usually pleasant; March and April can be mild and humid. Summer is hot and typhoon conditions may disrupt transport.",
        transport: "Buses and taxis serve the peninsula and islands; ferry and bridge connections link Macao with nearby destinations. Check current border and transport arrangements for your route.",
        tip: "Wear comfortable shoes for the hilly lanes and historic paving. Be considerate at active temples, and confirm entry requirements and transport schedules before traveling."
    },
    {
        slug: "ningxia", name: "Ningxia", nativeName: "宁夏", type: "Autonomous region",
        overview: "Ningxia's Yellow River corridor, Helan Mountains, desert landscapes, and Hui cultural heritage create a compact but varied northwest itinerary.",
        highlights: [
            ["Yinchuan", "The regional capital is a base for museums, mosques, markets, and historic sites around the Yellow River plain."],
            ["Helan Mountains rock art", "Ancient carvings on mountain faces offer a window into the region's long human history."],
            ["Shapotou", "A desert and river landscape near Zhongwei with dunes, open views, and managed visitor activities."]
        ],
        season: "April to October is most practical for outdoor visits. Spring can be windy and dusty; summer is hot, while autumn is often milder.",
        transport: "Yinchuan is the main rail and air gateway. High-speed rail and buses connect key cities; arrange local transfers for mountain, rock-art, and desert sites.",
        tip: "Desert sun and wind are strong. Bring sun protection, water, and a light layer, and use designated paths and operators for activities on dunes."
    },
    {
        slug: "inner-mongolia", name: "Inner Mongolia", nativeName: "内蒙古", type: "Autonomous region",
        overview: "Inner Mongolia spans grasslands, deserts, forests, and historic cities, with long distances and distinct seasonal changes across its vast area.",
        highlights: [
            ["Hulunbuir grasslands", "Open pasture landscapes in the northeast, best experienced with a locally planned route and respect for working communities."],
            ["Hohhot", "The regional capital offers museums, temples, and a starting point for exploring nearby steppe and cultural sites."],
            ["Kubuqi Desert", "A desert landscape in the south-central region with visitor areas and guided outdoor activities."]
        ],
        season: "June to September is the main grassland season. Winters are long and very cold; spring can be windy, and weather varies sharply across the region.",
        transport: "Hohhot and other cities have airports and rail links, but many landscapes are remote. Use regional flights, trains, or pre-arranged road transport and allow generous travel time.",
        tip: "Confirm road and weather conditions before heading into remote areas. Respect local land use and customs, and use established guides for grassland or desert excursions."
    }
];

const bannerAssets = {
    anhui: {
        title: "Huangshan",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Huangshan_pic_4.jpg/1920px-Huangshan_pic_4.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Huangshan_pic_4.jpg",
        credit: "Chi King", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    },
    beijing: {
        title: "The Great Wall at Jinshanling",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling-edit.jpg/1920px-The_Great_Wall_of_China_at_Jinshanling-edit.jpg",
        file: "https://commons.wikimedia.org/wiki/File:The_Great_Wall_of_China_at_Jinshanling-edit.jpg",
        credit: "Severin.stalder", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
    },
    chongqing: {
        title: "Hongya Cave",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/202308_Hongya_Cave_at_night_from_Qiansimen_Bridge.jpg/1920px-202308_Hongya_Cave_at_night_from_Qiansimen_Bridge.jpg",
        file: "https://commons.wikimedia.org/wiki/File:202308_Hongya_Cave_at_night_from_Qiansimen_Bridge.jpg",
        credit: "Jonashtand", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    fujian: {
        title: "Fujian Tulou",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Tulou_from_Fujian_-_Aug_2022.jpg/1920px-Tulou_from_Fujian_-_Aug_2022.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Tulou_from_Fujian_-_Aug_2022.jpg",
        credit: "HGShg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    gansu: {
        title: "Mogao Caves",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Jiucenglou_of_Mogao_Caves.jpg/1920px-Jiucenglou_of_Mogao_Caves.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Jiucenglou_of_Mogao_Caves.jpg",
        credit: "慕尼黑啤酒", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
    },
    guangdong: {
        title: "Canton Tower, Guangzhou",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Canton_Tower_20241027.jpg/1920px-Canton_Tower_20241027.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Canton_Tower_20241027.jpg",
        credit: "Tim Wu", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    guangxi: {
        title: "The Li River",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/87318-Li-River.jpg/1920px-87318-Li-River.jpg",
        file: "https://commons.wikimedia.org/wiki/File:87318-Li-River.jpg",
        credit: "xiquinhosilva", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    },
    guizhou: {
        title: "Huangguoshu Waterfall",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/%E9%BB%84%E6%9E%9C%E6%A0%91%E7%80%91%E5%B8%83_2026-07-31_01.jpg/1920px-%E9%BB%84%E6%9E%9C%E6%A0%91%E7%80%91%E5%B8%83_2026-07-31_01.jpg",
        file: "https://commons.wikimedia.org/wiki/File:%E9%BB%84%E6%9E%9C%E6%A0%91%E7%80%91%E5%B8%83_2026-07-31_01.jpg",
        credit: "Kcx36", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    hainan: {
        title: "Phoenix Island, Sanya Bay",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Phoenix_Island%2C_Sanya_Bay_-_03.jpg/1920px-Phoenix_Island%2C_Sanya_Bay_-_03.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Phoenix_Island,_Sanya_Bay_-_03.jpg",
        credit: "Anna Frodesiak", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    hebei: {
        title: "Chengde Mountain Resort",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Chengde_Mountain_Resort_22944-Chengde_%2844830038471%29.jpg/1920px-Chengde_Mountain_Resort_22944-Chengde_%2844830038471%29.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Chengde_Mountain_Resort_22944-Chengde_(44830038471).jpg",
        credit: "xiquinhosilva", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    },
    heilongjiang: {
        title: "Harbin Ice Festival",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/63/Harbin_Ice_Festival.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Harbin_Ice_Festival.jpg",
        credit: "LiYan (original uploader)", license: "CC BY-SA 3.0", licenseUrl: "http://creativecommons.org/licenses/by-sa/3.0/"
    },
    henan: {
        title: "Longmen Grottoes",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/27427-Luoyang_%2849067744628%29.jpg/1920px-27427-Luoyang_%2849067744628%29.jpg",
        file: "https://commons.wikimedia.org/wiki/File:27427-Luoyang_(49067744628).jpg",
        credit: "xiquinhosilva", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    },
    hubei: {
        title: "Yellow Crane Tower",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/CN_-_Hubei_-_Wuhan_-_Kranichpagode.jpg/1920px-CN_-_Hubei_-_Wuhan_-_Kranichpagode.jpg",
        file: "https://commons.wikimedia.org/wiki/File:CN_-_Hubei_-_Wuhan_-_Kranichpagode.jpg",
        credit: "MonsieurRoi", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
    },
    hunan: {
        title: "Zhangjiajie National Forest Park",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/1_tianzishan_wulingyuan_zhangjiajie_2012.jpg/1920px-1_tianzishan_wulingyuan_zhangjiajie_2012.jpg",
        file: "https://commons.wikimedia.org/wiki/File:1_tianzishan_wulingyuan_zhangjiajie_2012.jpg",
        credit: "chensiyuan", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    jiangsu: {
        title: "Lingering Garden, Suzhou",
        image: "https://upload.wikimedia.org/wikipedia/commons/c/ce/20240203_Lingering_Garden_09.jpg",
        file: "https://commons.wikimedia.org/wiki/File:20240203_Lingering_Garden_09.jpg",
        credit: "Windmemories", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    jiangxi: {
        title: "Mount Lu",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/16137-Lushan_%2831834519847%29.jpg/1920px-16137-Lushan_%2831834519847%29.jpg",
        file: "https://commons.wikimedia.org/wiki/File:16137-Lushan_(31834519847).jpg",
        credit: "xiquinhosilva", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    },
    jilin: {
        title: "Tianchi Lake, Changbai Mountain",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Tianchi_Lake_of_Changbai_20130714.jpeg/1920px-Tianchi_Lake_of_Changbai_20130714.jpeg",
        file: "https://commons.wikimedia.org/wiki/File:Tianchi_Lake_of_Changbai_20130714.jpeg",
        credit: "颐园新居", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
    },
    liaoning: {
        title: "Mukden Palace, Shenyang",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Mukden_Palace_drone_view_5_%28cropped_%26_rotated%29.jpg/1920px-Mukden_Palace_drone_view_5_%28cropped_%26_rotated%29.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Mukden_Palace_drone_view_5_(cropped_%26_rotated).jpg",
        credit: "Techyan", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    qinghai: {
        title: "Qinghai Lake",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Qinghai_lake.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Qinghai_lake.jpg",
        credit: "NASA", license: "Public domain", licenseUrl: ""
    },
    shaanxi: {
        title: "The Terracotta Army",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/51714-Terracota-Army.jpg/1920px-51714-Terracota-Army.jpg",
        file: "https://commons.wikimedia.org/wiki/File:51714-Terracota-Army.jpg",
        credit: "xiquinhosilva", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    },
    shandong: {
        title: "Mount Tai",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/50304-Taishan_%2849055660366%29.jpg/1920px-50304-Taishan_%2849055660366%29.jpg",
        file: "https://commons.wikimedia.org/wiki/File:50304-Taishan_(49055660366).jpg",
        credit: "xiquinhosilva", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    },
    shanxi: {
        title: "Yungang Grottoes",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/61292-Yungang-Grottoes_%2828498548881%29.jpg/1920px-61292-Yungang-Grottoes_%2828498548881%29.jpg",
        file: "https://commons.wikimedia.org/wiki/File:61292-Yungang-Grottoes_(28498548881).jpg",
        credit: "xiquinhosilva", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    },
    sichuan: {
        title: "Chengdu Giant Panda Base",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Chengdu_Research_Base_Eingang.jpg/1920px-Chengdu_Research_Base_Eingang.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Chengdu_Research_Base_Eingang.jpg",
        credit: "Kreisverkehrsampel", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
    },
    taiwan: {
        title: "Sun Moon Lake",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Sun_Moon_Lake%2C_Taiwan_20230202.jpg/1920px-Sun_Moon_Lake%2C_Taiwan_20230202.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Sun_Moon_Lake,_Taiwan_20230202.jpg",
        credit: "Ken Marshall", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    },
    tianjin: {
        title: "Tianjin Eye",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/%E5%A4%A9%E6%B4%A5%E4%B9%8B%E7%9C%BC%E5%8C%971.jpg/1920px-%E5%A4%A9%E6%B4%A5%E4%B9%8B%E7%9C%BC%E5%8C%971.jpg",
        file: "https://commons.wikimedia.org/wiki/File:%E5%A4%A9%E6%B4%A5%E4%B9%8B%E7%9C%BC%E5%8C%971.jpg",
        credit: "KangTyngrwey", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    tibet: {
        title: "Potala Palace",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Potala.jpg/1920px-Potala.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Potala.jpg",
        credit: "Ondřej Žváček", license: "CC BY 2.5", licenseUrl: "https://creativecommons.org/licenses/by/2.5"
    },
    xinjiang: {
        title: "Id Kah Mosque, Kashgar",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/H%C3%ABytgah_Mosque%2C_Kashi_%2820230923100109%29.jpg/1920px-H%C3%ABytgah_Mosque%2C_Kashi_%2820230923100109%29.jpg",
        file: "https://commons.wikimedia.org/wiki/File:H%C3%ABytgah_Mosque,_Kashi_(20230923100109).jpg",
        credit: "N509FZ", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    yunnan: {
        title: "Lijiang Old Town",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Lijiang_-_panoramio_%286%29.jpg/1920px-Lijiang_-_panoramio_%286%29.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Lijiang_-_panoramio_(6).jpg",
        credit: "Pavel Špindler", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0"
    },
    zhejiang: {
        title: "West Lake, Hangzhou",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/West_Lake%2C_Hangzhou_2025.jpg/1920px-West_Lake%2C_Hangzhou_2025.jpg",
        file: "https://commons.wikimedia.org/wiki/File:West_Lake,_Hangzhou_2025.jpg",
        credit: "Takashishin", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0"
    },
    shanghai: {
        title: "The Bund, Shanghai",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/The_Bund_2.jpg/1920px-The_Bund_2.jpg",
        file: "https://commons.wikimedia.org/wiki/File:The_Bund_2.jpg",
        credit: "钉钉", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "hong-kong": {
        title: "Victoria Harbour",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Victoria_Harbour_skyscrapers.jpg/1920px-Victoria_Harbour_skyscrapers.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Victoria_Harbour_skyscrapers.jpg",
        credit: "Wilfredo Rodríguez", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    macao: {
        title: "Ruins of St. Paul's, Macao",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Ru%C3%ADnas_de_S._Paulo.jpg/1920px-Ru%C3%ADnas_de_S._Paulo.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Ru%C3%ADnas_de_S._Paulo.jpg",
        credit: "K.Y.K.Z.K.", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    ningxia: {
        title: "Shapotou",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Shapotou_desert_area_%2820171005173240%29.jpg/1920px-Shapotou_desert_area_%2820171005173240%29.jpg",
        file: "https://commons.wikimedia.org/wiki/File:Shapotou_desert_area_(20171005173240).jpg",
        credit: "N509FZ", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "inner-mongolia": {
        title: "Hulunbuir Grassland",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/60/%E5%91%BC%E4%BC%A6%E8%B4%9D%E5%B0%94_%E5%93%88%E5%85%8B_-_panoramio.jpg",
        file: "https://commons.wikimedia.org/wiki/File:%E5%91%BC%E4%BC%A6%E8%B4%9D%E5%B0%94_%E5%93%88%E5%85%8B_-_panoramio.jpg",
        credit: "大漠1208", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0"
    }
};

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
}[character]));

const attachMobileMenu = () => {
    const menuButton = document.querySelector(".menu-button");
    const mainNav = document.querySelector(".main-nav");

    menuButton?.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    mainNav?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            menuButton?.setAttribute("aria-expanded", "false");
            menuButton?.setAttribute("aria-label", "Open navigation");
        });
    });
};

const regionGrid = document.querySelector("#region-grid");

if (regionGrid) {
    const searchInput = document.querySelector("#region-search");
    const resultCount = document.querySelector("#result-count");
    const noResults = document.querySelector("#no-results");
    const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
    let activeFilter = "all";

    const renderRegions = () => {
        const searchTerm = searchInput.value.trim().toLocaleLowerCase();
        const visibleRegions = regions.filter((region) => {
            const matchesType = activeFilter === "all" || region.type === activeFilter;
            const searchable = `${region.name} ${region.type} ${region.overview}`.toLocaleLowerCase();
            return matchesType && searchable.includes(searchTerm);
        });

        regionGrid.innerHTML = visibleRegions.map((region) => {
            const index = String(regions.indexOf(region) + 1).padStart(2, "0");
            return `
                <a class="region-card" href="${escapeHtml(region.slug)}.html">
                    <span class="card-top">
                        <span class="region-type">${escapeHtml(region.type)}</span>
                        <span class="card-index">${index}</span>
                    </span>
                    <div class="card-bottom">
                        <div>
                            <h3>${escapeHtml(region.name)}</h3>
                            <p>${escapeHtml(region.overview)}</p>
                        </div>
                        <span class="card-arrow" aria-hidden="true">↗</span>
                    </div>
                </a>`;
        }).join("");

        resultCount.textContent = `Showing ${visibleRegions.length} of ${regions.length} region guides`;
        noResults.hidden = visibleRegions.length > 0;
    };

    searchInput.addEventListener("input", renderRegions);
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter;
            filterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle("active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });
            renderRegions();
        });
    });

    renderRegions();
    attachMobileMenu();
} else {
    const app = document.querySelector("#site-app");
    const region = regions.find((item) => item.slug === document.body.dataset.region);

    if (app && region) {
        const currentIndex = regions.indexOf(region);
        const previousRegion = regions[(currentIndex - 1 + regions.length) % regions.length];
        const nextRegion = regions[(currentIndex + 1) % regions.length];
        const banner = bannerAssets[region.slug];
        const bannerImage = banner.image.replace("https://thumb.wikimedia.org/", "https://upload.wikimedia.org/");
        document.title = `${region.name} Travel Guide | China Wonders`;
        document.querySelector('meta[name="description"]')?.setAttribute(
            "content",
            `Travel guide to ${region.name}: famous places, best seasons, transport pointers, and local travel tips.`
        );

        const highlights = region.highlights.map(([name, description], index) => `
            <article class="highlight-card">
                <div class="highlight-photo">
                    <img class="highlight-image" alt="${escapeHtml(name)}" hidden loading="lazy">
                    <span class="highlight-image-status" role="status">Finding a matching photo…</span>
                </div>
                <span class="highlight-number">${String(index + 1).padStart(2, "0")}</span>
                <h3>${escapeHtml(name)}</h3>
                <p>${escapeHtml(description)}</p>
                <p class="highlight-credit" hidden></p>
            </article>`).join("");

        const loadHighlightImages = () => {
            const queryOverrides = {
                "chongqing:Central riverfront": "Hongya Cave Chongqing",
                "beijing:Temple of Heaven and the hutongs": "Temple of Heaven Beijing"
            };
            const ignoredTitleWords = new Set([
                "ancient", "area", "and", "at", "bay", "city", "center", "central", "historic",
                "island", "lake", "mountain", "mountains", "near", "old", "of", "region", "the",
                "town", "towns", "valley", "village", "waterfront", "china", "beijing", "chongqing"
            ]);

            document.querySelectorAll(".highlight-card").forEach((card, index) => {
                const [attraction] = region.highlights[index];
                const image = card.querySelector(".highlight-image");
                const status = card.querySelector(".highlight-image-status");
                const credit = card.querySelector(".highlight-credit");
                const searchOverride = queryOverrides[`${region.slug}:${attraction}`];
                const query = searchOverride || `${attraction} ${region.name} China`;
                const regionWords = region.name.toLowerCase().split(/\s+/);
                const attractionWords = ((searchOverride || attraction).normalize("NFKD").match(/[a-z0-9]+/gi) || [])
                    .map((word) => word.toLowerCase())
                    .filter((word) => word.length > 3
                        && !ignoredTitleWords.has(word)
                        && (!searchOverride || !regionWords.includes(word)));

                const params = new URLSearchParams({
                    action: "query",
                    generator: "search",
                    gsrsearch: query,
                    gsrnamespace: "6",
                    gsrlimit: "5",
                    prop: "imageinfo",
                    iiprop: "url|extmetadata",
                    iiurlwidth: "900",
                    format: "json",
                    origin: "*"
                });

                const fetchImageResults = async (attempt = 0) => {
                    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
                    if (!response.ok) throw new Error(`Image search failed: ${response.status}`);
                    const data = await response.json();
                    if (data.error?.code === "cirrussearch-too-busy-error" && attempt < 2) {
                        await new Promise((resolve) => setTimeout(resolve, 750 * (attempt + 1)));
                        return fetchImageResults(attempt + 1);
                    }
                    if (data.error) throw new Error(data.error.info || "Image search failed");
                    return data;
                };

                fetchImageResults()
                    .then((data) => {
                        const pages = data?.query?.pages;
                        const match = pages && Object.values(pages)
                            .map((page) => {
                                const title = page.title.normalize("NFKD").toLowerCase();
                                const titleMatches = attractionWords.filter((word) => title.includes(word)).length;
                                return { page, titleMatches };
                            })
                            .filter(({ titleMatches }) => titleMatches > 0)
                            .sort((first, second) => second.titleMatches - first.titleMatches)[0]?.page;
                        const imageInfo = match?.imageinfo?.[0];
                        if (!imageInfo?.thumburl || !imageInfo.descriptionurl) {
                            status.textContent = "No matching photo could be verified.";
                            return;
                        }

                        image.addEventListener("load", () => {
                            status.hidden = true;
                            image.hidden = false;
                        }, { once: true });
                        image.addEventListener("error", () => {
                            image.hidden = true;
                            status.textContent = "The matching photo could not be loaded.";
                        }, { once: true });
                        image.hidden = false;
                        image.src = imageInfo.thumburl;

                        const fileLink = document.createElement("a");
                        fileLink.href = imageInfo.descriptionurl;
                        fileLink.target = "_blank";
                        fileLink.rel = "noopener noreferrer";
                        fileLink.textContent = "Wikimedia Commons photo";

                        const attribution = imageInfo.extmetadata?.Artist?.value
                            ?.replace(/<[^>]*>/g, "")
                            .trim();
                        const licenseName = imageInfo.extmetadata?.LicenseShortName?.value;
                        const licenseUrl = imageInfo.extmetadata?.LicenseUrl?.value;
                        credit.append("Photo: ", fileLink);
                        if (attribution) credit.append(` · ${attribution}`);
                        if (licenseName) {
                            credit.append(" · ");
                            if (licenseUrl) {
                                const licenseLink = document.createElement("a");
                                licenseLink.href = licenseUrl;
                                licenseLink.target = "_blank";
                                licenseLink.rel = "noopener noreferrer";
                                licenseLink.textContent = licenseName;
                                credit.append(licenseLink);
                            } else {
                                credit.append(licenseName);
                            }
                        }
                        credit.hidden = false;
                    })
                    .catch((error) => {
                        status.textContent = "A matching photo is temporarily unavailable.";
                        console.error(`Could not load photo for ${attraction} in ${region.name}.`, error);
                    });
            });
        };

        app.innerHTML = `
            <header class="site-header detail-header">
                <a class="brand" href="../index.html" aria-label="China Wonders homepage">
                    <span class="brand-mark" aria-hidden="true">中</span>
                    <span>China<span class="brand-light">Wonders</span></span>
                </a>
                <nav class="main-nav" aria-label="Main navigation">
                    <a href="index.html">All regions</a>
                    <a href="../index.html#wonders">Featured wonders</a>
                    <a href="../index.html#guide">Travel guide</a>
                </nav>
                <button class="menu-button" type="button" aria-label="Open navigation" aria-expanded="false">
                    <span></span><span></span><span></span>
                </button>
            </header>
            <main>
                <section class="detail-hero">
                    <img class="detail-banner-image" src="${escapeHtml(bannerImage)}" alt="${escapeHtml(banner.title)} in ${escapeHtml(region.name)}" fetchpriority="high">
                    <div class="detail-copy">
                        <p class="breadcrumbs"><a href="../index.html">Home</a> / <a href="index.html">All regions</a> / ${escapeHtml(region.name)}</p>
                        <span class="detail-type">${escapeHtml(region.type)} · China</span>
                        <h1>${escapeHtml(region.name)}</h1>
                        <p class="detail-summary">${escapeHtml(region.overview)}</p>
                    </div>
                    <div class="detail-emblem" lang="zh">${escapeHtml(region.nativeName)}</div>
                    <p class="banner-credit">
                        Photo: <a href="${escapeHtml(banner.file)}" target="_blank" rel="noopener noreferrer">${escapeHtml(banner.credit)}</a>
                        / Wikimedia Commons ·
                        ${banner.licenseUrl
        ? `<a href="${escapeHtml(banner.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(banner.license)}</a>`
        : escapeHtml(banner.license)}
                    </p>
                </section>
                <section class="detail-content">
                    <div class="detail-intro">
                        <div>
                            <p class="eyebrow">Places to begin</p>
                            <h2>Famous sights &amp; experiences</h2>
                        </div>
                        <p>These well-known places are starting points for exploring ${escapeHtml(region.name)}. Opening arrangements, access, and conditions can change, so confirm details before you set out.</p>
                    </div>
                    <div class="highlight-grid">${highlights}</div>
                    <section class="visit-section" id="visit" aria-labelledby="visit-heading">
                        <div class="visit-heading">
                            <p class="eyebrow">Plan your visit</p>
                            <h2 id="visit-heading">A few useful notes.</h2>
                        </div>
                        <article class="visit-card">
                            <h3>When to go</h3>
                            <p>${escapeHtml(region.season)}</p>
                        </article>
                        <article class="visit-card">
                            <h3>Getting around</h3>
                            <p>${escapeHtml(region.transport)}</p>
                        </article>
                    </section>
                    <aside class="local-tip">
                        <span class="tip-mark" aria-hidden="true">i</span>
                        <p><strong>Local travel tip</strong><br>${escapeHtml(region.tip)}</p>
                    </aside>
                    <p class="detail-disclaimer">This is an introductory guide, not a live service update. Confirm current entry, reservation, weather, health, safety, and transport information with official local sources. Respect local communities, cultural practices, and site rules.</p>
                </section>
            </main>
            <footer class="site-footer detail-footer">
                <a class="brand" href="../index.html"><span class="brand-mark" aria-hidden="true">中</span><span>China<span class="brand-light">Wonders</span></span></a>
                <p>Discover thoughtfully. Travel respectfully.</p>
                <div class="footer-nav">
                    <a href="${escapeHtml(previousRegion.slug)}.html">← ${escapeHtml(previousRegion.name)}</a>
                    <a href="index.html">All regions</a>
                    <a href="${escapeHtml(nextRegion.slug)}.html">${escapeHtml(nextRegion.name)} →</a>
                </div>
            </footer>`;

        attachMobileMenu();
        loadHighlightImages();
    } else if (app) {
        app.innerHTML = '<main class="loading" role="status">This region guide could not be found. <a href="index.html">Browse all regions</a>.</main>';
    }
}
