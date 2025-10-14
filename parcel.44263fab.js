let $app=document.getElementById("app"),API="https://api.escuelajs.co/api/v1/products?offset=1&limit=11",main=async()=>{let a=await fetch("https://api.escuelajs.co/api/v1/products?offset=1&limit=11"),e=await a.json(),t=e?.map(a=>`
            <article class="Card">
            <img src="${a.images[0]}">
            <h2>
                ${a.title} <small>Precio $ ${a.price}</small>          
            </h2>
            </article>
        `).join(""),i=document.createElement("section");i.classList.add("Items"),i.innerHTML=t,$app.appendChild(i)};main();
//# sourceMappingURL=parcel.44263fab.js.map
