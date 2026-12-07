var titles={home:"Lambunao Agri",products:"Products",guide:"Pesticide Guide",order:"Order/Inquiry",about:"About/Contact",delivery:"Delivery / Riders"};
var items=[
 {cat:"Pesticides",h:"Pesticide",n:"2,4-D",p:"₱402.50",img:"https://res.cloudinary.com/qxutb8v5/image/upload/v1795958406/Agricultural-Chemicals.webp"},
 
 {cat:"Insecticides",h:"Insecticide",n:"Brodan",p:"₱575.00/L",img:"https://res.cloudinary.com/qxutb8v5/image/upload/v1795958327/1.png"},
 
 {cat:"Fertilizer",h:"Fertilizer",n:"Urea 46-0-0 (50kg)",p:"₱1,450",img:"https://res.cloudinary.com/qxutb8v5/image/upload/v1795958306/Hebei-Hontai-Agricultural-Chemicals-and-Pesticides.jpg"},
 
 {cat:"Fertilizer",h:"Foliar Fertilizer",n:"Crop Giant 15-15-15",p:"₱350/kg",img:"https://res.cloudinary.com/qxutb8v5/image/upload/v1795958280/1795957836958.jpg"},
 
 {cat:"Herbicides",h:"Herbicides",n:"Spitfire 480SL",p:"₱522.50",img:"https://res.cloudinary.com/qxutb8v5/image/upload/v1795958268/dawn.png"},
 
 {cat:"Fungicides",h:"Fungicide",n:"Funguran",p:"₱780/kg",img:"https://res.cloudinary.com/qxutb8v5/image/upload/v1795958254/luna-exp-500x500.jpg"}
];
var cats=["All","Pesticides","Insecticides","Fertilizer","Herbicides","Fungicides"],cur="All",cart=0;
function go(id){
  document.querySelectorAll(".page").forEach(function(s){s.classList.toggle("active",s.id===id)});
  document.getElementById("title").textContent=titles[id];
  document.getElementById("hbtn").textContent=id==="home"?"☰":"✕";
  location.hash=id;window.scrollTo(0,0);
}
function render(){
  var q=document.getElementById("q").value.toLowerCase();
  document.getElementById("chips").innerHTML=cats.map(function(c){
    return '<button class="'+(c===cur?"on":"")+'" onclick="cur=\''+c+'\';render()">'+c+'</button>'}).join("");
  document.getElementById("grid").innerHTML=items.filter(function(i){
    return (cur==="All"||i.cat===cur)&&(i.n+i.h+i.cat).toLowerCase().indexOf(q)>-1}).map(function(i){
    return '<div class="card"><h3>'+i.h+'</h3>'+(i.img?'<img src="'+i.img+'" alt="">':'<div style="height:110px;background:#f4f2ec;display:grid;place-items:center;font-size:40px">🧪</div>')+
    '<div class="nm">'+i.n+'</div><div class="pr">'+i.p+'</div><div class="btns"><button class="cart" onclick="add(\''+i.n+'\')">🛒</button><button class="buy" onclick="buy(\''+i.n+'\')">Buy</button></div></div>'}).join("");
}
function add(n){cart++;document.getElementById("count").textContent=cart}
function buy(n){document.getElementById("p").value=n;go("order")}
function send(e){
  e.preventDefault();

e.preventDefault();
  var t="Inquiry from "+n.value+" ("+c.value+"). Product: "+p.value+". Place: "+a.value+". "+m.value;
  document.getElementById("ok").textContent="Thank you! Your inquiry was sent.";
  e.target.reset();
}
render();
if(titles[location.hash.slice(1)])go(location.hash.slice(1));
