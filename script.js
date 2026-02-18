// ==============================
// EMAILJS INIT
// ==============================
(function () {
    if (typeof emailjs !== "undefined") {
        emailjs.init("aTXcCUs-6m72beHeE");
    }
})();

// ==============================
// GLOBAL STATE
// ==============================
let selectedProduct = null;
let selectedFlavors = [];
let selectedSize = "Mini";

// ==============================
// PRODUCT DATA
// ==============================
const data = {
    cookies: {
        flavors: {
            chocolate: "Rich chocolate chip cookie.",
            coffee: "Soft cookie infused with coffee flavor.",
            "dark-chocolate": "Deep cocoa flavor.",
            matcha: "Earthy matcha flavor.",
            oats: "Chewy oats cookie.",
            "red-velvet": "Classic red velvet."
        },
        prices: { Mini: 10, Regular: 35, Chunky: 45 }
    },
    crinkles: {
        flavors: {
            chocolate: "Fudgy chocolate crinkles.",
            matcha: "Soft matcha crinkles.",
            "red-velvet": "Red velvet crinkles."
        },
        price: 15
    },
    cupcakes: {
        flavors: {
            banana: "Moist banana cupcake.",
            chocolate: "Rich chocolate cupcake.",
            matcha: "Premium matcha cupcake.",
            "red-velvet": "Classic red velvet cupcake.",
            vanilla: "Soft vanilla cupcake."
        },
        prices: {
            banana: 25,
            chocolate: 25,
            matcha: 35,
            "red-velvet": 25,
            vanilla: 25
        }
    }
};

// ==============================
// INDEX PAGE
// ==============================
function goToOrder() {
    window.location.href = "order.html";
}

// ==============================
// ORDER PAGE
// ==============================
function saveCustomer() {

    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const facebook = document.getElementById("facebook").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const note = document.getElementById("note").value.trim();

    if (!name || !address || !contact) {
        alert("Please fill required fields.");
        return;
    }

    localStorage.setItem("customerData", JSON.stringify({
        name,
        address,
        facebook,
        contact,
        note
    }));

    window.location.href = "product.html";
}

// ==============================
// SELECT PRODUCT
// ==============================
function selectProduct(product) {

    selectedProduct = product;
    selectedFlavors = [];

    const grid = document.getElementById("flavorGrid");
    if (!grid) return;

    grid.innerHTML = "";

    const flavors = Object.keys(data[product].flavors);

    flavors.forEach(flavor => {

        const card = document.createElement("div");
        card.className = "flavor-card";

        card.innerHTML = `
            <img src="assets/${product}/${flavor}.png"
                 onerror="this.style.display='none'">
            <p>${flavor.replace("-", " ")}</p>
        `;

        card.onclick = function () {
            selectFlavor(flavor, card);
        };

        grid.appendChild(card);
    });

    const sizeSection = document.getElementById("sizeSection");
    if (sizeSection) {
        sizeSection.style.display =
            product === "cookies" ? "block" : "none";
    }

    updatePrice();
}

// ==============================
// SELECT FLAVOR
// ==============================
function selectFlavor(flavor, card) {

    if (selectedProduct === "cookies") {

        const index = selectedFlavors.indexOf(flavor);

        if (index > -1) {
            selectedFlavors.splice(index, 1);
            card.classList.remove("active");
        } else {
            selectedFlavors.push(flavor);
            card.classList.add("active");
        }

    } else {

        selectedFlavors = [flavor];

        document.querySelectorAll(".flavor-card")
            .forEach(c => c.classList.remove("active"));

        card.classList.add("active");
    }

    // 🔥 THIS IS WHAT YOU WERE MISSING
    const title = document.getElementById("flavorTitle");
    const desc = document.getElementById("flavorDescription");

    if (title) title.textContent = flavor.replace("-", " ");
    if (desc) desc.textContent = data[selectedProduct].flavors[flavor];

    updatePrice();
}


// ==============================
// SELECT SIZE
// ==============================
function selectSize(size) {
    selectedSize = size;

    document.querySelectorAll(".size-option")
        .forEach(opt => opt.classList.remove("active"));

    document.querySelectorAll(".size-option")
        .forEach(opt => {
            if (opt.textContent === size)
                opt.classList.add("active");
        });

    updatePrice();
}

