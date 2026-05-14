const produtcse = document.getElementById('products');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModal');

async function fetchProducts() {
  try {
    const pasuxi = await fetch('https://fakestoreapi.com/products');
    const products = await pasuxi.json();

    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p class="price">$${product.price}</p>
        <button onclick="showProduct(${product.id})">See More</button>
      `;

      produtcse.appendChild(card);
    });
  } catch (error) {
    produtcse.innerHTML = '<p>პროდუქტების ჩატვირთვა ვერ მოხერხდა.</p>';
    console.error(error);
  }
}

async function showProduct(id) {
  try {
    const pasuxi = await fetch(`https://fakestoreapi.com/products/${id}`);
    const product = await pasuxi.json();

    modalBody.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h2>${product.title}</h2>
      <p>${product.description}</p>
      <p class="price">$${product.price}</p>
    `;

    modal.classList.remove('hidden');
  } catch (error) {
    console.error(error);
  }
}

closeModalBtn.addEventListener('click', () => {
  modal.classList.add('hidden');
});

modal.addEventListener('click', event => {
  if (event.target === modal) {
    modal.classList.add('hidden');
  }
});

fetchProducts();