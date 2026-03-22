const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
// Sample product data
const products = [ 
    {name: "debloton", price: 500000, Image: "photos/debloton.png", link: "./debloton.html"},
    {name: "Luxury Villa", price: 1500000, Image: "photos/villa.png", link: "./villa.html"},
    {name: "Modern Apartment", price: 800000, Image: "photos/Apartment1.png", link: "./apartment.html"},
    {name: "Cozy Cottage", price: 600000, Image: "photos/cottage.png", link: "./cottage.html"},
    {name: "Spacious Townhouse", price: 1200000, Image: "photos/townhouse.png", link: "./townhouse.html"},
    {name: "Beachfront Property", price: 2500000, Image: "photos/beachfront.png", link: "./beachfront.html"},
    {name: "Mountain Retreat", price: 1800000, Image: "photos/mountain.png", link: "./mountain.html"},
    {name: "Historic Manor", price: 2000000, Image: "photos/manor.png", link: "./manor.html"},
    {name: "Downtown Loft", price: 1000000, Image: "photos/loft.png", link: "./loft.html"},
    {name: "Rural Farmhouse", price: 1200000, Image: "photos/farmhouse.png", link: "./farmhouse.html"},
];
searchForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const query = searchInput.value.trim();// Check if the search query is empty

    if (query === "") {
        searchResults.innerHTML = "<p>Please enter a search term.</p>";
        return;// Exit the function if the search query is empty
    }
    const results = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
    );// Check if any results were found
    if (results.length === 0) {
        searchResults.innerHTML = "<p>No results found.</p>";
    }// Display the search results
    searchResults.innerHTML = results.map(product => `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p>Price: $${product.price}</p>
            ${product.Image ? `<img src="${product.Image}" width="150">` : ""}
            <a href="${product.link}">View Details</a>
        </div>
    `).join("");
});
const profileBtn = document.getElementById('profileBtn');
const dropdownMenu = document.getElementById('dropdownMenu');
profileBtn.addEventListener('click', () => {
    dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
});
document.addEventListener('click', (event) => {
    if (!profileBtn.contains(event.target) && !dropdownMenu.contains(event.target)) {
        dropdownMenu.style.display = 'none';
    }
});
