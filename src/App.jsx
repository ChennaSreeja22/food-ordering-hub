import { useState, useEffect } from "react";
import Header from "./components/Header";
import MenuGrid from "./components/MenuGrid";
import CartSidebar from "./components/CartSidebar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import CheckoutModal from "./components/CheckoutModal";
import foods from "./data/foods";

function App() {
  
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  
  const [searchTerm, setSearchTerm] = useState("");

  const [category, setCategory] = useState("All");

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (food) => {
    const existingItem = cart.find((item) => item.id === food.id);

    if (existingItem) {
      const updatedCart = cart.map((item) =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      setCart(updatedCart);
    } else {
      setCart((prevCart) => [...prevCart, { ...food, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  const handleCheckout = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setCart([]);
  };

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      category === "All" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Header />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <CategoryFilter
        category={category}
        setCategory={setCategory}
      />

      <div className="main-content">
        <MenuGrid
          foods={filteredFoods}
          addToCart={addToCart}
        />

        <CartSidebar
          cart={cart}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          handleCheckout={handleCheckout}
        />
      </div>

      <CheckoutModal
        show={showModal}
        onClose={closeModal}
      />
    </div>
  );
}

export default App;




