function showMessage(message) {
    alert(message);
}

console.log("Shop Tân Thủ Empii đã khởi động!");
let products = [
  {
    id: 1,
    name: "Acc Game",
    price: 50000,
    stock: 10,
    description: "Tài khoản game"
  },
  {
    id: 2,
    name: "Proxy VIP",
    price: 20000,
    stock: 20,
    description: "Proxy chất lượng"
  }
];

function formatPrice(price) {
  return price.toLocaleString("vi-VN") + "đ";
}

function showProducts() {
  const container = document.getElementById("products");

  if (!container) return;

  container.innerHTML = products.map(p => `
    <div class="product">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <p>Giá: ${formatPrice(p.price)}</p>
      <p>Còn lại: ${p.stock}</p>
      <button onclick="buyProduct(${p.id})">Mua ngay</button>
    </div>
  `).join("");
}

function buyProduct(id) {
  const product = products.find(p => p.id === id);

  if (!product || product.stock <= 0) {
    alert("Sản phẩm đã hết hàng!");
    return;
  }

  alert("Chức năng thanh toán sẽ được tích hợp ở bước tiếp theo.");
}

document.addEventListener("DOMContentLoaded", showProducts);
