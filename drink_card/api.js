let allProducts = [];

const loadAllproduct = () => {
    fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=a")
        .then((res) => res.json())
        .then((data) => {
            if (!data.drinks) {
                console.error("No data found!");
                return;
            }

            allProducts = data.drinks.map(product => ({
                ...product,
                price: Math.floor(Math.random() * 100) + 1 
            })); 

            displayProduct(allProducts);
        })
        .catch(err => console.error("API Error:", err));
};

const displayProduct = (products) => {
    const productsContainer = document.getElementById("product_container");
    productsContainer.innerHTML = "";

    if (!products || products.length === 0) {
        productsContainer.innerHTML = "<h5>No Products Found</h5>";
        return;
    }

    products.forEach((product) => {
        const div = document.createElement("div");
        div.classList.add("card");
        div.innerHTML = `
            <img class="card-img" src="${product.strDrinkThumb}" alt="Product Image">
            <h5>${product.strDrink}</h5>
            <h3>Price: $${product.price}</h3> 
            <p>${product.strInstructions?.slice(0, 50) || "No description available"}...</p>
            <button class="btn btn-info btn-sm" onclick="silgleProduct('${product.idDrink}')">Details</button>
            <button class="btn btn-success btn-sm" onclick="handleAddToCart('${product.strDrink}', ${product.price})">Add to Cart</button>
        `;
        productsContainer.appendChild(div);
    });
};

const handleAddToCart = (name, price) => {
    const cartCount = document.getElementById("count");
    const convert = parseInt(cartCount.innerText);

    if (convert >= 7) {
        alert("You cannot add more than 7 products to the cart!");
        return;
    }

    cartCount.innerText = convert + 1;

    const container = document.getElementById("card_main_cintainer");
    const div = document.createElement("div");

    div.classList.add("cart_info");
    div.innerHTML = `
        <p>${name}</p>
        <h3 class="price">${price}</h3>
    `;
    container.appendChild(div);
    updatePrice();
};

const updatePrice = () => {
    const allPrice = document.getElementsByClassName("price");
    let total = 0;
    for (const element of allPrice) {
        total += parseFloat(element.innerText);
    }
    document.getElementById("add_total").innerText = total.toFixed(2);
};

const silgleProduct = (id) => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then((res) => res.json())
        .then((data) => {
            const product = data.drinks[0];
            
            
            document.getElementById("modalTitle").innerText = product.strDrink;
            document.getElementById("modalImg").src = product.strDrinkThumb;
            document.getElementById("modalCategory").innerText = product.strCategory;
            document.getElementById("modalAlcoholic").innerText = product.strAlcoholic;
            document.getElementById("modalInstructions").innerText = product.strInstructions;

           
            const myModal = new bootstrap.Modal(document.getElementById("productModal"));
            myModal.show();
        });
};

const handleSearch = () => {
    const searchValue = document.getElementById("search_field").value.toLowerCase();
    const filteredProducts = allProducts.filter((product) =>
        product.strDrink.toLowerCase().includes(searchValue)
    );
    displayProduct(filteredProducts);
};


loadAllproduct();
