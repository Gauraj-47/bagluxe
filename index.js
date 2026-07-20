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



