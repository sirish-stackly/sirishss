document.querySelector('.btn-submit').addEventListener('click', function (e) {
    e.preventDefault(); // Stop page refresh

    // Select all input fields
    const name = document.querySelector('input[placeholder="Name"]');
    const email = document.querySelector('input[placeholder="Email"]');
    const mobile = document.querySelector('input[placeholder="Mobile number"]');
    const password = document.querySelector('input[placeholder="Password"]');

    let isValid = true;

    // Simple Validation Logic
    if (name.value.trim() === "") {
        alert("Please enter your name");
        isValid = false;
    }

    if (!email.value.includes("@")) {
        // This shows the error message in the HTML
        email.nextElementSibling.style.display = 'block';
        isValid = false;
    } else {
        email.nextElementSibling.style.display = 'none';
    }

    if (mobile.value.length < 10) {
        mobile.nextElementSibling.style.display = 'block';
        isValid = false;
    } else {
        mobile.nextElementSibling.style.display = 'none';
    }

    if (password.value.length < 8) {
        password.nextElementSibling.style.display = 'block';
        isValid = false;
    } else {
        password.nextElementSibling.style.display = 'none';
    }

    if (isValid) {
        console.log("Form Submitted Successfully!");
        // Redirect to login or dashboard
        // window.location.href = "login.html";
    }
});