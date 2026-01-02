import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 12, background: "#222" }}>
      <Link to="/" style={{ color: "#fff", marginRight: 16 }}>
        Trang chủ
      </Link>
      <Link to="/checkout" style={{ color: "#fff" }}>
        Thanh toán
      </Link>
    </nav>
  );
}
