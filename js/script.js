
document.addEventListener("DOMContentLoaded", function () {

     //   MOBILE NAVIGATION MENU
    

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isExpanded = navLinks.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isExpanded);

        });

    }


     //ORDER BUTTON FUNCTIONALITY
    

    const orderButtons = document.querySelectorAll(".order-btn");

    orderButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const itemName = button.getAttribute("data-item");

            alert(
                "Thank you for choosing Tasty Bites! You selected " +
                itemName +
                "."
            );

        });

    });


    // Contact Form Validation

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            // Prevent page reload
            event.preventDefault();

            // Get input values
            const name = document.getElementById("fullName").value.trim();

            const email = document.getElementById("email").value.trim();

            const phone = document.getElementById("phone").value.trim();

            const message = document.getElementById("message").value.trim();

            const formMessage = document.getElementById("formMessage");


            // Check empty fields
            if (
                name === "" ||
                email === "" ||
                phone === "" ||
                message === ""
            ) {

                formMessage.style.color = "red";

                formMessage.textContent =
                    "Please fill in all the fields.";

                return;

            }


            // Validate email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                formMessage.style.color = "red";

                formMessage.textContent =
                    "Please enter a valid email address.";

                return;

            }


            // Validate phone number
            const phonePattern = /^[0-9]{10}$/;

            if (!phonePattern.test(phone)) {

                formMessage.style.color = "red";

                formMessage.textContent =
                    "Please enter a valid 10-digit phone number.";

                return;

            }


            // Display success message
            formMessage.style.color = "#347A39";

            formMessage.textContent =
                "Thank you! Your message has been submitted successfully.";


            // Clear form fields
            contactForm.reset();

        });

    }

});
