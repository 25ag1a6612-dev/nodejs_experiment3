document.addEventListener('DOMContentLoaded', function() {

    const addToCartButton = document.getElementById('addToCart');
    const checkoutButton = document.getElementById('checkout');
    const quantityInput = document.getElementById('quantity');

    function validateQuantity() {
        const quantity = parseInt(quantityInput.value);

        if (isNaN(quantity) || quantity < 1) {
            alert("Please enter a valid quantity (greater than 0)");
            quantityInput.focus();
            return false;
        }

        return true;
    }

    addToCartButton.addEventListener('click', function() {
        if (validateQuantity()) {
            alert("Item added to cart successfully!");
        }
    });

    checkoutButton.addEventListener('click', function() {
        if (validateQuantity()) {
            alert("Proceeding to checkout...");
        }
    });

});