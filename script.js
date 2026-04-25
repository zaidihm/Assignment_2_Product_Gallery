const productGrid = document.getElementById("product-grid");
const productForm = document.getElementById("product-form");
const loadSampleButton = document.getElementById("load-sample-btn");
const loadingAlert = document.getElementById("loading-alert");

let nextId = 4;
const galleryImages = [
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80",
];

const getImageForId = (id) => galleryImages[(id - 1) % galleryImages.length];

let products = [
  {
    id: 1,
    title: "Wireless Headphones",
    description: "Comfortable over-ear headphones with rich bass and clear sound.",
    price: 59.99,
    image: getImageForId(1),
  },
  {
    id: 2,
    title: "Smart Watch",
    description: "Track your fitness, heart rate, and daily activity with ease.",
    price: 89.5,
    image: getImageForId(2),
  },
  {
    id: 3,
    title: "Portable Speaker",
    description: "Compact speaker with powerful audio and long-lasting battery.",
    price: 39.0,
    image: getImageForId(3),
  },
];

const createCardMarkup = (product) => `
  <div class="col">
    <div class="card h-100 shadow-sm">
      <img src="${product.image}" class="card-img-top" alt="${product.title}">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${product.title}</h5>
        <p class="card-text text-muted">${product.description}</p>
        <div class="mt-auto d-flex justify-content-between align-items-center">
          <span class="badge bg-primary">$${product.price.toFixed(2)}</span>
          <button class="btn btn-sm btn-danger delete-btn" data-id="${product.id}">Delete</button>
        </div>
      </div>
    </div>
  </div>
`;

const renderProducts = () => {
  productGrid.innerHTML = products.map((product) => createCardMarkup(product)).join("");
};

const setFieldValidation = (field, isValid) => {
  field.classList.toggle("is-invalid", !isValid);
};

const clearForm = () => {
  productForm.reset();
  ["product-name", "product-price", "product-description"].forEach((id) => {
    document.getElementById(id).classList.remove("is-invalid");
  });
};

const validateForm = (nameField, priceField, descriptionField) => {
  const hasValidName = nameField.value.trim().length > 0;
  const parsedPrice = Number(priceField.value);
  const hasValidPrice = Number.isFinite(parsedPrice) && parsedPrice > 0;
  const hasValidDescription = descriptionField.value.trim().length > 0;

  setFieldValidation(nameField, hasValidName);
  setFieldValidation(priceField, hasValidPrice);
  setFieldValidation(descriptionField, hasValidDescription);

  return {
    isValid: hasValidName && hasValidPrice && hasValidDescription,
    parsedPrice,
  };
};

const deleteProduct = (productId) => {
  products = products.filter((product) => product.id !== productId);
  renderProducts();
};

const fakeFetchSampleProducts = async () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: nextId++,
          title: "Gaming Mouse",
          description: "High precision gaming mouse with customizable RGB lights.",
          price: 29.99,
          image: getImageForId(nextId - 1),
        },
        {
          id: nextId++,
          title: "Mechanical Keyboard",
          description: "Tactile keyboard designed for speed, comfort, and durability.",
          price: 74.99,
          image: getImageForId(nextId - 1),
        },
      ]);
    }, 1000);
  });

productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameField = document.getElementById("product-name");
  const priceField = document.getElementById("product-price");
  const descriptionField = document.getElementById("product-description");

  const { isValid, parsedPrice } = validateForm(nameField, priceField, descriptionField);

  if (!isValid) {
    return;
  }

  const newProduct = {
    id: nextId++,
    title: nameField.value.trim(),
    description: descriptionField.value.trim(),
    price: parsedPrice,
    image: getImageForId(nextId - 1),
  };

  products.push({ ...newProduct });
  renderProducts();
  clearForm();
});

productGrid.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-btn");
  if (!deleteButton) {
    return;
  }

  const productId = Number(deleteButton.dataset.id);
  deleteProduct(productId);
});

loadSampleButton.addEventListener("click", async () => {
  loadingAlert.classList.remove("d-none");

  try {
    const sampleProducts = await fakeFetchSampleProducts();
    products.push(...sampleProducts);
    renderProducts();
  } catch (error) {
    loadingAlert.classList.remove("alert-info");
    loadingAlert.classList.add("alert-danger");
    loadingAlert.textContent = "Failed to load sample products. Please try again.";
  } finally {
    setTimeout(() => {
      loadingAlert.classList.add("d-none");
      loadingAlert.classList.remove("alert-danger");
      loadingAlert.classList.add("alert-info");
      loadingAlert.textContent = "Loading sample products, please wait...";
    }, 300);
  }
});

renderProducts();
