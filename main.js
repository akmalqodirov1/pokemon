let container = document.getElementById(`products-list`)

const showProducts = (data) => {
    container.innerHTML = data.map(item => `
        <div class="container">
            <div class="box">
                <h3 class="item">${item.name}</h3>
                <img src="${item.img}" alt="">
                <p class="text">${item.type}</p>
                <h4 class="count-text">${item.candy_count}</h4>
                <p class="textRed">${item.weaknesses}</p>
            </div>
        </div>
    `).join("");
};

showProducts(pokemons)

let searchInput = document.getElementById(`searchInput`)

searchInput.addEventListener(`input` , (e) => {
    let value = e.target.value.toLowerCase()

    let filtered = pokemons.filter(item => 
        item.name.toLowerCase().includes(value)
    )

    showProducts(filtered)
})

let allInput = document.getElementById(`all`)

allInput.addEventListener(`input` , (e) => {
    let valueAll = e.target.value.toLowerCase()

    let filteredByAll = pokemons.filter((item) => {
        let weaknessesStr = Array.isArray(item.weaknesses) 
            ? item.weaknesses.join(" ").toLowerCase() 
            : (item.weaknesses || "").toLowerCase();

        return weaknessesStr.includes(valueAll);
    });

    showProducts(filteredByAll)
})

let sort = document.getElementById(`sort`)

sort.addEventListener(`input` , (e) => {
    let valueSort = e.target.value.toLowerCase()

    if (valueSort === "az") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (valueSort === "za") {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
    }


    showProducts(valueSort)

})