const dishes = [
  { name: '辣子鸡 🌶️', price: 120 },
  { name: '烤肉 🍖', price: 150 },
  { name: '宫保鸡丁 🥜', price: 130 },
  { name: '鱼香肉丝 🐟', price: 110 }
];

function showPage(id) {
  ['home','menu','cart','success'].forEach(p => {
    document.getElementById(p).style.display = (p===id)?'block':'none';
  });
  if (id==='menu') renderMenu();
  if (id==='cart') renderCart();
}

function renderMenu() {
  const list = document.getElementById('dishList');
  list.innerHTML = '';
  dishes.forEach(d => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<p>${d.name} - ${d.price} 毛</p><button class="button" onclick="addToCart('${d.name}',${d.price})">🛒 加入购物车</button>`;
    list.appendChild(card);
  });
}

function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem('cart')||'[]');
  cart.push({name, price});
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('已加入购物车 😊');
}

function renderCart() {
  const cart = JSON.parse(localStorage.getItem('cart')||'[]');
  const itemsDiv = document.getElementById('cartItems');
  const totalDiv = document.getElementById('total');
  const emptyMsg = document.getElementById('emptyMsg');
  itemsDiv.innerHTML = '';
  if (cart.length===0) {
    emptyMsg.style.display = 'block';
    totalDiv.textContent = '';
  } else {
    emptyMsg.style.display = 'none';
    cart.forEach(item=>{
      const card = document.createElement('div');
      card.className='card';
      card.innerHTML=`<p>${item.name} - ${item.price} 毛</p>`;
      itemsDiv.appendChild(card);
    });
    const total = cart.reduce((s,i)=>s+i.price,0);
    totalDiv.textContent = '总计：' + total + ' 毛';
  }
}

function checkout() {
  localStorage.setItem('cart','[]');
  showPage('success');
}

// init
showPage('home');