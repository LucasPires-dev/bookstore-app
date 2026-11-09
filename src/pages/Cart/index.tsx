import { useState } from "react";
import { 
  CartContainer, 
  CartTitle, 
  CartList, 
  CartItem, 
  ItemDetails, 
  ItemName, 
  ItemPrice, 
  QuantityControl, 
  RemoveButton,
  CartFooter,
  TotalText,
  CheckoutButton,
  ModalContent,
  ModalOverlay
} from "./styles";

import type { AppDispatch, RootState } from "../../store";
import { useDispatch, useSelector } from "react-redux";
import { cleanCart, decrementProduct, removeCart, updateQuantity } from "../../features/cart/cartSlice";
import { formatarPrecoEmReais } from "../../utils";
import axios from "axios";
import { API_URL } from "../../config";

export default function Cart() {
  const CartProducts = useSelector((state: RootState) => state.cart.value);
  const token = useSelector((state: RootState) => state.token.value); // <-- AQUI FORA
  const dispatch = useDispatch<AppDispatch>();

  const [orderData, setOrderData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const totalCarrinho = CartProducts.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleOrder = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        `${API_URL}/api/orders/`,
        {
          status: "pending",
          items: CartProducts.map(item => ({
            product_id: item.id,
            quantity: item.quantity
          }))
        },
        {
          headers: {
            Authorization: `Token ${token}`
          }
        }
      );
      res.data && dispatch(cleanCart())
      setOrderData(res.data);
    } catch (err) {
      alert("Erro ao criar pedido!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <CartContainer>
      <CartTitle>Carrinho</CartTitle>
      <CartList>
        {CartProducts.map((item) => (
          <CartItem key={item.id}>
            <ItemDetails>
              <ItemName>{item.title}</ItemName>
              <ItemPrice>
                Unitário: R$ {formatarPrecoEmReais(item.price)} | Total: R${" "}
                {formatarPrecoEmReais(item.price * item.quantity)}
              </ItemPrice>
            </ItemDetails>

            <QuantityControl>
              <button onClick={() => dispatch(decrementProduct(item.id))}>
                -
              </button>
              <input
                type="number"
                value={item.quantity}
                min={1}
                onChange={(e) =>
                  dispatch(updateQuantity({
                    id: item.id,
                    quantity: Number(e.target.value)
                  }))
                }
              />
              <button onClick={() => dispatch(updateQuantity({
                id: item.id,
                quantity: item.quantity + 1
              }))}>
                +
              </button>
            </QuantityControl>

            <RemoveButton onClick={() => dispatch(removeCart(item.id))}>
              Remover
            </RemoveButton>
          </CartItem>
        ))}
      </CartList>

      <CartFooter>
        <TotalText>Total: R$ {formatarPrecoEmReais(totalCarrinho)}</TotalText>
        <CheckoutButton onClick={handleOrder} disabled={loading}>
          {loading ? "Processando..." : "Fechar Pedido"}
        </CheckoutButton>
      </CartFooter>

      {orderData && (
        <ModalOverlay>
          <ModalContent>
            <h2>Pedido Criado!</h2>
            <p><strong>Número:</strong> {orderData.order_number}</p>
            <p><strong>Status:</strong> {orderData.status}</p>
            <ul>
              {orderData.items.map((it: any, index: number) => (
                <li key={index}>
                  {it.product.title} - {it.quantity}x R${formatarPrecoEmReais(it.product.price)}
                </li>
              ))}
            </ul>
            <button onClick={() => setOrderData(null)}>Fechar</button>
          </ModalContent>
        </ModalOverlay>
      )}
    </CartContainer>
  );
}
