/* Spa Map - only runs on pages that have the map */

const spaAreas = {
    reception: {
        name: "Reception",
        tag: "WELCOME",
        image: "images/reception.jpg",
        description: "Your journey starts here. Our team will welcome you, help you choose your treatments and guide you through Lunea.",
        hours: "Open daily 09:00 - 22:00"
    },
    lounge: {
        name: "Relaxation Area",
        tag: "UNWIND",
        image: "images/lounge.jpg",
        description: "A quiet lounge with soft seating, herbal teas and calm music. The perfect place to rest between treatments.",
        hours: "Open daily 09:00 - 22:00"
    },
    pool: {
        name: "Swimming Pool",
        tag: "REFRESH",
        image: "images/pool.jpg",
        description: "Our heated indoor pool is ideal for a slow swim or simply floating and letting go of the day.",
        hours: "Open daily 09:00 - 21:00"
    },
    jacuzzi: {
        name: "Jacuzzi",
        tag: "WARM WATERS",
        image: "images/jacuzzi.svg",
        description: "Warm, bubbling water that relaxes tired muscles. Located right next to the swimming pool.",
        hours: "Open daily 09:00 - 21:00"
    },
    sauna: {
        name: "Sauna",
        tag: "DETOX",
        image: "images/sauna.svg",
        description: "A traditional dry sauna that warms the body, opens the pores and helps you fully relax.",
        hours: "Open daily 10:00 - 21:00"
    },
    hammam: {
        name: "Turkish Bath",
        tag: "TRADITION",
        image: "images/hammam.jpg",
        description: "Experience the authentic hammam ritual with warm marble, a gentle scrub and a foam massage.",
        hours: "Open daily 10:00 - 21:00"
    },
    yoga: {
        name: "Yoga Studio",
        tag: "BALANCE",
        image: "images/yoga.jpg",
        description: "A bright and peaceful studio for group and private yoga sessions, suitable for every level.",
        hours: "Classes daily 08:00 - 20:00"
    },
    massage: {
        name: "Massage Rooms",
        tag: "HEAL",
        image: "images/massage.jpg",
        description: "Three private massage rooms where our therapists offer relaxing, aromatherapy and deep tissue massages.",
        hours: "By appointment 10:00 - 22:00"
    },
    changing: {
        name: "Changing Rooms",
        tag: "PREPARE",
        image: "",
        description: "Separate changing rooms with lockers, showers, towels and bathrobes for every guest.",
        hours: "Open daily 09:00 - 22:00"
    }
};

const spaMap = document.querySelector(".spa-map");

if (spaMap) {

    const zones = document.querySelectorAll(".zone");
    const tooltip = document.getElementById("mapTooltip");
    const mapWrap = document.querySelector(".map-wrap");
    const legend = document.getElementById("mapLegend");

    const panelEmpty = document.getElementById("mapPanelEmpty");
    const panelContent = document.getElementById("mapPanelContent");
    const panelImg = document.getElementById("mapPanelImg");
    const panelTag = document.getElementById("mapPanelTag");
    const panelTitle = document.getElementById("mapPanelTitle");
    const panelDesc = document.getElementById("mapPanelDesc");
    const panelHours = document.getElementById("mapPanelHours");

    /* Build the legend buttons under the map */
    Object.keys(spaAreas).forEach(function (key) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = spaAreas[key].name;
        button.dataset.zone = key;
        legend.appendChild(button);
    });

    const legendButtons = legend.querySelectorAll("button");

    /* Highlight a zone (on hover) */
    function highlight(key) {
        zones.forEach(function (zone) {
            zone.classList.toggle("is-hover", zone.dataset.zone === key);
        });
    }

    /* Select a zone (on click) and show its details */
    function selectArea(key) {
        const area = spaAreas[key];
        if (!area) return;

        zones.forEach(function (zone) {
            zone.classList.toggle("is-active", zone.dataset.zone === key);
        });
        legendButtons.forEach(function (button) {
            button.classList.toggle("is-active", button.dataset.zone === key);
        });

        panelTag.textContent = area.tag;
        panelTitle.textContent = area.name;
        panelDesc.textContent = area.description;
        panelHours.textContent = area.hours;

        if (area.image) {
            panelImg.src = area.image;
            panelImg.alt = area.name;
            panelImg.hidden = false;
        } else {
            panelImg.hidden = true;
        }

        panelEmpty.hidden = true;
        panelContent.hidden = false;
    }

    /* Tooltip that follows the mouse */
    function showTooltip(event, key) {
        const box = mapWrap.getBoundingClientRect();
        tooltip.textContent = spaAreas[key].name;
        tooltip.style.left = (event.clientX - box.left) + "px";
        tooltip.style.top = (event.clientY - box.top) + "px";
        tooltip.classList.add("is-visible");
    }

    function hideTooltip() {
        tooltip.classList.remove("is-visible");
    }

    zones.forEach(function (zone) {
        const key = zone.dataset.zone;

        zone.addEventListener("mousemove", function (event) {
            showTooltip(event, key);
            highlight(key);
        });

        zone.addEventListener("mouseleave", function () {
            hideTooltip();
            highlight(null);
        });

        zone.addEventListener("click", function () {
            selectArea(key);
        });

        /* Keyboard: Enter or Space selects the area */
        zone.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectArea(key);
            }
        });
    });

    legendButtons.forEach(function (button) {
        const key = button.dataset.zone;
        button.addEventListener("mouseenter", function () { highlight(key); });
        button.addEventListener("mouseleave", function () { highlight(null); });
        button.addEventListener("click", function () { selectArea(key); });
    });
}


