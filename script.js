document.addEventListener('DOMContentLoaded', () => {
    const productListContainer = document.getElementById('product-list');
    const errorMessage = document.getElementById('error-message');
    const API_URL = 'https://fakestoreapi.com/products';

    // Fungsi untuk mengambil data produk dari API
    async function fetchProducts() {
        try {
            // 1. Fetch data dari API
            const response = await fetch(API_URL);
            
            // Cek apakah request berhasil (status 200)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const products = await response.json();
            
            // Bersihkan placeholder loading
            productListContainer.innerHTML = ''; 

            // 2. Tampilkan daftar produk
            products.forEach(product => {
                const productCard = createProductCard(product);
                productListContainer.appendChild(productCard);
            });

        } catch (error) {
            console.error('Gagal mengambil data produk:', error);
            // Tampilkan pesan error di halaman
            productListContainer.innerHTML = '';
            errorMessage.textContent = 'Gagal memuat produk. Silakan coba lagi nanti.';
            errorMessage.style.display = 'block';
        }
    }

    // Fungsi untuk membuat elemen HTML (Card) produk
    function createProductCard(product) {
        // Buat elemen <div> untuk kolom (Bootstrap)
        const col = document.createElement('div');
        col.className = 'col';

        // Format harga ke Rupiah
        const formattedPrice = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(product.price * 15000); // Asumsi konversi USD ke IDR untuk mock data

        // Buat elemen <div> untuk card
        col.innerHTML = `
            <div class="card h-100 product-card border-0 shadow-sm">
                <img src="${product.image}" class="card-img-top p-3" alt="${product.title}" style="height: 180px; object-fit: contain;">
                <div class="card-body">
                    <h6 class="card-title fw-semibold product-title-custom">${product.title.substring(0, 45)}...</h6>
                    <p class="card-text fw-bold text-danger fs-5 mt-2">${formattedPrice}</p>
                    
                    <p class="card-text text-muted mb-0" style="font-size: 0.8rem;">Jakarta Barat</p>
                    <p class="card-text text-success" style="font-size: 0.8rem;">
                        <span class="badge text-bg-success">Official Store</span>
                    </p>
                </div>
            </div>
        `;

        return col;
    }

    // Panggil fungsi untuk memulai fetching data
    fetchProducts();
});