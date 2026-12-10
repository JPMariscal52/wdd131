
const destinations = [

    {
    id: "mexico-city",
    name: "Mexico City",
    state: "Mexico City",
    category: "History & Culture",
    description: "Discover the vibrant capital of Mexico, a city where ancient history, colonial architecture, world-class museums, and modern urban life come together. Explore its historic center, enjoy traditional cuisine, and experience one of the largest and most fascinating cities in the world.",
    attractions: [
        "Zócalo and Metropolitan Cathedral",
        "Templo Mayor Archaeological Site",
        "Chapultepec Castle and Park",
        "National Museum of Anthropology",
        "Palace of Fine Arts",
        "Coyoacán and Frida Kahlo Museum"
    ],
    imageUrl: "images/CDMX.WEBP"
    },
    {
        id: "chichen-itza",
        name: "Chichen Itza",
        state: "Yucatán",
        category: "History & Culture",
        description: "Discover one of the most celebrated archaeological sites of the Maya world. Chichén Itzá is recognized for its monumental architecture and the historical and astronomical knowledge of the ancient Maya civilization.",
        attractions: [
            "El Castillo (Temple of Kukulcán)",
            "Great Ball Court",
            "Sacred Cenote",
            "Temple of the Warriors"
        ],
        imageUrl: "images/Chichen-Itza.WEBP"
    },
    {
        id: "riviera-maya",
        name: "Riviera Maya",
        state: "Quintana Roo",
        category: "Beaches",
        description: "Explore the Caribbean coast of Mexico, famous for its white-sand beaches, turquoise waters, cenotes, and beautiful coastal communities.",
        attractions: [
            "Tulum Archaeological Zone",
            "Dos Ojos Cenote",
            "Akumal Beach",
            "Sian Ka'an Biosphere Reserve"
        ],
        imageUrl: "images/Riviera-Maya.WEBP"
    },
    {
        id: "copper-canyon",
        name: "Copper Canyon",
        state: "Chihuahua",
        category: "Nature",
        description: "Discover an impressive system of canyons in the Sierra Tarahumara. This region offers spectacular landscapes, outdoor adventures, and opportunities to learn about the Rarámuri culture.",
        attractions: [
            "Divisadero Viewpoint",
            "Creel Magical Town",
            "Lake Arareko",
            "El Chepe Railway"
        ],
        imageUrl: "images/Barrancas-Cobre.WEBP"
    },
    {
        id: "guanajuato",
        name: "Guanajuato City",
        state: "Guanajuato",
        category: "Historic Cities",
        description: "Walk through colorful streets, underground tunnels, historic plazas, and beautiful colonial architecture in one of Mexico's most charming cities.",
        attractions: [
            "Callejón del Beso",
            "Juárez Theater",
            "Alhóndiga de Granaditas",
            "Mummy Museum"
        ],
        imageUrl: "images/Guanajuato.WEBP"
    },
    {
        id: "huatulco",
        name: "Huatulco",
        state: "Oaxaca",
        category: "Beaches & Nature",
        description: "Enjoy the beautiful Pacific coastline of Oaxaca, known for its nine bays, crystal-clear waters, protected natural areas, and relaxing beaches.",
        attractions: [
            "Bahía de Santa Cruz",
            "Playa La Entrega",
            "Bahía Cacaluta",
            "Huatulco National Park"
        ],
        imageUrl: "images/Huatulco.WEBP"
    },
    {
        id: "teotihuacan",
        name: "Teotihuacán",
        state: "State of Mexico",
        category: "History & Culture",
        description: "Explore one of the most important ancient cities of Mesoamerica, famous for its monumental pyramids, ceremonial avenues, and fascinating history.",
        attractions: [
            "Pyramid of the Sun",
            "Pyramid of the Moon",
            "Avenue of the Dead",
            "Temple of the Feathered Serpent"
        ],
        imageUrl: "images/Teotihuacan.WEBP"
    },
    {
        id: "cholula",
        name: "Cholula",
        state: "Puebla",
        category: "History & Culture",
        description: "Visit a historic destination famous for its archaeological heritage, colonial architecture, traditional gastronomy, and impressive views of the Popocatépetl volcano.",
        attractions: [
            "Great Pyramid of Cholula",
            "Sanctuary of Our Lady of Remedies",
            "Cholula Archaeological Site",
            "San Pedro Market"
        ],
        imageUrl: "images/Cholula.WEBP"
    },
    {
        id: "veracruz",
        name: "Veracruz",
        state: "Veracruz",
        category: "Culture & Beaches",
        description: "Discover a coastal city with a rich maritime history, lively musical traditions, delicious seafood, and a unique blend of cultural influences.",
        attractions: [
            "San Juan de Ulúa Fortress",
            "Veracruz Malecón",
            "Historic City Center",
            "Boca del Río"
        ],
        imageUrl: "images/Veracruz.WEBP"
    },
    {
        id: "zacatecas",
        name: "Zacatecas",
        state: "Zacatecas",
        category: "Historic Cities",
        description: "Explore a beautiful colonial city known for its pink stone architecture, mining history, historic streets, and remarkable cultural heritage.",
        attractions: [
            "Cerro de la Bufa",
            "El Edén Mine",
            "Zacatecas Cathedral",
            "Rafael Coronel Museum"
        ],
        imageUrl: "images/Zacatecas.WEBP"
    },
    {
        id: "palenque",
        name: "Palenque",
        state: "Chiapas",
        category: "History & Nature",
        description: "Discover an extraordinary ancient Maya city surrounded by tropical rainforest, archaeological monuments, and remarkable natural landscapes.",
        attractions: [
            "Temple of the Inscriptions",
            "The Palace",
            "Cross Group",
            "Palenque Site Museum"
        ],
        imageUrl: "images/Palenque.WEBP"
    }
];



