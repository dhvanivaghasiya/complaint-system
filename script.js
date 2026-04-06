// 🔥 Dynamic Data
const data = {
    A: {
        "Sector 1 - Computer Lab": ["Lab 1", "Lab 2"],
        "Sector 2 - Library": ["Reading Hall", "Server Room"]
    },
    B: {
        "Sector 3 - Hostel": ["Hostel Room 101", "WiFi Router Area"],
        "Sector 4 - Admin Block": ["Office Cabin", "Conference Hall"]
    }
};

// Elements
const zone = document.getElementById("zone");
const sector = document.getElementById("sector");
const spot = document.getElementById("spot");

// Zone change
zone.addEventListener("change", function () {

    sector.innerHTML = '<option value="">Select Sector</option>';
    spot.innerHTML = '<option value="">Select Spot</option>';

    if(this.value !== ""){
        let sectors = data[this.value];

        for(let key in sectors){
            sector.innerHTML += `<option value="${key}">${key}</option>`;
        }
    }
});

// Sector change
sector.addEventListener("change", function () {

    spot.innerHTML = '<option value="">Select Spot</option>';

    let selectedZone = zone.value;
    let selectedSector = this.value;

    if(selectedSector !== ""){
        let spots = data[selectedZone][selectedSector];

        spots.forEach(function(item){
            spot.innerHTML += `<option>${item}</option>`;
        });
    }
});