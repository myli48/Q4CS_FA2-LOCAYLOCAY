function calculateSubtotal(order, quantity) {
    var price;
    
    switch(order) {
        case "Chicken":
            price = 75;
            break;
        case "Pork":
            price = 85;
            break;
        case "Beef":
            price = 105;
            break;
        default:
            return "Item not found";
    }
    
    return price * quantity;
}

function calculateDiscount(total, custType) {
    if (custType === "Student") {
        return total * 0.20;
    } else {
        return 0;
    }
}

//number 2
function printReceipt() {
    // number 3
    var fname = document.getElementById("fname").value;
    var gndS = document.getElementById("GndS").value;
    var order = document.getElementById("order").value;
    var quantity = document.getElementById("quantity").value;
    var type = document.getElementById("type").value;

    // Calculate subtotal
    var subtotal = calculateSubtotal(order, quantity);
    
    // Calculate discount
    var discount = calculateDiscount(subtotal, type);
    
    // Calculate total
    var total = subtotal - discount;

    // Get order display with price
    var orderDisplay;
    switch(order) {
        case "Chicken":
            orderDisplay = "Chicken meal (PHP 75)";
            break;
        case "Pork":
            orderDisplay = "Pork meal (PHP 85)";
            break;
        case "Beef":
            orderDisplay = "Beef meal (PHP 105)";
            break;
        default:
            orderDisplay = "item not found";
    }

    // Populate receipt fields
    document.getElementById("receipt-name").textContent = fname;
    document.getElementById("receipt-grade").textContent = gndS;
    document.getElementById("receipt-order").textContent = orderDisplay;
    document.getElementById("receipt-quantity").textContent = quantity;
    document.getElementById("receipt-subtotal").textContent = subtotal;
    document.getElementById("receipt-discount").textContent = discount;
    document.getElementById("receipt-total").textContent = total;

    // Show the receipt
    document.getElementById("receipt").style.display = "block";
    
    return false; // Prevent form submission
}
