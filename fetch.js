const container = document.getElementById("pcProducts");

  fetch("https://dummyjson.com/products/category/laptops")
    .then(res => res.json())
    .then(data => {
      let html = "";

      data.products.forEach(product => {
        html += `
          <div class="col-md-4 col-lg-3">
            <div class="card h-100 shadow-sm">
              <img src="${product.thumbnail}" alt="laptop">

              <div class="card-body text-center">
                <h6>${product.title}</h6>
                <p class="price">$${product.price}</p>
                <p class="text-warning">⭐ ${product.rating}</p>
                <span class="badge bg-primary">${product.brand}</span>
              </div>
            </div>
          </div>
        `;
      });

      container.innerHTML = html;
    })
    .catch(err => {
      container.innerHTML = "<p class='text-danger'>Failed to load PC products</p>";
      console.error(err);
    });