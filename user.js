const userCard = document.getElementById('userCard');

async function fetchUser() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/3');
    const user = await response.json();

    const fullAddress = `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`;

    userCard.innerHTML = `
      <div class="user-card">
        <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="User Avatar">

        <div class="user-info">
          <h2>${user.name}</h2>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Address:</strong> ${fullAddress}</p>
          <p><strong>Company:</strong> ${user.company.name}</p>
          <p class="quote">"${user.company.catchPhrase}"</p>
        </div>
      </div>
    `;
  } catch (error) {
    userCard.innerHTML = '<p>მომხმარებლის ინფორმაციის ჩატვირთვა ვერ მოხერხდა.</p>';
    console.error(error);
  }
}

fetchUser();
