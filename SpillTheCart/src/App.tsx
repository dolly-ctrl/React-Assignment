import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <div className="container">
      <div className="left">
        <ProductList />
      </div>

      <div className="right">
        <Cart />
      </div>
    </div>
  );
}

export default App;
