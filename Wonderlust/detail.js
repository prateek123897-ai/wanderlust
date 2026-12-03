
const packages = {
  "kashmir paradise": {
    title: "Kashmir Paradise",
    category: "INDIA TOUR",
    subtitle: "Discover the beauty of Paradise on Earth",
    location: "Kashmir, India",
    duration: "5 Days / 4 Nights",
    type: "Nature & Leisure",
    price: "₹18,999",
    description: "Experience the beautiful valleys, peaceful lakes and mountain landscapes of Kashmir. Enjoy a memorable holiday surrounded by nature.",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1600&q=90",
    itinerary: [
      ["Day 1", "Arrival in Srinagar", "Arrive in Srinagar, explore the local surroundings and relax."],
      ["Day 2", "Srinagar Exploration", "Explore Dal Lake, Mughal Gardens and local attractions."],
      ["Day 3", "Gulmarg Excursion", "Enjoy the mountain scenery and explore Gulmarg."],
      ["Day 4", "Pahalgam Excursion", "Discover beautiful valleys and scenic landscapes."],
      ["Day 5", "Departure", "Enjoy breakfast and depart for your onward journey."]
    ]
  },

  "manali escape": {
    title: "Manali Escape",
    category: "INDIA TOUR",
    subtitle: "Find your escape in the mountains",
    location: "Manali, India",
    duration: "4 Days / 3 Nights",
    type: "Mountain Adventure",
    price: "₹12,999",
    description: "Enjoy the charm of Manali with beautiful mountain views, local culture, peaceful surroundings and exciting sightseeing.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1600&q=90",
    itinerary: [
      ["Day 1", "Arrival in Manali", "Arrive and explore the local market."],
      ["Day 2", "Solang Valley", "Discover mountain landscapes and local sightseeing."],
      ["Day 3", "Manali Local Tour", "Visit Hadimba Temple and nearby attractions."],
      ["Day 4", "Departure", "Breakfast and departure."]
    ]
  },

  "royal rajasthan": {
    title: "Royal Rajasthan",
    category: "INDIA TOUR",
    subtitle: "Experience the royal heritage of Rajasthan",
    location: "Rajasthan, India",
    duration: "3 Days / 2 Nights",
    type: "Culture & Heritage",
    price: "₹8,999",
    description: "Explore Rajasthan's historic architecture, colourful markets, cultural traditions and royal heritage.",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1600&q=90",
    itinerary: [
      ["Day 1", "Arrival and City Tour", "Explore the historic city and local markets."],
      ["Day 2", "Heritage Exploration", "Discover forts, palaces and traditional architecture."],
      ["Day 3", "Departure", "Enjoy breakfast and depart."]
    ]
  },

  "kerala escape": {
    title: "Kerala Escape",
    category: "INDIA TOUR",
    subtitle: "Discover green landscapes and peaceful backwaters",
    location: "Kerala, India",
    duration: "6 Days / 5 Nights",
    type: "Nature & Relaxation",
    price: "₹21,999",
    description: "Experience Kerala's beautiful backwaters, green hills, peaceful landscapes and local culture.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=90",
    itinerary: [
      ["Day 1", "Arrival in Kochi", "Arrive and explore the local surroundings."],
      ["Day 2", "Munnar Journey", "Travel through scenic landscapes to Munnar."],
      ["Day 3", "Munnar Sightseeing", "Explore tea gardens and nearby attractions."],
      ["Day 4", "Thekkady", "Discover the natural beauty of Thekkady."],
      ["Day 5", "Alleppey", "Enjoy the famous backwater region."],
      ["Day 6", "Departure", "Breakfast and departure."]
    ]
  },

  "goa getaway": {
    title: "Goa Getaway",
    category: "INDIA TOUR",
    subtitle: "Sunshine, beaches and unforgettable memories",
    location: "Goa, India",
    duration: "4 Days / 3 Nights",
    type: "Beach & Leisure",
    price: "₹10,999",
    description: "Enjoy Goa's beaches, coastal views, local markets and relaxed holiday atmosphere.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=90",
    itinerary: [
      ["Day 1", "Arrival in Goa", "Check in and explore nearby beaches."],
      ["Day 2", "North Goa", "Explore popular beaches and local attractions."],
      ["Day 3", "South Goa", "Discover scenic beaches and heritage locations."],
      ["Day 4", "Departure", "Breakfast and departure."]
    ]
  },

  "rishikesh adventure": {
    title: "Rishikesh Adventure",
    category: "INDIA TOUR",
    subtitle: "Discover adventure beside the Ganges",
    location: "Rishikesh, India",
    duration: "3 Days / 2 Nights",
    type: "Adventure & Nature",
    price: "₹6,999",
    description: "Explore Rishikesh's riverfront, beautiful surroundings and popular adventure destinations.",
    image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=90",
    itinerary: [
      ["Day 1", "Arrival in Rishikesh", "Explore the riverfront and local attractions."],
      ["Day 2", "Adventure and Sightseeing", "Enjoy sightseeing and activities with authorised providers."],
      ["Day 3", "Departure", "Breakfast and departure."]
    ]
  },

  "maldives escape": {
    title: "Maldives Escape",
    category: "INTERNATIONAL TOUR",
    subtitle: "Experience a tropical island paradise",
    location: "Maldives",
    duration: "5 Days / 4 Nights",
    type: "Island & Luxury",
    price: "₹49,999",
    description: "Discover beautiful tropical island scenery, turquoise waters and a relaxing island holiday.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=90",
    itinerary: [
      ["Day 1", "Arrival in Maldives", "Arrive and transfer to your selected accommodation."],
      ["Day 2", "Island Exploration", "Explore the island and enjoy leisure time."],
      ["Day 3", "Ocean Experience", "Enjoy optional water activities with authorised operators."],
      ["Day 4", "Leisure Day", "Relax and discover the island."],
      ["Day 5", "Departure", "Transfer for your onward journey."]
    ]
  },

  "paris discovery": {
    title: "Paris Discovery",
    category: "INTERNATIONAL TOUR",
    subtitle: "Discover the timeless charm of Paris",
    location: "Paris, France",
    duration: "6 Days / 5 Nights",
    type: "City & Culture",
    price: "₹79,999",
    description: "Explore the beautiful architecture, iconic attractions, museums and culture of Paris.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=90",
    itinerary: [
      ["Day 1", "Arrival in Paris", "Arrive and explore the nearby surroundings."],
      ["Day 2", "Eiffel Tower Area", "Discover the iconic Eiffel Tower area."],
      ["Day 3", "Paris City Tour", "Explore famous landmarks and historic streets."],
      ["Day 4", "Museum Experience", "Discover Parisian art and culture."],
      ["Day 5", "Leisure and Shopping", "Explore local markets and cafes."],
      ["Day 6", "Departure", "Breakfast and departure."]
    ]
  },

  "bali adventure": {
    title: "Bali Adventure",
    category: "INTERNATIONAL TOUR",
    subtitle: "Explore the tropical beauty of Bali",
    location: "Bali, Indonesia",
    duration: "5 Days / 4 Nights",
    type: "Island & Culture",
    price: "₹39,999",
    description: "Discover Bali's tropical landscapes, beautiful temples, beaches and local traditions.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=90",
    itinerary: [
      ["Day 1", "Arrival in Bali", "Arrive and settle into your selected accommodation."],
      ["Day 2", "Ubud Exploration", "Explore the cultural and natural attractions of Ubud."],
      ["Day 3", "Temple Visit", "Discover Bali's famous temples and landscapes."],
      ["Day 4", "Beach Experience", "Enjoy Bali's beautiful coastal areas."],
      ["Day 5", "Departure", "Breakfast and departure."]
    ]
  }
};

