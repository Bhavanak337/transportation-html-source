// Transportation Portal JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("TransportGo website loaded successfully");

    const bookRideButton =
        document.getElementById("bookRideBtn");

    // Book Ride Button
    if (bookRideButton) {

        bookRideButton.addEventListener("click", function () {

            alert(
                "Welcome to TransportGo! " +
                "Ride booking will be available soon."
            );

        });

    }

    // Navigation Links
    const navigationLinks =
        document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            console.log(
                "Navigation clicked:",
                link.textContent
            );

        });

    });

});
