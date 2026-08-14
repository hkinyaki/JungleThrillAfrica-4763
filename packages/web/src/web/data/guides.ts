// Cornerstone SEO content. Long-form guides that target high-intent search
// queries and link internally to journeys and destinations.

export interface GuideSection {
  heading: string;
  // Each paragraph is a string. Render as <p>.
  paragraphs: string[];
  // Optional bullet list rendered after the paragraphs.
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string; // SEO title / H1
  metaTitle: string; // <title>
  metaDescription: string;
  excerpt: string; // card + intro
  heroImage: string;
  readTime: string; // e.g. "8 min read"
  updated: string; // ISO date
  intro: string;
  sections: GuideSection[];
  // Optional FAQs — rendered on the page and emitted as FAQPage schema.
  faqs?: { q: string; a: string }[];
  // Internal links shown at the foot of the article.
  relatedJourneys: string[]; // journey slugs
  relatedDestinations: string[]; // destination slugs
}

export const guides: Guide[] = [
  {
    slug: "best-time-to-visit-serengeti",
    title: "Best Time to Visit the Serengeti & See the Great Migration",
    metaTitle:
      "Best Time to Visit the Serengeti — Great Migration Month-by-Month",
    metaDescription:
      "When is the best time to visit the Serengeti? A month-by-month guide to the Great Migration, river crossings, calving season and the dry-season game viewing — from a guide who lives in Tanzania.",
    excerpt:
      "A month-by-month guide to the Serengeti and the Great Migration — when to catch the river crossings, the calving, and the quiet beautiful corners in between.",
    heroImage: "/images/serengeti.webp",
    readTime: "9 min read",
    updated: "2026-01-15",
    intro:
      "The honest answer is that there is no single best time to visit the Serengeti — only the best time for what you most want to see. The Great Migration moves through the ecosystem all year round, so the question is really where the herds are and what kind of experience you're after. Here's how I think about it after years of watching the seasons turn from camp.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "If you want the easiest game viewing and the dramatic Mara River crossings, come between late June and October. This is the dry season — animals gather around shrinking water sources, the grass is short, and the famous crossings of the northern Serengeti happen from roughly July to September.",
          "If you'd rather see thousands of newborn animals and have the plains largely to yourself, come between late January and March, when the wildebeest calve on the short-grass plains of the southern Serengeti.",
        ],
      },
      {
        heading: "January to March — calving season",
        paragraphs: [
          "The herds are concentrated on the southern short-grass plains around Ndutu. In a roughly three-week window — usually February — around half a million calves are born. It is one of the great wildlife spectacles on earth, and with so many vulnerable young animals, predator action is intense.",
          "This is green season: lush landscapes, dramatic skies, fewer vehicles and lower prices. A wonderful time for photographers and anyone who wants the Serengeti without the crowds.",
        ],
      },
      {
        heading: "April to May — the green low season",
        paragraphs: [
          "These are the long rains. Some camps close, the roads can be tricky, and game viewing takes more patience as the grass grows tall. But the bush is at its most beautiful and you'll often have sightings entirely to yourself, at the lowest prices of the year. For a certain kind of traveller, this is a secret season.",
        ],
      },
      {
        heading: "June to October — dry season and the crossings",
        paragraphs: [
          "This is the classic safari window. As the land dries out, wildlife concentrates and is far easier to find. The migration pushes north, and from July the herds begin their nerve-wracking crossings of the Mara River in the northern Serengeti — crocodiles waiting below, predators on the banks.",
          "It's the most popular time to visit, so the best camps book out a year or more ahead. If river crossings are your dream, plan early.",
        ],
      },
      {
        heading: "November to December — the short rains",
        paragraphs: [
          "Brief afternoon showers green the plains again and the herds begin moving back south. It's a lovely shoulder season — fresh landscapes, good value, and the build-up to calving. December's festive period is busier, but the rest of these months are quietly excellent.",
        ],
      },
      {
        heading: "My advice",
        paragraphs: [
          "Don't choose your dates by the calendar alone. Tell me what matters most to you — crossings, calving, solitude, photography, budget — and I'll match it to the right region and the right camps, because where you stay matters as much as when you come. The migration is a moving target, and the whole point of planning with someone on the ground is that we follow it rather than guess.",
        ],
      },
    ],
    relatedJourneys: ["see-it-all", "through-your-lens", "your-first-time"],
    relatedDestinations: ["serengeti", "ngorongoro"],
  },
  {
    slug: "tanzania-safari-cost",
    title: "How Much Does a Tanzania Safari Cost? A Real Breakdown",
    metaTitle: "How Much Does a Tanzania Safari Cost? Honest 2026 Price Guide",
    metaDescription:
      "A clear, honest breakdown of Tanzania safari costs — what drives the price, what's included, and how to get the best value. Written by a Tanzania-based safari planner.",
    excerpt:
      "What a Tanzania safari really costs, what drives the price up and down, and how to get genuine value — explained without the sales pitch.",
    heroImage: "/images/tarangire.webp",
    readTime: "8 min read",
    updated: "2026-01-20",
    intro:
      "It's the first question almost everyone asks, and the honest answer is: it depends — but let me make that useful rather than annoying. A tailor-made Tanzania safari with me typically runs from around $11,000 to $26,000 per person, with longer grand journeys reaching higher. Here's exactly what moves the number, so you can decide where your money is best spent.",
    sections: [
      {
        heading: "What you're actually paying for",
        paragraphs: [
          "A safari price is built from a few big blocks: park and conservation fees, accommodation, your private vehicle and guide, internal flights and transfers, and meals. Tanzania's park fees alone are significant — the government charges per person per day to enter the Serengeti and Ngorongoro — and these are non-negotiable, identical whether you stay in a simple camp or a five-star lodge.",
        ],
      },
      {
        heading: "The biggest lever: where you sleep",
        paragraphs: [
          "Accommodation is where the range really opens up. A comfortable, characterful camp might be $800–$1,200 per person per night. A renowned luxury camp in a prime migration location can be $1,500–$3,500 or more. The wildlife outside your tent is often identical — what you're paying for is design, service, exclusivity and location.",
        ],
        bullets: [
          "Mid-range, great value: characterful tented camps and lodges",
          "Premium: design-led camps in prime positions",
          "Ultra-luxury: private, exclusive-use and fly-camping experiences",
        ],
      },
      {
        heading: "Season matters",
        paragraphs: [
          "The same trip can cost noticeably less in the green season (November to March, excluding the festive peak) than in the dry-season high of July to October. If your dates are flexible, shifting by a few weeks can buy you a much better camp for the same money.",
        ],
      },
      {
        heading: "Length and pace",
        paragraphs: [
          "Internal flights between parks save time but add cost; long road transfers save money but spend your days. A focused 5–7 day trip concentrates your budget; a 10–14 day journey across multiple parks and a Zanzibar finish naturally costs more but delivers a far richer experience.",
        ],
      },
      {
        heading: "What's usually included — and what isn't",
        paragraphs: [
          "My journeys include all park fees, accommodation, a private 4x4 and guide, listed activities, internal flights and transfers as per the itinerary, and full board on safari. International flights, your visa, travel insurance, premium drinks and tips are typically extra.",
        ],
      },
      {
        heading: "Getting real value",
        paragraphs: [
          "Value isn't the lowest price — it's spending on the things that change your trip and saving on the things that don't. Because I plan personally and book direct with camps I know, I can steer your budget toward the moments that matter. Tell me your number and I'll tell you, honestly, what it can buy.",
        ],
      },
    ],
    relatedJourneys: ["your-first-time", "room-to-breathe", "see-it-all"],
    relatedDestinations: ["serengeti", "tarangire", "ruaha"],
  },
  {
    slug: "tanzania-honeymoon-safari",
    title: "The Perfect Tanzania Honeymoon Safari",
    metaTitle: "Tanzania Honeymoon Safari — How to Plan the Perfect Trip",
    metaDescription:
      "How to plan a Tanzania honeymoon safari — the best parks, when to go, and how to combine the Serengeti with the beaches of Zanzibar for a romantic safari-and-beach honeymoon.",
    excerpt:
      "How to combine wide-open wilderness with the turquoise coast of Zanzibar for a honeymoon you'll be telling each other about for years.",
    heroImage: "/images/honeymoon.webp",
    readTime: "7 min read",
    updated: "2026-01-25",
    intro:
      "A honeymoon safari is, to my mind, one of the most romantic trips two people can take — wild mornings, golden sunsets, and the kind of shared wonder that bonds you long after you're home. Here's how I help couples shape theirs.",
    sections: [
      {
        heading: "Safari first, beach second",
        paragraphs: [
          "The classic honeymoon shape is a few days on safari followed by a few days on the coast — the adventure and the unwinding. I usually suggest beginning in the parks, when you're full of energy and excitement, and finishing on Zanzibar's white sand when you're ready to slow right down.",
        ],
      },
      {
        heading: "Where to go",
        paragraphs: [
          "For a first honeymoon safari, the northern circuit is hard to beat: the Ngorongoro Crater for a guaranteed wildlife morning, and the Serengeti for those endless, cinematic plains. Both offer intimate, beautifully designed camps perfect for two. Then it's a short flight to Zanzibar for the beach.",
        ],
      },
      {
        heading: "The romantic touches",
        paragraphs: [
          "This is where planning with someone on the ground pays off. Private sundowners on a quiet kopje, a candlelit dinner under the stars, a bush breakfast just for the two of you, a room with a view over the plains — these are the moments I build in. Tell me you're celebrating and I'll make sure the camps know it too.",
        ],
      },
      {
        heading: "When to go",
        paragraphs: [
          "The dry season (June to October) gives you reliable sunshine and superb game viewing, ideal if your beach days matter. The green season is lush, quieter and better value, with the bonus of the calving on the southern plains. Zanzibar is lovely most of the year, with the long rains of April–May being the main exception.",
        ],
      },
      {
        heading: "How long",
        paragraphs: [
          "Ten to fourteen days is the sweet spot — enough for three to four nights on safari and three to five on the coast without rushing. If you're short on time, even a five-night safari with a couple of beach nights makes a wonderful escape.",
        ],
      },
    ],
    relatedJourneys: ["two-of-us-finally-alone", "still-wild-about-you", "find-your-quiet"],
    relatedDestinations: ["serengeti", "ngorongoro", "zanzibar"],
  },
  {
    slug: "first-time-safari-guide",
    title: "A First-Time Safari Guide to Tanzania",
    metaTitle: "First-Time Tanzania Safari Guide — Everything You Need to Know",
    metaDescription:
      "Planning your first Tanzania safari? A friendly first-timer's guide covering when to go, what to pack, how it works, costs, health and what a day on safari is really like.",
    excerpt:
      "Everything a first-timer needs to know — how a safari actually works, what to pack, when to go, and what a day in the bush really feels like.",
    heroImage: "/images/hero-sunset.webp",
    readTime: "10 min read",
    updated: "2026-01-30",
    intro:
      "If you've never been on safari before, the whole thing can feel a little mysterious. It needn't. Here's the plain-English guide I wish every first-timer had before their trip — what to expect, what to bring, and how to make the most of it.",
    sections: [
      {
        heading: "What a day on safari is actually like",
        paragraphs: [
          "Days start early — often before sunrise, because that's when the animals are most active and the light is loveliest. You'll head out in an open 4x4 with your guide, return to camp for a leisurely brunch and rest through the heat of the day, then head out again in the afternoon for a sundowner as the sky turns gold. Evenings are slow: dinner under the stars, the sounds of the bush, early to bed.",
        ],
      },
      {
        heading: "When to go",
        paragraphs: [
          "For a first trip, the dry season (June to October) is the safest bet: easy game viewing, comfortable weather, and the Great Migration in full flow. The green season (November to March) is greener, quieter and better value, with the calving as its highlight. Either is wonderful — it depends on what you want to see.",
        ],
      },
      {
        heading: "What to pack",
        paragraphs: [
          "Less than you think. Soft, neutral-coloured clothing in layers (mornings are cold, middays hot), a good hat, sunglasses, sunscreen, insect repellent, and a decent pair of binoculars. Internal flights have strict luggage limits, so a soft duffel bag is essential. I send every traveller a detailed packing list once we start planning.",
        ],
        bullets: [
          "Neutral, layerable clothing (avoid bright white and dark blue)",
          "Hat, sunglasses, high-factor sunscreen and repellent",
          "Binoculars and a camera with a zoom lens",
          "A soft duffel bag — not a hard suitcase",
        ],
      },
      {
        heading: "Health and safety",
        paragraphs: [
          "Speak to a travel clinic about malaria prophylaxis and routine vaccinations; a yellow fever certificate is required if you're arriving from a risk country. Tanzania is a stable, welcoming destination, and you'll always be in expert hands with licensed guides and vetted camps. Travel insurance is essential — never skip it.",
        ],
      },
      {
        heading: "Getting there and around",
        paragraphs: [
          "Most northern-circuit safaris begin at Kilimanjaro International Airport. From there you'll travel by road or light aircraft between parks. I handle every transfer and flight so you never have to worry about logistics — you just turn up and enjoy it.",
        ],
      },
      {
        heading: "The single best piece of advice",
        paragraphs: [
          "Don't over-pack your itinerary. The temptation is to cram in as many parks as possible, but the magic of safari is in slowing down — sitting with a pride of lions for an hour, watching elephants at a waterhole, doing nothing but looking. Fewer parks, more time, better camps. That's the trip people come home raving about.",
        ],
      },
    ],
    relatedJourneys: ["your-first-time", "the-whole-crew", "room-to-breathe"],
    relatedDestinations: ["serengeti", "ngorongoro", "tarangire"],
  },
  {
    slug: "great-migration-river-crossings",
    title: "The Great Migration: Where and When to See the River Crossings",
    metaTitle:
      "Great Migration River Crossings — Where & When to See Them (2026)",
    metaDescription:
      "Where and when to see the Great Migration river crossings in Tanzania. How the Mara River crossings work, the best months and regions, and how many days you need.",
    excerpt:
      "The crossings are the most unpredictable, heart-in-your-throat spectacle in Africa. Here's how they actually work — and how to give yourself the best chance of witnessing one.",
    heroImage: "/images/wildlife.webp",
    readTime: "11 min read",
    updated: "2026-07-03",
    intro:
      "Almost everyone who writes to me about the Great Migration is really asking about one thing: the river crossings. Thousands of wildebeest massing on a bank, hesitating, and then pouring into crocodile-filled water in a wall of dust and noise. It is the single most requested sighting in Tanzania — and the one I'm most careful about setting expectations for. Nothing about it runs to a timetable. Here's the honest picture of where the crossings happen, when to come, and how to plan a trip that gives you a real chance.",
    sections: [
      {
        heading: "What the migration actually is",
        paragraphs: [
          "Around two million wildebeest, zebra and gazelle move in a continuous, roughly clockwise loop through the Serengeti–Mara ecosystem, following the rain and the fresh grass it brings. It never stops and it never truly begins — the herds are always somewhere in the circuit. What changes through the year is which part of the ecosystem they're in, and that's what determines where you need to be.",
          "The famous river crossings are one dramatic chapter of that loop: the moment the herds meet the Mara River on their push north, and again when they return south. The rest of the year the migration is no less impressive — just less cinematic in that specific way.",
        ],
      },
      {
        heading: "Where the crossings happen",
        paragraphs: [
          "The crossings you've seen in documentaries happen on the Mara River, in the far northern Serengeti near the Kenyan border. This is the region you must be staying in if crossings are your priority — not the central or southern Serengeti, which are wonderful for other reasons but hundreds of kilometres from the river.",
          "There are also smaller, less-publicised crossings of the Grumeti River as the herds move through the western corridor earlier in the year. These are quieter and far less crowded, though less reliable.",
        ],
        bullets: [
          "Northern Serengeti (Mara River) — the main crossings, roughly July to October",
          "Western corridor (Grumeti River) — smaller crossings, roughly May to July",
          "Southern plains (Ndutu area) — no crossings, but the calving spectacle in February",
        ],
      },
      {
        heading: "When to come — month by month",
        paragraphs: [
          "If crossings are the goal, the window is essentially July through October, with August and September the most consistent. Here's how the year tends to unfold, with the caveat that the herds answer to the rain and not to calendars.",
        ],
        bullets: [
          "February — calving on the southern short-grass plains. No crossings, but extraordinary predator action.",
          "April to May — the herds drift north-west through the central Serengeti. Long rains, green and quiet.",
          "May to July — the western corridor and the Grumeti River. Early, smaller crossings become possible.",
          "July to September — peak Mara River crossings in the northern Serengeti. The classic window.",
          "October — herds begin drifting back south. Crossings still possible, with fewer vehicles around.",
          "November to December — short rains, herds returning to the southern plains. Lovely value season.",
        ],
      },
      {
        heading: "The honest truth about timing",
        paragraphs: [
          "No one can guarantee you a crossing. I want to be direct about that, because plenty of marketing implies otherwise. The herds can stand on the bank for three days without moving, then cross at dawn when nobody expected it. They can cross in a trickle or in a flood of thousands. It depends on the rain, the grass, the river level and something like collective nerve.",
          "What good planning does is stack the odds: being in the right region, in the right month, with enough days on the ground, and with a driver-guide who knows the river's crossing points and is willing to sit and wait. That last part matters more than people realise.",
        ],
      },
      {
        heading: "How many days you really need",
        paragraphs: [
          "This is where most itineraries let people down. If you allocate two nights in the north, you're gambling on a very narrow window. I'd push for a minimum of three nights in the northern Serengeti during crossing season, and four or five if this is the whole reason you're coming.",
          "The extra nights aren't wasted even if the herds don't oblige. The northern Serengeti in that season is thick with resident game — big cats along the river, elephant in the hills, hippo and crocodile in the water. You will not be bored while you wait.",
        ],
      },
      {
        heading: "Crowds, and how to avoid the worst of them",
        paragraphs: [
          "Peak crossing season is the busiest time of year in the Serengeti, and a well-known crossing point can draw a line of vehicles. There are ways to soften this: staying in camps positioned away from the main cluster, heading out at first light before the day-trippers arrive, and being willing to work quieter stretches of the river rather than joining the crowd at the obvious spot.",
          "Mobile camps that move with the herds are a particularly good answer here — you wake up close to the action rather than driving two hours to reach it.",
        ],
      },
      {
        heading: "What it costs",
        paragraphs: [
          "Crossing season is high season, and pricing reflects that. For a well-planned northern Serengeti trip in the July-to-October window you should budget somewhere in the region of a few hundred to well over a thousand US dollars per person per night depending on the style of camp, with flights between parks on top. Every journey I plan is custom, so I'd rather give you a real range once I know your dates and how you like to travel.",
          "One practical note: the best camps in the north for this season are often booked out a year or more ahead. If crossings are your dream, early planning is not me creating urgency — it's simply how availability works.",
        ],
      },
      {
        heading: "How I'd plan it for you",
        paragraphs: [
          "Tell me the year you're thinking of and roughly how long you can travel, and I'll build the trip around the river rather than treating it as one stop on a checklist. Usually that means a few nights in the northern Serengeti at the heart of the itinerary, paired with somewhere completely different at either end — the Ngorongoro Crater, or a few slow days on the coast afterwards to decompress.",
          "I live here and I plan every trip myself, so if the season shifts or a better camp opens up in the right spot, you'll hear it from me rather than reading about it afterwards.",
        ],
      },
    ],
    faqs: [
      {
        q: "What month is best for the Great Migration river crossings?",
        a: "August and September are the most consistent months for the Mara River crossings in the northern Serengeti, with the broader window running from July into October. The herds follow the rain rather than a calendar, so no month is guaranteed.",
      },
      {
        q: "Where do the Great Migration river crossings take place?",
        a: "The main crossings happen on the Mara River in the far northern Serengeti, close to the Kenyan border. Smaller crossings occur on the Grumeti River in the western corridor earlier in the year, roughly May to July.",
      },
      {
        q: "Can you guarantee I will see a river crossing?",
        a: "No, and I won't pretend otherwise. The herds can wait days on the bank then cross without warning. What planning can do is put you in the right region, in the right month, with enough nights and a guide who knows the crossing points and will wait.",
      },
      {
        q: "How many days do I need in the northern Serengeti to see a crossing?",
        a: "Three nights is a sensible minimum during crossing season, and four or five if witnessing a crossing is the main reason for your trip. Fewer nights means gambling on a very narrow window.",
      },
      {
        q: "Is the Great Migration only about the river crossings?",
        a: "Not at all. The migration is a continuous year-round loop. The February calving season on the southern plains is an equally extraordinary spectacle, with huge numbers of newborn animals and intense predator activity, and it is far quieter and better value.",
      },
    ],
    relatedJourneys: ["see-it-all", "through-your-lens", "your-first-time"],
    relatedDestinations: ["serengeti", "ngorongoro"],
  },
  {
    slug: "tanzania-vs-kenya-safari",
    title: "Tanzania vs Kenya Safari: Which Should You Choose?",
    metaTitle: "Tanzania vs Kenya Safari — An Honest Comparison for 2026",
    metaDescription:
      "Tanzania or Kenya for your safari? An honest comparison of parks, wildlife, migration timing, cost, crowds and beaches — written by someone living in Tanzania.",
    excerpt:
      "Both are magnificent, and you will not regret either. But they're different trips, and the right answer depends on what you actually want from your first safari.",
    heroImage: "/images/safari-jeep.jpg",
    readTime: "10 min read",
    updated: "2026-07-03",
    intro:
      "This is one of the most common questions I get, and I want to answer it fairly rather than just arguing for my own country. I live and work in Tanzania, so I'll be upfront about that bias — but Kenya is a superb safari destination and for some travellers it is genuinely the better choice. The two countries share the same great ecosystem and much of the same wildlife. The differences are in scale, style, cost and pace. Here's how I'd help you decide.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Choose Tanzania if you want vast, uncrowded wilderness, the largest parks in the region, the Ngorongoro Crater, and the option to finish on the beaches of Zanzibar. It suits travellers who want scale, space and a slower, more immersive trip.",
          "Choose Kenya if you want a shorter, more affordable and more logistically simple trip, excellent guiding infrastructure, and the intimacy of the Maasai Mara's conservancies — where off-road driving, night drives and walking safaris are permitted in ways they generally aren't inside Tanzania's national parks.",
        ],
      },
      {
        heading: "The wildlife is largely the same — the setting is not",
        paragraphs: [
          "Both countries deliver the Big Five and the full cast of East African wildlife. The Serengeti and the Maasai Mara are two halves of one ecosystem, divided by an international border the animals ignore entirely. So this isn't a question of which country has better animals.",
          "What differs is the canvas. The Serengeti is enormous — you can drive for hours and see almost no other vehicle. The Mara is far smaller and more concentrated, which means sightings can come thick and fast, but also that popular sightings draw more vehicles.",
        ],
      },
      {
        heading: "The migration: same herds, different side of the river",
        paragraphs: [
          "The herds spend the majority of the year in Tanzania and cross into Kenya's Maasai Mara for a portion of it, roughly August to October. If your dates fall in that window, either country can show you the migration.",
          "If you're travelling outside that window — say February for the calving, or April and May in the green season — Tanzania is where the herds will be. That's a practical rather than a patriotic point.",
        ],
      },
      {
        heading: "Cost — Kenya is usually more affordable",
        paragraphs: [
          "Tanzania's park fees are higher, distances between parks are greater, and internal flights are often necessary, all of which pushes the total cost up. Kenya's shorter distances and more competitive market generally make it the cheaper option for a comparable number of nights.",
          "That said, comparing headline prices is misleading. A cheap safari in either country usually means rushed drives, big groups and lodges positioned far from the good game. I price every journey as a custom range rather than a fixed package, and I'd rather talk honestly about what a given budget can genuinely deliver in each country than win the comparison on paper.",
        ],
      },
      {
        heading: "Crowds and exclusivity",
        paragraphs: [
          "This one cuts both ways. Tanzania's sheer size means it's easier to find genuine solitude, especially in the southern parks like Ruaha and Nyerere, which see a fraction of the northern circuit's visitors.",
          "But Kenya has a real structural advantage in its private conservancies bordering the Mara. Inside these, vehicle numbers are capped and activities that national parks restrict — going off-road for a sighting, night drives, walking safaris — are allowed. For some travellers that flexibility outweighs raw wilderness scale.",
        ],
      },
      {
        heading: "Logistics and time needed",
        paragraphs: [
          "Kenya is the easier country for a shorter trip. Nairobi is a major hub, the Mara is a short flight away, and you can have a genuinely good safari in six or seven days.",
          "Tanzania rewards more time. To do the northern circuit properly you want ten days or more, and if you're adding the southern parks or Zanzibar, two weeks starts to make sense. If you only have a week and a long flight to get here, that's a fair argument for Kenya.",
        ],
      },
      {
        heading: "The beach question",
        paragraphs: [
          "If you want to end your safari horizontal, with a cocktail and warm Indian Ocean water, Tanzania has a clear advantage: Zanzibar is a short hop from the safari circuit and is one of the great post-safari decompressions anywhere. The pairing of dusty mornings in the bush and slow days on the coast is, to my mind, the perfect trip.",
          "Kenya's coast around Diani and Watamu is beautiful too, but Zanzibar's combination of beaches, Stone Town's spiced history and ease of connection is hard to match.",
        ],
      },
      {
        heading: "Why not both?",
        paragraphs: [
          "For travellers making a long-haul journey and wanting the definitive East African trip, combining the two is very doable — the Serengeti and the Mara are neighbours, and cross-border flights are straightforward. It costs more and needs at least two weeks, but you see the migration from both sides and experience two quite different safari cultures.",
          "This is increasingly what I plan for people on a once-in-a-lifetime trip, and it's my favourite kind of itinerary to build.",
        ],
      },
      {
        heading: "My honest recommendation",
        paragraphs: [
          "If this is your first safari, you have ten days or more, and you want the trip to feel vast and unhurried with a beach finish — Tanzania. If you're time-poor or cost-conscious, or you specifically want conservancy flexibility like night drives and walking, Kenya is a genuinely excellent call and I'd tell you so.",
          "Send me your dates, rough budget and what you most want out of the trip, and I'll give you a straight answer — including telling you if I think Kenya suits you better. I'd rather you have the right trip than simply book mine.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Tanzania or Kenya better for a safari?",
        a: "Neither is objectively better — they suit different trips. Tanzania offers greater scale, more solitude, the Ngorongoro Crater and easy access to Zanzibar's beaches, and rewards ten days or more. Kenya is generally more affordable, easier for a shorter trip, and its private conservancies allow off-road driving, night drives and walking safaris.",
      },
      {
        q: "Is a Kenya safari cheaper than Tanzania?",
        a: "Usually yes. Tanzania has higher park fees, longer distances between parks and more need for internal flights, which raises the total cost. Comparing headline prices can be misleading though, since very cheap safaris in either country tend to mean rushed drives, larger groups and lodges far from the best game.",
      },
      {
        q: "Which country is better for seeing the Great Migration?",
        a: "The herds spend most of the year in Tanzania and cross into Kenya's Maasai Mara roughly from August to October. Within that window either country works. Outside it — such as the February calving season — the herds are in Tanzania.",
      },
      {
        q: "How many days do I need for a Tanzania safari compared to Kenya?",
        a: "Kenya can deliver a very good safari in six or seven days thanks to shorter distances. Tanzania rewards ten days or more for the northern circuit, and around two weeks if you are adding the southern parks or finishing on Zanzibar.",
      },
      {
        q: "Can I combine Tanzania and Kenya in one trip?",
        a: "Yes, and it makes a superb once-in-a-lifetime itinerary. The Serengeti and the Maasai Mara border each other and cross-border flights are straightforward. Plan for at least two weeks and a higher budget, since you are effectively funding two safaris.",
      },
    ],
    relatedJourneys: ["your-first-time", "see-it-all", "the-whole-crew"],
    relatedDestinations: ["serengeti", "ngorongoro", "zanzibar"],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
