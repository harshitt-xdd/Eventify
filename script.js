


// EVENT DATABASE (DEMO DATA)

const events = [
    {
        id: 1,
        name: "Neon Nights Festival",
        category: "Music",
        date: "December 12, 2026",
        location: "Delhi, India",
        price: 1499,
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=700",
        description: "Experience an unforgettable night of music, lights and incredible performances."
    },
    {
        id: 2,
        name: "Tech Summit 2026",
        category: "Technology",
        date: "December 15, 2026",
        location: "Bengaluru, India",
        price: 799,
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700",
        description: "Meet innovators, developers and industry leaders at this technology conference."
    },
    {
        id: 3,
        name: "Champions Football Cup",
        category: "Sports",
        date: "December 18, 2026",
        location: "Mumbai, India",
        price: 499,
        image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700",
        description: "Enjoy an exciting football tournament with thrilling matches and live action."
    },
    {
        id: 4,
        name: "Creative Arts Exhibition",
        category: "Art",
        date: "December 20, 2026",
        location: "Jaipur, India",
        price: 299,
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=700",
        description: "Explore paintings, installations and creative works from talented artists."
    },
    {
        id: 5,
        name: "Startup & Innovation Expo",
        category: "Business",
        date: "December 22, 2026",
        location: "Noida, India",
        price: 999,
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=700",
        description: "Connect with entrepreneurs, investors and startups shaping the future."
    },
    {
        id: 6,
        name: "Electronic Music Carnival",
        category: "Music",
        date: "December 25, 2026",
        location: "Goa, India",
        price: 1999,
        image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=700",
        description: "Celebrate the holiday season with electronic music and amazing DJs."
    },
    {
        id: 7,
        name: "Web Development Bootcamp",
        category: "Technology",
        date: "December 27, 2026",
        location: "Delhi, India",
        price: 399,
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700",
        description: "Learn modern web development through practical sessions and workshops."
    },
    {
        id: 8,
        name: "Marathon Challenge",
        category: "Sports",
        date: "December 28, 2026",
        location: "Pune, India",
        price: 599,
        image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=700",
        description: "Challenge yourself and participate in an exciting city marathon."
    },
    {
        id: 9,
        name: "Business Leadership Forum",
        category: "Business",
        date: "December 30, 2026",
        location: "Gurugram, India",
        price: 1199,
        image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=700",
        description: "Discover leadership strategies and network with experienced professionals."
    }
];


// DOM ELEMENTS

const eventsGrid = document.getElementById("eventsGrid");
const searchInput = document.getElementById("searchInput");
const categories = document.getElementById("categories");
const emptyState = document.getElementById("emptyState");
const favCount = document.getElementById("favCount");


// LOCAL STORAGE

let favorites = JSON.parse(localStorage.getItem("eventifyFavorites")) || [];

let bookings = JSON.parse(localStorage.getItem("eventifyBookings")) || [];

let selectedCategory = "All";
let currentEvent = null;
let quantity = 1;


// SAVE DATA

function saveFavorites() {
    localStorage.setItem(
        "eventifyFavorites",
        JSON.stringify(favorites)
    );

    updateFavoriteCount();
}

function saveBookings() {
    localStorage.setItem(
        "eventifyBookings",
        JSON.stringify(bookings)
    );
}


// UPDATE FAVORITE COUNT

function updateFavoriteCount() {
    favCount.textContent = favorites.length;
}


// DISPLAY EVENTS

