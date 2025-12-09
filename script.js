
var cars = [
    ["Pagani Huayra", "$2,600,000", "720 HP", "Automatic", "2.8s", "Twin-turbo V12", "Excellent"],
    ["McLaren Senna", "$1,000,000", "800 HP", "Automatic", "2.7s", "V8 Twin-turbo", "Exceptional"],
    ["LaFerrari", "$1,400,000", "950 HP", "Automatic", "2.6s", "V12 + Electric", "Superb"],
    ["Aston Martin Valkyrie", "$3,000,000", "1,160 HP", "Automatic", "2.5s", "V12", "Track-focused"],
    ["Lamborghini Huracan", "$210,000", "610 HP", "Automatic", "3.2s", "V10", "Very Good"],
    ["Porsche 918 Spyder", "$845,000", "887 HP", "Automatic", "2.6s", "V8 + Electric", "Excellent"],
    ["Bugatti Veyron", "$1,700,000", "1,200 HP", "Automatic", "2.5s", "W16", "High-speed stable"],
    ["Ford GT500", "$70,000", "760 HP", "Manual", "3.5s", "V8", "Good"],
    ["Koenigsegg Jesko", "$3,000,000", "1,600 HP", "Automatic", "2.5s", "Twin-turbo V8", "Extreme"],
    ["Nissan GTR", "$115,000", "600 HP", "Automatic", "2.9s", "Twin-turbo V6", "Very Good"],
    ["BMW M3 Competition", "$75,000", "503 HP", "Automatic", "3.8s", "Inline-6", "Excellent"],
    ["Dodge Viper", "$95,000", "645 HP", "Manual", "3.4s", "V10", "Good"],
    ["Audi R8", "$150,000", "562 HP", "Automatic", "3.3s", "V10", "Very Good"],
    ["Ford GT (2017)", "$500,000", "647 HP", "Automatic", "3.0s", "V6 Twin-turbo", "Excellent"],
    ["Lamborghini Aventador", "$421,000", "730 HP", "Automatic", "2.9s", "V12", "Superb"]
];


function showDetails(carName) {
    var found = false;
    var i = 0;
    while (i < cars.length && !found) {
        if (cars[i][0] === carName) {
            alert(
                "Car: " + cars[i][0] +
                "\nPrice: " + cars[i][1] +
                "\nHorsepower: " + cars[i][2] +
                "\nTransmission: " + cars[i][3] +
                "\n0-60 mph: " + cars[i][4] +
                "\nEngine: " + cars[i][5] +
                "\nHandling: " + cars[i][6]
            );
            found = true;
        }
        i++;
    }
    if (!found) {
        alert("Details for " + carName + " are not available.");
    }
}

// Function for buying/inquiry
function inquire() {
    var email = prompt("Enter your email to inquire about this car:");
    if (email && email.indexOf("@") !== -1) {
        alert("Thank you! We will contact you at " + email + " regarding your inquiry.");
    } else if (email === null) {
        alert("Inquiry canceled.");
    } else {
        alert("Please enter a valid email.");
    }
}


window.addEventListener('DOMContentLoaded', function() {

    
    var detailsButtons = document.getElementsByClassName('details-btn');
    for (var i = 0; i < detailsButtons.length; i++) {
        (function(i) {
            var button = detailsButtons[i];
            var carName = button.parentNode.getElementsByTagName('h3')[0].innerText;
            button.addEventListener('click', function() {
                showDetails(carName);
            });
        })(i);
    }

    
    var buyButtons = document.getElementsByClassName('buy-btn');
    for (var i = 0; i < buyButtons.length; i++) {
        buyButtons[i].addEventListener('click', inquire);
    }

    var header = document.getElementsByTagName('h1')[0];
    var visible = true;
    setInterval(function() {
        if (visible) {
            header.style.color = "red";
        } else {
            header.style.color = "black";
        }
        visible = !visible;
    }, 2000);
});
