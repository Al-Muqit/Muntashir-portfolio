document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");

    if (!form || !feedback) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const inquiryType = document.getElementById("inquiryType").value;
        const message = document.getElementById("message").value.trim();

        const selectedMethod = document.querySelector('input[name="contactMethod"]:checked');
        const contactMethod = selectedMethod ? selectedMethod.value : "Email";

        const checkedInterests = Array.from(
            document.querySelectorAll('input[name="interests"]:checked')
        ).map(function (cb) {
            return cb.value;
        });

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 2) {
            showFeedback("Please enter your full name (at least 2 characters).", "error");
            return;
        }

        if (!emailPattern.test(email)) {
            showFeedback("Please enter a valid email address.", "error");
            return;
        }

        if (message.length < 10) {
            showFeedback("Please write a message of at least 10 characters.", "error");
            return;
        }

        const interestText = checkedInterests.length > 0 ? checkedInterests.join(", ") : "Not specified";

        showFeedback(
            "Thank you, " + name + "! Your message (" + inquiryType + ") has been validated. " +
            "Preferred contact: " + contactMethod + " | Interests: " + interestText + ".",
            "success"
        );

        form.reset();
    });

    form.addEventListener("reset", function () {
        feedback.className = "feedback-box";
        feedback.style.display = "none";
        feedback.textContent = "";
    });

    function showFeedback(text, type) {
        feedback.textContent = text;
        feedback.className = "feedback-box " + (type === "error" ? "feedback-error" : "feedback-success");
        feedback.style.display = "block";
    }
});