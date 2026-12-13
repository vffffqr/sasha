const watches=[
{name:"Royal Gold",price:185000,image:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700",description:"Золотий корпус · Автомат"},
{name:"Black Diamond",price:245000,image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700",description:"Чорний корпус · Сапфірове скло"},
{name:"Classic Silver",price:320000,image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",description:"Срібний корпус · Преміум"},
{name:"Golden Elite",price:410000,image:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700",description:"Золотий дизайн · Елегантність"},
{name:"Royal Black",price:275000,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",description:"Чорний циферблат · Класика"},
{name:"Silver Master",price:350000,image:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700",description:"Сталевий корпус · Luxury"}
];

const container=document.getElementById("products");

watches.forEach((watch,index)=>{
container.innerHTML+=`
<div class="product">
<img src="${watch.image}" alt="${watch.name}">
<h2>${watch.name}</h2>
<p>${watch.description}</p>
<div class="price">₴${watch.price.toLocaleString("uk-UA")}</div>
<button onclick="addToCart(${index})">ДОДАТИ В КОШИК</button>
</div>`;
});
function addToCart(index){
let cart=JSON.parse(localStorage.getItem("royalCart"))||[];
let item=cart.find(x=>x.name===watches[index].name);
if(item)item.quantity++;
else cart.push({...watches[index],quantity:1});
localStorage.setItem("royalCart",JSON.stringify(cart));
alert("Годинник додано до кошика!");
}
let cart=JSON.parse(localStorage.getItem("royalCart"))||[];

function renderCart(){
const container=document.getElementById("cart-items");
container.innerHTML="";
let total=0;

if(cart.length===0){
container.innerHTML='<div class="empty">Ваш кошик поки порожній.<br><br><a href="catalog.html" style="color:#d5ad62">Перейти до каталогу</a></div>';
document.getElementById("total").textContent="Разом: ₴0";
return;
}

cart.forEach((item,index)=>{
total+=item.price*item.quantity;
container.innerHTML+=`
<div class="item">
<img src="${item.image}" alt="${item.name}">
<div>
<h3>${item.name}</h3>
<p>₴${item.price.toLocaleString("uk-UA")}</p>
</div>
<div class="controls">
<button onclick="changeQuantity(${index},-1)">−</button>
<span>${item.quantity}</span>
<button onclick="changeQuantity(${index},1)">+</button>
<button class="remove" onclick="removeItem(${index})">Видалити</button>
</div>
</div>`;
});

document.getElementById("total").textContent="Разом: ₴"+total.toLocaleString("uk-UA");
}
function save(){
localStorage.setItem("royalCart",JSON.stringify(cart));
renderCart();
}

function changeQuantity(index,value){
cart[index].quantity+=value;
if(cart[index].quantity<=0)cart.splice(index,1);
save();
}

function removeItem(index){
cart.splice(index,1);
save();
}
function checkout(){
if(cart.length===0){
alert("Ваш кошик порожній!");
return;
}

let message="Вітаю! Хочу замовити:%0A";
cart.forEach(item=>{
message+=item.name+" x "+item.quantity+"%0A";
});
message+="Сума: ₴"+cart.reduce((sum,item)=>sum+item.price*item.quantity,0);

let phone="380XXXXXXXXX";
window.open("https://wa.me/"+phone+"?text="+message,"_blank");
}

renderCart();