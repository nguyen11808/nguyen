import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";

/* ===== TYPE ===== */
type Product = {
  id: number;
  name: string;
  price: number;
};

type CartItem = Product & {
  quantity: number;
};

/* ===== DATA MẪU ===== */
const products: Product[] = [
  { id: 1, name: "Áo thun", price: 150000 },
  { id: 2, name: "Quần jean", price: 350000 },
  { id: 3, name: "Giày sneaker", price: 800000 }
];

/* ===== TRANG CHỦ ===== */
function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [openCart, setOpenCart] = useState(false);

  // Thêm vào giỏ
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exist = prev.find((i) => i.id === product.id);
      if (exist) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Tổng tiền
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // THANH TOÁN
  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Giỏ hàng trống");
      return;
    }
    alert("Thanh toán thành công");
    setCart([]);        // xoá giỏ hàng
    setOpenCart(false); // đóng giỏ
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🛍️ Danh sách sản phẩm</h1>

      <button onClick={() => setOpenCart(!openCart)}>
        🛒 Giỏ hàng ({cart.length})
      </button>

      {/* SẢN PHẨM */}
      <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
        {products.map((p) => (
          <div
            key={p.id}
            style={{ border: "1px solid #ccc", padding: 16, width: 200 }}
          >
            <h3>{p.name}</h3>
            <p>Giá: {p.price.toLocaleString()} đ</p>
            <button onClick={() => addToCart(p)}>Thêm vào giỏ</button>
          </div>
        ))}
      </div>

      {/* GIỎ HÀNG */}
      {openCart && (
        <div
          style={{
            marginTop: 30,
            border: "1px solid #333",
            padding: 16
          }}
        >
          <h2>🛒 Giỏ hàng</h2>

          {cart.length === 0 ? (
            <p>Chưa có sản phẩm</p>
          ) : (
            <>
              <table width="100%" border={1} cellPadding={8}>
                <thead>
                  <tr>
                    <th>Tên</th>
                    <th>Giá</th>
                    <th>Số lượng</th>
                    <th>Thành tiền</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.price.toLocaleString()} đ</td>
                      <td>{item.quantity}</td>
                      <td>
                        {(item.price * item.quantity).toLocaleString()} đ
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3 style={{ marginTop: 16 }}>
                💰 Tổng tiền: {totalPrice.toLocaleString()} đ
              </h3>

              <button
                onClick={handleCheckout}
                style={{
                  marginTop: 12,
                  padding: "8px 16px",
                  background: "green",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer"
                }}
              >
                Thanh toán
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* ===== THANH TOÁN (route) ===== */
function Checkout() {
  return <h1>💳 Trang thanh toán</h1>;
}

/* ===== APP ===== */
function App() {
  return (
    <>
      <nav style={{ padding: 12, background: "#333" }}>
        <Link to="/" style={{ color: "#fff", marginRight: 16 }}>
          Trang chủ
        </Link>
        <Link to="/checkout" style={{ color: "#fff" }}>
          Thanh toán
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </>
  );
}

export default App;
