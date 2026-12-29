
/* =========================================
   PIXEL & BREW - PRIVATE HIRE FORM
   ========================================= */

   document.addEventListener("DOMContentLoaded", function () {

    const hireForm = document.getElementById("hire-form");

    const formMessage = document.getElementById("form-message");

    const eventDate = document.getElementById("event-date");

    const guestNumber = document.getElementById("guest-number");


    // Stop if the form does not exist on this page

    if (!hireForm) {
        return;
    }


    // Calculate the minimum booking date (28 days ahead)

    function getMinimumBookingDate() {

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        today.setDate(today.getDate() + 28);

        const year = today.getFullYear();

        const month = String(today.getMonth() + 1).padStart(2, "0");

        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }


    // Set the earliest permitted event date

    eventDate.min = getMinimumBookingDate();


    // Update the date restriction if the page remains open

    eventDate.addEventListener("change", function () {

        if (eventDate.value && eventDate.value < getMinimumBookingDate()) {

            eventDate.setCustomValidity(
                "Please select a date at least four weeks in advance."
            );

        } else {

            eventDate.setCustomValidity("");

        }

    });


    // Guest number validation

    guestNumber.addEventListener("input", function () {

        const guests = Number(guestNumber.value);

        if (guestNumber.value && guests > 60) {

            guestNumber.setCustomValidity(
                "The maximum venue capacity is 60 guests."
            );

        } else if (guestNumber.value && guests < 1) {

            guestNumber.setCustomValidity(
                "Please enter at least one guest."
            );

        } else {

            guestNumber.setCustomValidity("");

        }

    });


    // Handle form submission

    hireForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // Check browser validation

        if (!hireForm.checkValidity()) {

            hireForm.reportValidity();

            return;

        }


        // Collect form information

        const name = document.getElementById("customer-name").value.trim();

        const email = document.getElementById("customer-email").value.trim();

        const date = eventDate.value;

        const guests = Number(guestNumber.value);

        const eventType = document.getElementById("event-type").value;

        const details = document.getElementById("event-details").value.trim();


        // Additional validation

        if (name.length < 2) {

            formMessage.textContent =
                "Please enter your full name.";

            formMessage.className = "form-message error";

            document.getElementById("customer-name").focus();

            return;

        }


        if (date < getMinimumBookingDate()) {

            formMessage.textContent =
                "Please choose an event date at least four weeks in advance.";

            formMessage.className = "form-message error";

            eventDate.focus();

            return;

        }


        if (guests < 1 || guests > 60) {

            formMessage.textContent =
                "The number of guests must be between 1 and 60.";

            formMessage.className = "form-message error";

            guestNumber.focus();

            return;

        }


        // Format the date for the enquiry email

        const formattedDate = new Date(date + "T12:00:00")
            .toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });


        // Prepare the email content

        const subject = "Private Hire Enquiry - Pixel & Brew";

        const emailBody = `
Hello Pixel & Brew Team,

I would like to enquire about booking your venue for a private event.

CUSTOMER DETAILS

Name: ${name}
Email: ${email}

EVENT DETAILS

Event type: ${eventType}
Preferred date: ${formattedDate}
Number of guests: ${guests}

ADDITIONAL INFORMATION

${details || "No additional information provided."}


I understand that private hire requires at least four weeks' advance notice and a £100 deposit.

Please contact me to discuss availability and booking arrangements.

Kind regards,
${name}
`;


        // Build the email link

        const mailtoLink =
            "mailto:hello@pixelandbrew.example" +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(emailBody);


        // Show feedback to the visitor

        formMessage.textContent =
            "Your enquiry is ready! Your email application will now open. Please review and send your email.";

        formMessage.className = "form-message success";


        // Open the visitor's email application

        window.location.href = mailtoLink;

    });

});