function createDestinationCard(destination, type) {

    const article = document.createElement("article");

    const image = document.createElement("img");
    image.src = destination.imageUrl;
    image.alt = destination.name;
    image.loading = "lazy";

    const content = document.createElement("div");

    const category = document.createElement("p");
    category.className = "card-category";
    category.textContent = `${destination.state} · ${destination.category}`;

    const title = document.createElement("h2");
    title.textContent = destination.name;

    const description = document.createElement("p");
    description.textContent = destination.description;

    if (type === "featured") {

        article.className = "destination-card";
        content.className = "card-content";

        const link = document.createElement("a");
        link.className = "text-link";
        link.href = `destinations.html#${destination.id}`;
        link.textContent = "Discover this place →";

        const heading = document.createElement("h3");
        heading.textContent = destination.name;

        content.append(category, heading, description, link);
        article.append(image, content);

    } else {

        article.className = "destination-feature";
        article.id = destination.id;

        content.className = "destination-detail";

        const attractionsTitle = document.createElement("h3");
        attractionsTitle.textContent = "Main Attractions";

        const attractionsList = document.createElement("ul");
        attractionsList.className = "detail-list";

        destination.attractions.forEach((attraction) => {

            const listItem = document.createElement("li");
            listItem.textContent = attraction;

            attractionsList.appendChild(listItem);

        });

        content.append(
            category,
            title,
            description,
            attractionsTitle,
            attractionsList
        );

        article.append(image, content);
    }

    return article;
}


function displayDestinations(destinationsArray, containerId, type, limit = destinationsArray.length) {

    const container = document.querySelector(`#${containerId}`);

    if (!container) {
        console.error(`Container not found: ${containerId}`);
        return;
    }

    container.innerHTML = "";

    const selectedDestinations = destinationsArray.slice(0, limit);

    selectedDestinations.forEach((destination) => {

        const card = createDestinationCard(destination, type);

        container.appendChild(card);

    });
}

const currentPage = window.location.pathname;

if (currentPage.endsWith("destinations.html")) {

    displayDestinations(
        destinations,
        "all-destinations",
        "detailed"
    );

} else if (currentPage.endsWith("index.html") || currentPage.endsWith("/")) {

    displayDestinations(
        destinations,
        "featured-destinations",
        "featured",
        3
    );

}