function displayEvents(eventList) {

    eventsGrid.innerHTML = "";

    if (eventList.length === 0) {
        emptyState.style.display = "block";
        return;
    }

    emptyState.style.display = "none";

    eventList.forEach(event => {

        const isFavorite = favorites.includes(event.id);

        const card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
            <div class="event-image">

                <img src="${event.image}" alt="${event.name}" loading="lazy">

                <span class="event-category">
                    ${event.category}
                </span>

                <button
                    class="favorite-btn ${isFavorite ? "active" : ""}"
                    onclick="toggleFavorite(${event.id})"
                    aria-label="Toggle favorite"
                >
                    <i class="${isFavorite ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>

            </div>

            <div class="event-info">

                <span class="event-date">
                    <i class="fa-regular fa-calendar"></i>
                    ${event.date}
                </span>

                <h3>${event.name}</h3>

                <p class="event-location">
                    <i class="fa-solid fa-location-dot"></i>
                    ${event.location}
                </p>

                <div class="event-bottom">

                    <div class="event-price">
                        ₹${event.price.toLocaleString("en-IN")}
                        <small>/ person</small>
                    </div>

                    <button
                        class="book-btn"
                        onclick="openBooking(${event.id})"
                    >
                        Book Now <i class="fa-solid fa-arrow-right"></i>
                    </button>

                </div>

            </div>
        `;

        eventsGrid.appendChild(card);

    });

}


// INITIAL DISPLAY

displayEvents(events);
updateFavoriteCount();


// SEARCH FUNCTIONALITY

searchInput.addEventListener("input", filterEvents);


// CATEGORY FILTER

categories.addEventListener("click", function(event) {

    const button = event.target.closest(".category-btn");

    if (!button) return;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    filterEvents();

});


// FILTER EVENTS

function filterEvents() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let filteredEvents = events.filter(event => {

        const matchesCategory =
            selectedCategory === "All" ||
            event.category === selectedCategory;

        const matchesSearch =
            event.name.toLowerCase().includes(searchValue) ||
            event.location.toLowerCase().includes(searchValue) ||
            event.category.toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;

    });

    displayEvents(filteredEvents);

}


// RESET FILTERS

function resetFilters() {

    searchInput.value = "";
    selectedCategory = "All";

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.querySelector('[data-category="All"]').classList.add("active");

    displayEvents(events);

}


// FAVORITE FUNCTIONALITY

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

        showToast("Removed from favourites");

    } else {

        favorites.push(id);

        showToast("Added to favourites");

    }

    saveFavorites();

    filterEvents();

}


// SHOW FAVORITES

function showFavorites() {

    const favoriteEvents = events.filter(event =>
        favorites.includes(event.id)
    );

    selectedCategory = "All";
    searchInput.value = "";

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.querySelector('[data-category="All"]').classList.add("active");

    displayEvents(favoriteEvents);

    document.getElementById("events").scrollIntoView({
        behavior: "smooth"
    });

    showToast("Showing your saved events");

}


// BOOKING MODAL

function openBooking(id) {

    currentEvent = events.find(event => event.id === id);

    if (!currentEvent) return;

    quantity = 1;

    document.getElementById("modalEventName").textContent =
        currentEvent.name;

    document.getElementById("modalEventInfo").textContent =
        currentEvent.date + " • " + currentEvent.location;

    document.getElementById("ticketQuantity").textContent = quantity;

    updateTotalPrice();

    document.getElementById("bookingModal").classList.add("show");

    document.body.style.overflow = "hidden";

}


// UPDATE PRICE

function updateTotalPrice() {

    const total = currentEvent.price * quantity;

    document.getElementById("totalPrice").textContent =
        "₹" + total.toLocaleString("en-IN");

    document.getElementById("ticketQuantity").textContent = quantity;

}


// INCREASE QUANTITY

document.getElementById("increaseQty").addEventListener("click", function() {

    if (quantity < 10) {
        quantity++;
        updateTotalPrice();
    }

});


// DECREASE QUANTITY

document.getElementById("decreaseQty").addEventListener("click", function() {

    if (quantity > 1) {
        quantity--;
        updateTotalPrice();
    }

});


// CLOSE MODAL

function closeModal() {

    document.getElementById("bookingModal").classList.remove("show");

    document.body.style.overflow = "";

    currentEvent = null;

}


// CLOSE MODAL WHEN CLICKING OUTSIDE

document.getElementById("bookingModal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeModal();
    }

});


// CONFIRM BOOKING

document.getElementById("confirmBooking").addEventListener("click", function() {

    if (!currentEvent) return;

    const newBooking = {

        bookingId: "EVT" + Date.now(),

        eventId: currentEvent.id,

        eventName: currentEvent.name,

        date: currentEvent.date,

        location: currentEvent.location,

        quantity: quantity,

        total: currentEvent.price * quantity,

        bookingDate: new Date().toLocaleDateString("en-IN")

    };

    bookings.push(newBooking);

    saveBookings();

    closeModal();

    showToast("Booking confirmed successfully!");

});


// SHOW BOOKINGS

function showBookings() {

    if (bookings.length === 0) {

        showToast("You haven't booked any events yet");

        return;

    }

    let bookingMessage = "YOUR BOOKINGS\n\n";

    bookings.forEach((booking, index) => {

        bookingMessage +=
            `${index + 1}. ${booking.eventName}\n` +
            `Date: ${booking.date}\n` +
            `Location: ${booking.location}\n` +
            `Tickets: ${booking.quantity}\n` +
            `Total: ₹${booking.total.toLocaleString("en-IN")}\n` +
            `Booking ID: ${booking.bookingId}\n\n`;

    });

    alert(bookingMessage);

}


// TOAST NOTIFICATION

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    document.getElementById("toastMessage").textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// NEWSLETTER

document.getElementById("newsletterForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value;

    if (email) {

        showToast("Thanks for subscribing!");

        this.reset();

    }

});


// MOBILE NAVIGATION

document.getElementById("menuToggle").addEventListener("click", function() {

    document.getElementById("navLinks").classList.toggle("show");

});


// CLOSE MOBILE NAV AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        document.getElementById("navLinks").classList.remove("show");

    });

});


// NAVIGATION ACTIVE LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        document.querySelectorAll(".nav-links a").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


