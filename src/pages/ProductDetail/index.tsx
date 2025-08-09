// src/pages/ProductDetail.tsx
import React from 'react';
import { Container } from '../../styles/GlobalStyles';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store';
import { formatarPrecoEmReais } from '../../utils';
import { ButtonCard, CardPrice } from '../Home/styles';
import { Link } from 'react-router-dom';
import { Button, Description, ImageWrapper, Info, Price, ProductDetailContainer, ProductImage, SmallText, Title } from './styles';
import { addProduct } from '../../features/cart/cartSlice';
import type { Cart } from '../../types';
import styled from 'styled-components';


const ProductDetail: React.FC = () => {
  // const dispatch = useDispatch<AppDispatch>()

  const product = useSelector((state:RootState ) => state.product.value)

  const dispatch = useDispatch<AppDispatch>()

  const handleClick = ()=> {

    dispatch(addProduct(product))
  }

  return (
    <Container>
      <ProductDetailContainer>
        <ImageWrapper>
          <ProductImage src={'/imagem.png'} alt={product.title} />
        </ImageWrapper>

        <Info>
          <Title>{product.title}</Title>
          <Description>{product.description}</Description>
          <Price>{formatarPrecoEmReais(product.price)}</Price>
          <Button onClick={() => handleClick()}>Adicionar ao carrinho</Button>
          <SmallText>Entrega estimada: 5-7 dias úteis</SmallText>
        </Info>
      </ProductDetailContainer>
    </Container>
  );
}

export default ProductDetail;