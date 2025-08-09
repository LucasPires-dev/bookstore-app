import styled from "styled-components";

export const CartContainer = styled.div`
  max-width: 900px;
  margin: 40px auto;
  padding: 0 20px;
`;

export const CartTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 20px;
  color: #222;
`;

export const CartList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const CartItem = styled.div`
  background: white;
  padding: 15px 20px;
  border-radius: 8px;
  box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ItemDetails = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ItemName = styled.span`
  font-size: 1rem;
  font-weight: 500;
  color: #333;
`;

export const ItemPrice = styled.span`
  font-size: 0.9rem;
  color: #666;
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;

  input {
    width: 50px;
    text-align: center;
    padding: 5px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }

  button {
    background: #3498db;
    color: white;
    border: none;
    padding: 6px 10px;
    border-radius: 4px;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover {
      background: #2980b9;
    }
  }
`;

export const RemoveButton = styled.button`
  background: #e74c3c;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #c0392b;
  }
`;

/* Rodapé do carrinho */
export const CartFooter = styled.div`
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #ddd;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const TotalText = styled.span`
  font-size: 1.2rem;
  font-weight: bold;
  color: #222;
`;

export const CheckoutButton = styled.button`
  background: #27ae60;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #219150;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ModalContent = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  max-width: 400px;
  width: 90%;

  h2 {
    margin-bottom: 10px;
  }

  ul {
    margin-top: 10px;
    padding-left: 18px;
  }

  button {
    margin-top: 15px;
    padding: 8px 12px;
    background: #2c3e50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
`;