const params = new URLSearchParams(window.location.search);
const packageKey = (params.get("package") || "").toLowerCase();
const data = packages[packageKey];

if (!data) {
  document.getElementById("detailsContainer").innerHTML = `
    <div style="text-align:center;padding:100px 20px">
      <h1>Package Not Found</h1>
      <p>Please select a valid package.</p>
      <a href="index.html#packages">Back to Packages</a>
    </div>
  `;
} else {
  document.title = data.title + " | Wanderlust";

  document.getElementById("packageImage").src = data.image;
  document.getElementById("packageTitle").textContent = data.title;
  document.getElementById("packageCategory").textContent = data.category;
  document.getElementById("packageSubtitle").textContent = data.subtitle;
  document.getElementById("packageDescription").textContent = data.description;
  document.getElementById("packageDuration").textContent = data.duration;
  document.getElementById("packageLocation").textContent = data.location;
  document.getElementById("packageType").textContent = data.type;
  document.getElementById("packagePrice").textContent = data.price;

  const itinerary = document.getElementById("itinerary");

  data.itinerary.forEach(day => {
    const item = document.createElement("div");
    item.className = "itinerary-day";

    const label = document.createElement("span");
    label.textContent = day[0];

    const heading = document.createElement("h3");
    heading.textContent = day[1];

    const description = document.createElement("p");
    description.textContent = day[2];

    item.append(label, heading, description);
    itinerary.appendChild(item);
  });

  const included = [
    "Accommodation as per selected plan",
    "Sightseeing as per itinerary",
    "Travel assistance",
    "Trip planning support"
  ];

  const excluded = [
    "Personal expenses",
    "Optional activities",
    "Meals unless specified",
    "Anything not listed in inclusions"
  ];

  function addListItems(elementId, items) {
    const list = document.getElementById(elementId);

    items.forEach(text => {
      const li = document.createElement("li");
      li.textContent = text;
      list.appendChild(li);
    });
  }

  addListItems("includedList", included);
  addListItems("excludedList", excluded);

  document.getElementById("bookPackage").addEventListener("click", function() {
    sessionStorage.setItem("selectedWanderlustPackage", data.title);
  });
}
