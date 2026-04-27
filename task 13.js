function validateForm(event) {

    // Stop page reload (VERY IMPORTANT)
    event.preventDefault();

    let name = document.getElementById("name").value;
    let father = document.getElementById("father").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let success = document.getElementById("success");

    // Validation
    if (name === "" || father === "" || email === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Invalid email format!");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters!");
        return;
    }

    // SUCCESS POPUP
    alert("Form submitted successfully ✅");

    success.innerText = "Form submitted successfully ✅";
    success.style.color = "green";

    console.log("Name:", name);
    console.log("Father:", father);
    console.log("Email:", email);
    console.log("Password:", password);

    // 🔥 RESET FORM (IMPORTANT FIX)
    document.querySelector("form").reset();
}