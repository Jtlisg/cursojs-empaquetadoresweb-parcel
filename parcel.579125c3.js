// Obteniendo el elemento del dom
const $app = document.getElementById("app");
// Agregando la api en nuestra variable
const API = "https://api.escuelajs.co/api/v1/products?offset=1&limit=11";
const main = async ()=>{
    const response = await fetch(API);
    const products = await response.json();
    const output = products?.map((product)=>{
        return `
            <article class="Card">
            <img src="${product.images[0]}">
            <h2>
                ${product.title} <small>Precio $ ${product.price}</small>          
            </h2>
            </article>
        `;
    }).join('');
    let newItem = document.createElement("section");
    newItem.classList.add("Items");
    newItem.innerHTML = output;
    $app.appendChild(newItem);
};
main();

//# sourceMappingURL=parcel.579125c3.js.map
