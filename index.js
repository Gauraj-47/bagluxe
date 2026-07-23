let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("cartCount").innerText = cart.length;

const buttons = document.querySelectorAll(".cart-btn");

buttons.forEach(button => {

    button.addEventListener("click", function(){

        const product = this.closest(".proDetails");

        const item = {
            name: product.dataset.name,
            price: product.dataset.price
        };

        cart.push(item);

        localStorage.setItem("cart", JSON.stringify(cart));

        document.getElementById("cartCount").innerText = cart.length;

    });

});

document.getElementById("contactForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (subject === "") {
        alert("Please enter the subject.");
        return;
    }

    if (message === "") {
        alert("Please enter your message.");
        return;
    }

    alert("Form submitted successfully!");
    document.getElementById("contactForm").reset();

});

