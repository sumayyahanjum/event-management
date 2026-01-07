document.addEventListener("DOMContentLoaded", function () {
    const buyButton = document.getElementById("buyButton");

    buyButton.addEventListener("click", function () {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("pho").value.trim();
        const ticketType = document.getElementById("ticketType").value;
        const currentDateTime = new Date().toLocaleString();

        if (!name || !email || !phone) {
            alert("Please fill out the contact form before buying a ticket.");
            return;
        }

        const templateParams = {
            user_name: name,
            user_email: email,
            user_phone: phone,
            ticket_type: ticketType,
            date_time: currentDateTime
        };

        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", templateParams)
            .then(function (response) {
                alert("Thank you for your purchase! Confirmation email sent.");
                // Optionally redirect or open payment page
            }, function (error) {
                alert("Email failed to send. Please try again.");
                console.error(error);
            });
    });

    document.getElementById("sendButton").addEventListener("click", function (event) {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("pho").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !phone || !message) {
            alert("Please fill in all the fields before submitting.");
            event.preventDefault();
        } else {
            alert("Message sent successfully! Thank you for reaching out.");
        }
    });
});