/* ===== Create Your Package ===== */

const packageForm = document.getElementById("packageForm");

if (packageForm) {

    const checkboxes = packageForm.querySelectorAll("input[type=checkbox]");
    const guestsSelect = document.getElementById("packageGuests");
    const list = document.getElementById("packageList");
    const subtotalEl = document.getElementById("packageSubtotal");
    const discountRow = document.getElementById("packageDiscountRow");
    const discountEl = document.getElementById("packageDiscount");
    const totalEl = document.getElementById("packageTotal");

    function formatPrice(amount) {
        return "₺" + Math.round(amount).toLocaleString("en-US");
    }

    function updatePackage() {
        const guests = Number(guestsSelect.value);
        let subtotal = 0;
        let count = 0;
        list.innerHTML = "";

        checkboxes.forEach(function (box) {
            if (box.checked) {
                const price = Number(box.dataset.price) * guests;
                subtotal += price;
                count++;

                const li = document.createElement("li");
                const name = document.createElement("span");
                const cost = document.createElement("span");
                name.textContent = box.dataset.name + (guests > 1 ? " × " + guests : "");
                cost.textContent = formatPrice(price);
                li.appendChild(name);
                li.appendChild(cost);
                list.appendChild(li);
            }
        });

        if (count === 0) {
            list.innerHTML = '<li class="package-empty">No services selected yet.</li>';
        }

        /* 10% discount for 3 or more services */
        const discount = count >= 3 ? subtotal * 0.10 : 0;

        subtotalEl.textContent = formatPrice(subtotal);
        discountEl.textContent = "-" + formatPrice(discount);
        discountRow.hidden = discount === 0;
        totalEl.textContent = formatPrice(subtotal - discount);
    }

    checkboxes.forEach(function (box) {
        box.addEventListener("change", updatePackage);
    });
    guestsSelect.addEventListener("change", updatePackage);
}


/* ===== Reservations ===== */

const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {

    const serviceSelect = document.getElementById("resService");
    const dateInput = document.getElementById("resDate");

    /* Don't allow dates in the past */
    dateInput.min = new Date().toISOString().split("T")[0];

    /* Pre-select the service when coming from a "Book Now" button */
    const chosen = new URLSearchParams(window.location.search).get("service");
    if (chosen) {
        serviceSelect.value = chosen;
    }

    reservationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("resName").value;
        const service = serviceSelect.options[serviceSelect.selectedIndex].text;
        const date = dateInput.value;
        const time = document.getElementById("resTime").value;

        document.getElementById("reservationSummary").textContent =
            "Dear " + name + ", we have received your request for " +
            service + " on " + date + " at " + time + ".";

        reservationForm.hidden = true;
        document.getElementById("reservationSuccess").hidden = false;
    });
}


/* ===== Contact ===== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        contactForm.hidden = true;
        document.getElementById("contactSuccess").hidden = false;
    });
}


/* ===== Gallery lightbox ===== */

const lightbox = document.getElementById("lightbox");

if (lightbox) {

    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");

    document.querySelectorAll(".gallery-item").forEach(function (item) {
        item.addEventListener("click", function () {
            lightboxImg.src = item.dataset.src;
            lightboxImg.alt = item.dataset.caption;
            lightboxCaption.textContent = item.dataset.caption;
            lightbox.hidden = false;
        });
    });

    function closeLightbox() {
        lightbox.hidden = true;
    }

    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeLightbox();
    });
}
