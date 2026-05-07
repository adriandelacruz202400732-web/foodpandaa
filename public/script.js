async function loadFoods(){

  const response = await fetch('/api/foods');

  const foods = await response.json();

  const foodsContainer = document.getElementById('foods');

  foodsContainer.innerHTML = '';

  foods.forEach(food => {

    foodsContainer.innerHTML += `

      <div class="card">

        <img src="https://picsum.photos/300/200?random=${food.id}">

        <div class="card-content">

          <h3>${food.name}</h3>

          <div class="restaurant">
            ${food.restaurant}
          </div>

          <div class="price">
            ₱${food.price}
          </div>

          <button class="btn" onclick="buyFood(${food.id})">
            Buy Now
          </button>

          <div class="actions">

            <button class="btn edit-btn"
              onclick="editFood(${food.id})">

              Edit

            </button>

            <button class="btn delete-btn"
              onclick="deleteFood(${food.id})">

              Delete

            </button>

          </div>

        </div>

      </div>

    `;
  });

}

async function addFood(){

  const name = document.getElementById('name').value;

  const restaurant =
    document.getElementById('restaurant').value;

  const price =
    document.getElementById('price').value;

  await fetch('/api/foods', {

    method:'POST',

    headers:{
      'Content-Type':'application/json'
    },

    body:JSON.stringify({
      name,
      restaurant,
      price
    })

  });

  loadFoods();

  document.getElementById('name').value = '';
  document.getElementById('restaurant').value = '';
  document.getElementById('price').value = '';

}

async function deleteFood(id){

  await fetch(`/api/foods/${id}`, {
    method:'DELETE'
  });

  loadFoods();

}

async function editFood(id){

  const name = prompt('New food name:');

  const restaurant = prompt('New restaurant:');

  const price = prompt('New price:');

  await fetch(`/api/foods/${id}`, {

    method:'PUT',

    headers:{
      'Content-Type':'application/json'
    },

    body:JSON.stringify({
      name,
      restaurant,
      price
    })

  });

  loadFoods();

}

async function buyFood(id){

  await fetch(`/api/buy/${id}`, {
    method:'POST'
  });

  loadReceipt();

  alert('Order placed!');

}

async function loadReceipt(){

  const response = await fetch('/api/receipt');

  const data = await response.json();

  const receipt =
    document.getElementById('receiptData');

  if(data.message){

    receipt.innerHTML = data.message;

    return;

  }

  receipt.innerHTML = `

    <p><strong>Item:</strong> ${data.item}</p>

    <p><strong>Restaurant:</strong>
      ${data.restaurant}
    </p>

    <p><strong>Price:</strong>
      ₱${data.price}
    </p>

    <p><strong>Date:</strong>
      ${new Date(data.date).toLocaleString()}
    </p>

  `;
}

loadFoods();
loadReceipt();