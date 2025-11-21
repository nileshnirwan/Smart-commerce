// ALL SERVICE CATEGORIES WITH SERVICE LIST + CHARGES
const serviceCategories = [
    {
        name: "Home Repair & Maintenance",
        data: [
            ["Carpenter (minor work)", "150–300"],
            ["Carpenter (per hour)", "200–350/hr"],
            ["Plumber (minor fix)", "150–300"],
            ["Electrician (minor work)", "150–250"],
            ["AC Service", "400–700"],
            ["AC Repair (Gas refill)", "1500–2200"],
            ["Fridge Repair", "200–400"],
            ["Washing Machine Repair", "200–400"],
            ["RO Service", "300–500"],
            ["Painter (labour)", "8–15 per sq.ft"],
            ["Mason", "400–700/day"],
            ["Welder", "300–500"],
            ["Gardener", "200–400"],
            ["Pest Control (general)", "700–1200"]
        ]
    },
    {
        name: "Home Cleaning Services",
        data: [
            ["Regular Home Cleaning", "500–1200"],
            ["Deep Cleaning (1BHK)", "1500–3000"],
            ["Bathroom Cleaning", "300–600"],
            ["Kitchen Cleaning", "500–900"],
            ["Sofa Cleaning", "500–1200"],
            ["Carpet Cleaning", "10–20 per sq.ft"],
            ["Mattress Cleaning", "500–1000"],
            ["Water Tank Cleaning", "300–800"]
        ]
    },
    {
        name: "Appliances & Electronics",
        data: [
            ["TV Installation", "200–400"],
            ["TV Repair", "200–400"],
            ["CCTV Installation", "1000–2500"],
            ["Inverter/Battery Service", "200–400"],
            ["Computer/Laptop Repair", "300–600"],
            ["Wi-Fi Router Setup", "150–300"],
            ["Smart Home Setup", "500–1000"]
        ]
    },
    {
        name: "Household Help",
        data: [
            ["Maid (per hour)", "150–250"],
            ["Maid (monthly – part time)", "1500–3000"],
            ["Full-time Maid", "8000–15000"],
            ["Cook (one time)", "150–300"],
            ["Monthly Cook", "1500–4000"],
            ["Babysitter (per hour)", "150–300"],
            ["Babysitter (monthly)", "6000–12000"],
            ["Elderly Caregiver", "10000–18000"],
            ["Laundry/Ironing", "10–20 per cloth"]
        ]
    },
    {
        name: "Security Services",
        data: [
            ["Security Guard", "12000–18000/month"],
            ["Night Watchman", "10000–16000/month"],
            ["Bouncer", "1500–3000 per event"],
            ["CCTV Monitoring", "500–1000/month"]
        ]
    },
    {
        name: "Personal & Wellness",
        data: [
            ["Salon at Home", "150–800"],
            ["Massage at Home", "700–1500/hr"],
            ["Fitness Trainer", "500–1000/session"],
            ["Yoga Instructor", "400–800/session"]
        ]
    },
    {
        name: "Pet Care Services",
        data: [
            ["Pet Grooming", "500–1500"],
            ["Pet Walking", "100–200 per walk"],
            ["Pet Sitting", "300–700 per day"]
        ]
    },
    {
        name: "Vehicle-related Services",
        data: [
            ["Car Mechanic (visit)", "150–300"],
            ["Bike Mechanic (visit)", "100–200"],
            ["Car Wash (home)", "200–400"],
            ["Driver on Demand", "300–800 per day"]
        ]
    },
    {
        name: "Moving & Logistics",
        data: [
            ["Packers & Movers (1BHK)", "3000–8000"],
            ["Courier Delivery", "50–150"],
            ["Rental Vehicle", "500–1500/day"]
        ]
    },
    {
        name: "Construction & Renovation",
        data: [
            ["Civil Contractor", "300–600 per sq.ft"],
            ["Interior Designer", "50–150 per sq.ft"],
            ["Architect", "40–120 per sq.ft"],
            ["Tile Fitting", "20–35 per sq.ft"],
            ["False Ceiling", "60–120 per sq.ft"],
            ["POP/Plaster", "20–40 per sq.ft"]
        ]
    },
    {
        name: "Miscellaneous",
        data: [
            ["Tailor at Home", "100–300"],
            ["Event Helpers", "300–600/day"],
            ["Scrap Collection", "Free"],
            ["Furniture Restoration", "300–1000"]
        ]
    }
];


// Elements
let takeDiv = document.getElementById("takeServiceList");
let giveDiv = document.getElementById("giveServiceList");

// Generate both sections
serviceCategories.forEach(cat => {

    // TAKE SERVICE
    takeDiv.innerHTML += `
    <details>
        <summary>${cat.name}</summary>
        <table>
            <tr><th>Service</th><th>Charges (₹)</th></tr>
            ${cat.data.map(row => `<tr><td>${row[0]}</td><td>${row[1]}</td></tr>`).join("")}
        </table>
    </details>`;


    // GIVE SERVICE
    giveDiv.innerHTML += `
    <details>
        <summary>${cat.name}</summary>
        <button class="register-btn" onclick="openRegistrationForm('${cat.name}')">
            Register Now
        </button>
    </details>`;
});


// Switch sections
function showSection(id) {
    document.getElementById('takeService').style.display = "none";
    document.getElementById('giveService').style.display = "none";
    document.getElementById('registrationForm').style.display = "none";

    document.getElementById(id).style.display = "block";
}


// Open Registration Form
function openRegistrationForm(categoryName) {
    document.getElementById("giveService").style.display = "none";
    document.getElementById("registrationForm").style.display = "block";

    // Auto-fill the selected category
    document.getElementById("serviceCategory").value = categoryName;
}


// Back button
function goBack() {
    document.getElementById("registrationForm").style.display = "none";
    document.getElementById("giveService").style.display = "block";
}


// Submit Form
document.getElementById("providerForm").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Registration submitted successfully!");
    goBack();
});