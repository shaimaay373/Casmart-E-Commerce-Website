document.addEventListener("DOMContentLoaded", function () {
    const productTable = document.querySelector("#product-table tbody");
    const addProductBtn = document.getElementById("add-product-btn");

    
    let products = [];
    renderProducts(products);

   
    function renderProducts(data) {
        productTable.innerHTML = "";
        data.forEach((product) => {
            const row = `
                <tr>
                    <td><img src="${product.image || 'images/default.jpg'}" alt="${product.name}" width="50"></td>
                    <td>${product.name}</td>
                    <td>$${product.price}</td>
                    <td>
                        <button class="edit-btn" data-product-id="${product.id}">Edit</button>
                        <button class="view-btn" data-product-id="${product.id}">View Details</button>
                        <button class="delete-btn" data-product-id="${product.id}">Delete</button>
                    </td>
                </tr>
            `;
            productTable.insertAdjacentHTML("beforeend", row);
        });
    }

   
    addProductBtn.addEventListener("click", function () {
        showAddProductPopup();
    });

    
    function showAddProductPopup(product = null) {
        const popupHtml = `
            <div id="add-product-popup" class="popup">
                <div class="popup-content">
                    <h2>${product ? "Edit Product" : "Add Product"}</h2>
                    <form id="add-product-form">
                        <label for="add-image">Image:</label>
                        <input type="file" id="add-image" accept="image/*" ${product ? "" : "required"}><br><br>
                        
                        <label for="add-name">Name:</label>
                        <input type="text" id="add-name" placeholder="Enter Product Name" value="${product ? product.name : ""}" required><br><br>

                        <label for="add-price">Price:</label>
                        <input type="number" id="add-price" placeholder="Enter Price" value="${product ? product.price : ""}" min="0" required><br><br>

                        <button type="submit">${product ? "Save Changes" : "Add"}</button>
                        <button type="button" id="cancel-add">Cancel</button>
                    </form>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', popupHtml);

        const form = document.getElementById("add-product-form");
        const cancelButton = document.getElementById("cancel-add");

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            saveAddProduct(product);
        });

        cancelButton.addEventListener("click", function () {
            document.getElementById("add-product-popup").remove();
        });
    }

    // Function to save or update product
    function saveAddProduct(existingProduct) {
        const imageInput = document.getElementById("add-image");
        const nameInput = document.getElementById("add-name");
        const priceInput = document.getElementById("add-price");

        const name = nameInput.value.trim();
        const price = priceInput.value.trim();

        // Validate inputs
        if (!name || !price || isNaN(Number(price)) || Number(price) < 0) {
            alert("Please fill in all fields with valid data. Price cannot be negative.");
            return;
        }

        if (!isNaN(name)) {
            alert("Product name must not be a number.");
            return;
        }

        const numPrice = Number(price);
        let imageUrl = "images/default.jpg"; // Set default image

        if (imageInput.files.length > 0) {
            imageUrl = URL.createObjectURL(imageInput.files[0]);
        }

        const newProduct = {
            id: existingProduct ? existingProduct.id : Date.now().toString(),
            name: name,
            price: numPrice,
            image: imageUrl
        };

        if (existingProduct) {
            // Update the existing product
            const productIndex = products.findIndex(p => p.id === existingProduct.id);
            if (productIndex !== -1) {
                products[productIndex] = newProduct;
            }
        } else {
           
            products.push(newProduct);
        }

        renderProducts(products);
        document.getElementById("add-product-popup").remove();
    }

    
    productTable.addEventListener("click", function (event) {
        const target = event.target;
        const productId = target.dataset.productId;

        if (target.classList.contains("delete-btn")) {
            products = products.filter(p => p.id !== productId);
            renderProducts(products);
        }

        if (target.classList.contains("edit-btn")) {
            const productToEdit = products.find(p => p.id === productId);
            showAddProductPopup(productToEdit);
        }

        if (target.classList.contains("view-btn")) {
            const productToView = products.find(p => p.id === productId);
            showViewDetailsPopup(productToView);
        }
    });

    
    function showViewDetailsPopup(product) {
        const popup = document.createElement('div');
        popup.id = 'view-details-popup';
        popup.className = 'popup';
        popup.innerHTML = `
            <div class="popup-content">
                <h2>Product Details</h2>
                <img src="${product.image || 'images/default.jpg'}" alt="${product.name}" width="150"><br>
                <p><strong>Name:</strong> ${product.name}</p>
                <p><strong>Price:</strong> $${product.price}</p>
                <button id="close-view">Close</button>
            </div>
        `;
        document.body.appendChild(popup);
        document.getElementById('close-view').addEventListener('click', () => popup.remove());
    }

  
    const logoutBtn = document.getElementById("logout-btn");

    logoutBtn.addEventListener("click", function () {
      
        window.location.href = "login.html";  
    });
});
