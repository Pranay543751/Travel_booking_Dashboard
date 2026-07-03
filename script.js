// DARK MODE


const darkBtn = document.getElementById("darkbtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkBtn.innerHTML = "☀️";
    } else {
        darkBtn.innerHTML = "🌙";
    }
});


// SEARCH BOOKING


const search = document.getElementById("search");
const rows = document.querySelectorAll("#bookingTable tr");

search.addEventListener("keyup", function() {

    let value = search.value.toLowerCase();

    rows.forEach(row => {

        let destination = row.cells[0].innerText.toLowerCase();

        if (destination.includes(value)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});

// STATUS FILTER


const filter = document.getElementById("statusFilter");

filter.addEventListener("change", function() {

    let status = filter.value.toLowerCase();

    rows.forEach(row => {

        let rowStatus = row.cells[4].innerText.toLowerCase();

        if (status === "all" || rowStatus === status) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});


// MODAL


const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");

const viewButtons = document.querySelectorAll(".viewBtn");

viewButtons.forEach(button => {

    button.addEventListener("click", function() {

        const row = this.parentElement.parentElement;

        const destination = row.cells[0].innerText;
        const date = row.cells[1].innerText;
        const travelers = row.cells[2].innerText;
        const price = row.cells[3].innerText;
        const status = row.cells[4].innerText;

        modal.style.display = "block";

        document.querySelector(".modal-content").innerHTML = `
            <span id="close">&times;</span>

            <h2>Booking Details</h2>

            <p><b>Destination:</b> ${destination}</p>

            <p><b>Date:</b> ${date}</p>

            <p><b>Travelers:</b> ${travelers}</p>

            <p><b>Price:</b> ${price}</p>

            <p><b>Status:</b> ${status}</p>
        `;

        document.getElementById("close").onclick = () => {
            modal.style.display = "none";
        };

    });

});

// Close when clicking outside

window.onclick = function(e) {

    if (e.target == modal) {
        modal.style.display = "none";
    }

};


// CARD COUNTER ANIMATION


function animateCounter(id, target) {

    let count = 0;

    let element = document.getElementById(id);

    let speed = Math.ceil(target / 50);

    let interval = setInterval(() => {

        count += speed;

        if (count >= target) {
            count = target;
            clearInterval(interval);
        }

        element.innerText = count;

    }, 30);

}

animateCounter("totalbooking", 18);


// NOTIFICATION


const bell = document.querySelector(".bell");

bell.addEventListener("click", () => {

    alert("🔔 You have 3 upcoming trips!");

});


// PROFILE BUTTON


const editBtn = document.querySelector(".profile button");

editBtn.addEventListener("click", () => {

    alert("Profile Edit Feature Coming Soon!");

});


// CARD HOVER EFFECT


const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});