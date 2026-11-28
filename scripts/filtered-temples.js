
const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    },

    // Additional temples
    {
        templeName: "Puebla Mexico",
        location: "Puebla, Puebla, Mexico",
        dedicated: "2024, May, 19",
        area: 35865,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/puebla-mexico-temple/puebla-mexico-temple-46342.jpg"
    },
    {
        templeName: "Monterrey Mexico",
        location: "Monterrey, Nuevo León, Mexico",
        dedicated: "2002, April, 28",
        area: 16498,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/monterrey-mexico-temple/monterrey-mexico-temple-1569.jpg"
    },
    {
        templeName: "Tijuana Mexico",
        location: "Tijuana, Baja California, Mexico",
        dedicated: "2015, December, 13",
        area: 33367,
        imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/tijuana-mexico-temple/tijuana-mexico-temple-3660.jpg"
    }
];


// DOM Elements
const gallery = document.querySelector(".gallery");
const heading = document.querySelector("h1");


// Extract dedication year
function getDedicationYear(dedicated) {
    return Number(dedicated.split(",")[0]);
}

// Generate temple cards
function displayTemples(templeList) {
    gallery.innerHTML = "";
    templeList.forEach((temple) => {
        const card = document.createElement("article");
        card.classList.add("temple-card");
        card.innerHTML = `
            <h2>${temple.templeName}</h2>
            <p><span>Location:</span> ${temple.location}</p>
            <p><span>Dedicated:</span> ${temple.dedicated}</p>
            <p><span>Size:</span> ${temple.area.toLocaleString("en-US")} sq ft</p>
            <img src="${temple.imageUrl}" alt="${temple.templeName} Temple" loading="lazy" width="400" height="250">`;
        gallery.appendChild(card);
    });
}

// Filter temples
function filterTemples(filter) {
    let filteredTemples = temples;
    switch (filter) {
        case "old":
            filteredTemples = temples.filter((temple) => getDedicationYear(temple.dedicated) < 1900);
            heading.textContent = "Old";
            break;
        case "new":
            filteredTemples = temples.filter((temple) => getDedicationYear(temple.dedicated) > 2000);
            heading.textContent = "New";
            break;
        case "large":
            filteredTemples = temples.filter((temple) => temple.area > 90000);
            heading.textContent = "Large";
            break;
        case "small":
            filteredTemples = temples.filter((temple) => temple.area < 10000);
            heading.textContent = "Small";
            break;
        default:
            heading.textContent = "Home";
            break;
    }

    displayTemples(filteredTemples);
}

// Navigation menu filters
const navLinks = document.querySelectorAll(".navigation a");

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        const filter = link.dataset.filter;
        filterTemples(filter);
        navLinks.forEach((navLink) => {
            navLink.classList.remove("active");
        });
        link.classList.add("active");
        // Close hamburger menu after selection
        navigation.classList.remove("open");
        menuButton.classList.remove("open");
    });
});

// Hamburger menu
const menuButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
    menuButton.classList.toggle("open");
});


// Current year and last modified date
const currentYearElement = document.querySelector("#currentyear");
const lastModifiedElement = document.querySelector("#lastModified");
const today = new Date();

currentYearElement.textContent = today.getFullYear();
lastModifiedElement.textContent =
    `Last Modification: ${document.lastModified}`;
    
// Display all temples
displayTemples(temples);