// ==============================
// UPDATE PRICE
// ==============================
function updatePrice() {

    if (!selectedProduct || selectedFlavors.length === 0) return;

    let quantity = parseInt(document.getElementById("quantity").value);

    if (isNaN(quantity) || quantity < 3) {
        quantity = 3;
        document.getElementById("quantity").value = 3;
    }

    let pricePer = 0;
    let originalTotal = 0;
    let finalTotal = 0;

    if (selectedProduct === "cookies") {

        pricePer = data.cookies.prices[selectedSize];
        originalTotal = pricePer * quantity;
        finalTotal = originalTotal;

        if (selectedSize === "Regular") {
            if (quantity === 3) finalTotal = 100;
            else if (quantity === 6) finalTotal = 190;
            else if (quantity === 9) finalTotal = 280;
        }

        if (selectedSize === "Chunky") {
            if (quantity === 3) finalTotal = 130;
            else if (quantity === 6) finalTotal = 250;
            else if (quantity === 9) finalTotal = 360;
        }

    } else if (selectedProduct === "crinkles") {

        pricePer = data.crinkles.price;
        originalTotal = pricePer * quantity;
        finalTotal = originalTotal;

    } else {

        pricePer = data.cupcakes.prices[selectedFlavors[0]];
        originalTotal = pricePer * quantity;
        finalTotal = originalTotal;
    }

    // Show crossed price only if bundle applied
    const originalLine = document.getElementById("originalLine");
    const originalPrice = document.getElementById("originalPrice");

    if (originalLine && originalPrice) {
        if (originalTotal !== finalTotal) {
            originalPrice.textContent = originalTotal;
            originalLine.style.display = "block";
        } else {
            originalLine.style.display = "none";
        }
    }

    document.getElementById("finalPrice").textContent = finalTotal;
}

// ==============================
// GO TO SUMMARY
// ==============================
function goToSummary() {

    if (!selectedProduct || selectedFlavors.length === 0) {
        alert("Select product and flavor.");
        return;
    }

    const quantity = parseInt(document.getElementById("quantity").value);

    let pricePer;

    if (selectedProduct === "cookies") {
        pricePer = data.cookies.prices[selectedSize];
    } else if (selectedProduct === "crinkles") {
        pricePer = data.crinkles.price;
    } else {
        pricePer = data.cupcakes.prices[selectedFlavors[0]];
    }

    localStorage.setItem("productData", JSON.stringify({
        product: selectedProduct,
        flavor: selectedFlavors.join(", "),
        size: selectedProduct === "cookies" ? selectedSize : "N/A",
        quantity: quantity,
        pricePer: pricePer,
        total: parseInt(document.getElementById("finalPrice").textContent)
    }));

    window.location.href = "summary.html";
}

// ==============================
// LOAD SUMMARY
// ==============================
document.addEventListener("DOMContentLoaded", function () {

    if (window.location.pathname.includes("summary.html")) {

        const customerData = JSON.parse(localStorage.getItem("customerData"));
        const productData = JSON.parse(localStorage.getItem("productData"));

        if (!customerData || !productData) return;

        document.getElementById("sum-name").textContent = customerData.name || "-";
        document.getElementById("sum-contact").textContent = customerData.contact || "-";
        document.getElementById("sum-note").textContent = customerData.note || "None";

        document.getElementById("sum-product").textContent = productData.product;
        document.getElementById("sum-flavor").textContent = productData.flavor;
        document.getElementById("sum-size").textContent = productData.size;
        document.getElementById("pricePer").textContent = productData.pricePer;
        document.getElementById("total").textContent = productData.total;
    }
});

// ==============================
// SUBMIT ORDER
// ==============================
function submitOrder() {

    const customerData = JSON.parse(localStorage.getItem("customerData"));
    const productData = JSON.parse(localStorage.getItem("productData"));

    const distribution =
        document.getElementById("distributionNote")?.value || "";

    const formData = {
        name: customerData.name,
        address: customerData.address,
        facebook: customerData.facebook,
        contact: customerData.contact,
        note: customerData.note,
        distribution: distribution,
        product: productData.product,
        flavor: productData.flavor,
        size: productData.size,
        quantity: productData.quantity,
        pricePer: productData.pricePer,
        total: productData.total,
        time: new Date().toLocaleString()
    };

    emailjs.send("service_mc53jm1", "template_pxfqkli", formData)
        .then(() => {
            alert("Order sent successfully.");
            localStorage.clear();
            window.location.href = "index.html";
        })
        .catch(error => {
            console.error(error);
            alert("Email failed. Check EmailJS setup.");
        });
}
