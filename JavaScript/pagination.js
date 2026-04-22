// 1. Danh sách sản phẩm cho tất cả các trang
const allProducts = [
    // TRANG 1 (Mẫu theo hình của bạn)
    { id: 1, name: "Máy ảnh Sony A7 III + Tamron 28-75mm F/2.8 G2", price: "35.000.000đ", img: "Images/sony-a7iii.jpg", page: 1 },
    { id: 2, name: "Máy ảnh Sony A7 IV + Tamron 28-75mm F/2.8 Di III", price: "55.000.000đ", img: "Images/sony-a7iv.jpg", page: 1 },
    { id: 3, name: "Máy ảnh Sony A7C II + Tamron 28-75mm F/2.8 G2", price: "48.000.000đ", img: "Images/sony-a7cii.jpg", page: 1 },
    { id: 4, name: "Máy ảnh Sony A6700 + Tamron 28-75mm F/2.8 G2", price: "32.000.000đ", img: "Images/sony-a6700.jpg", page: 1 },

    // TRANG 2
    { id: 5, name: "Canon EOS R6 Mark II Body Only", price: "58.900.000đ", img: "Images/canon-r6ii.jpg", page: 2 },
    { id: 6, name: "Nikon Z6 II Chính hãng", price: "39.500.000đ", img: "Images/nikon-z6ii.jpg", page: 2 },
    { id: 7, name: "Fujifilm X-T5 Silver", price: "41.000.000đ", img: "Images/fuji-xt5.jpg", page: 2 },
    { id: 8, name: "Máy ảnh Sony ZV-E10 Kit 16-50mm", price: "17.500.000đ", img: "Images/sony-zve10.jpg", page: 2 },

    // TRANG 3
    { id: 9, name: "Gimbal DJI Ronin RS3 Mini", price: "6.500.000đ", img: "Images/dji-rs3.jpg", page: 3 },
    { id: 10, name: "Thẻ nhớ SanDisk 128GB Extreme Pro", price: "850.000đ", img: "Images/sd-card.jpg", page: 3 },
    { id: 11, name: "Đèn Flash Godox V1 for Sony", price: "4.200.000đ", img: "Images/godox-v1.jpg", page: 3 },
    { id: 12, name: "Chân máy Manfrotto Compact Action", price: "1.800.000đ", img: "Images/tripod.jpg", page: 3 }
];

// 2. Hàm hiển thị sản phẩm
function renderProducts(pageNumber) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    grid.innerHTML = ""; // Xóa trang cũ

    const productsToShow = allProducts.filter(p => p.page === pageNumber);

    productsToShow.forEach(p => {
        grid.innerHTML += `
            <div class="col-md-3 mb-4">
                <div class="card h-100 border-0 shadow-sm p-2">
                    <span class="badge bg-danger position-absolute" style="top:10px; left:10px;">Quà tặng</span>
                    <img src="${p.img}" class="card-img-top p-3" style="height:200px; object-fit:contain;">
                    <div class="card-body text-center p-2">
                        <h6 class="card-title fw-bold" style="font-size:14px; height:40px; overflow:hidden;">${p.name}</h6>
                        <p class="text-danger fw-bold mb-1">${p.price}</p>
                        <div class="text-warning small">
                            <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                            <span class="text-muted ms-1">(12)</span>
                        </div>
                    </div>
                </div>
            </div>`;
    });

    // Cập nhật giao diện nút phân trang
    document.querySelectorAll('.page-link').forEach(link => {
        link.parentElement.classList.remove('active');
        if(link.innerText == pageNumber) link.parentElement.classList.add('active');
    });
}

// 3. Tự động load trang 1 khi mở web
window.onload = () => renderProducts(1);