const products = [

{
    id:1,
    title:"iPhone 15",
    price:"₹79,999",

    image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1000&auto=format&fit=crop",

    desc:"Latest Apple iPhone 15"
},

{
    id:2,
    title:"Gaming Laptop",
    price:"₹65,999",

    image:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=1000&auto=format&fit=crop",

    desc:"High performance gaming laptop"
},

{
    id:3,
    title:"Nike Shoes",
    price:"₹4,999",

    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop",

    desc:"Comfortable stylish shoes"
},

{
    id:4,
    title:"Smart Watch",
    price:"₹2,999",

    image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",

    desc:"Fitness smart watch"
},

{
    id:5,
    title:"Headphones",
    price:"₹1,999",

    image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",

    desc:"Wireless headphones"
},

{
    id:6,
    title:"Samsung TV",
    price:"₹39,999",

    image:"https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=1000&auto=format&fit=crop",

    desc:"4K Ultra HD Smart TV"
}

];

const productContainer =
document.getElementById('product-container');

const cartCount =
document.getElementById('cart-count');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

updateCart();

function displayProducts(items){

    productContainer.innerHTML = "";

    items.forEach(product => {

        productContainer.innerHTML += `

        <div class="product-card">

            <img src="${product.image}"
            onclick="showDetails(${product.id})">

            <div class="product-info">

                <h3>${product.title}</h3>

                <p class="price">${product.price}</p>

                <div class="buttons">

                    <button class="cart-btn"
                    onclick="addToCart(${product.id})">

                    Add To Cart

                    </button>

                    <button class="buy-btn">

                    Buy Now

                    </button>

                </div>

            </div>

        </div>

        `;
    });
}

function addToCart(id){

    cart.push(id);

    localStorage.setItem('cart',
    JSON.stringify(cart));

    updateCart();

    alert("Product Added To Cart ✅");
}

function updateCart(){

    cartCount.innerText = cart.length;
}

function searchProducts(){

    const searchValue =
    document.getElementById('searchInput')
    .value
    .toLowerCase();

    const filteredProducts =
    products.filter(product =>

    product.title
    .toLowerCase()
    .includes(searchValue)

    );

    displayProducts(filteredProducts);
}

function showDetails(id){

    const product =
    products.find(item => item.id === id);

    document.getElementById('modalImage').src =
    product.image;

    document.getElementById('modalTitle').innerText =
    product.title;

    document.getElementById('modalPrice').innerText =
    product.price;

    document.getElementById('modalDesc').innerText =
    product.desc;

    document.getElementById('productModal').style.display =
    'flex';
}

function closeModal(){

    document.getElementById('productModal').style.display =
    'none';
}

window.onclick = function(e){

    const modal =
    document.getElementById('productModal');

    if(e.target === modal){

        closeModal();
    }
}

displayProducts(products);