import styled from "styled-components";

export const ProductDetailContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  padding: 2rem;
  max-width: 1200px;
  margin: auto;
`;

export const ImageWrapper = styled.div`
  flex: 1 1 400px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ProductImage = styled.img`
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

export const Info = styled.div`
  flex: 1 1 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const Title = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

export const Description = styled.p`
  color: #555;
  font-size: 1rem;
  margin-bottom: 1.5rem;
`;

export const Price = styled.p`
  font-size: 1.8rem;
  font-weight: bold;
  color: #27ae60;
  margin-bottom: 1.5rem;
`;

export const Button = styled.button`
  background-color: #f39c12;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #d68910;
  }
`;

export const SmallText = styled.small`
  margin-top: 1rem;
  color: #888;
`;