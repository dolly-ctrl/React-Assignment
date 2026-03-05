import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";
import type { AppDispatch } from "../redux/store";
import type { Product } from "../types/types";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="productCard">
      <div className="imageBox">
        <img src={product.image} alt={product.name} className="productImage" />
      </div>

      <div className="info">
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>
      </div>

      <button className="addBtn" onClick={() => dispatch(addItem(product))}>
        Add
      </button>
    </div>
  );
};

export default ProductCard;
