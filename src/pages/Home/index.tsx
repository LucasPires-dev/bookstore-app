// src/pages/Home.tsx
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Title } from '../../styles/GlobalStyles';
import { ButtonCard, CardAuthor, CardImage, CardPrice, CardProduct, CardTitle, GridProducts } from './styles';
import Pagination from '../../components/Pagination';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store';
import { fetchProducts } from '../../features/products/productsSlice';
import { update } from '../../features/product/productSlice';
import type { Product } from '../../types';
import { formatarPrecoEmReais } from '../../utils';


const Home: React.FC = () => {

  const dispatch = useDispatch<AppDispatch>();
  const { products, loading, error, count, currentPage } = useSelector((state: RootState) => state.products);

    useEffect(() => {
    dispatch(fetchProducts(currentPage));
  }, [dispatch, currentPage]);

  const handlePageChange = (page: number) => {
    dispatch(fetchProducts(page));
  };

  const handleProduct = (product: Product) => {
    dispatch(update(product))
  }

  return (
    <Container>
      <Title>Produtos em destaque</Title>
      {loading && <p>Carregando produtos...</p>}
      {error && <p>Não foi possível carregar os produtos.</p>}
      <GridProducts className="product-grid"> 
        { products && products.map(product => (
          <CardProduct key={product.id} className="product-card">
           <CardImage> <img src='/imagem.png' /></CardImage>
            <CardTitle>{product.title}</CardTitle>
            <CardAuthor>{product.author}</CardAuthor>
            <CardPrice className="price">{formatarPrecoEmReais(product.price)}</CardPrice>
            <ButtonCard ><Link onClick={ () => handleProduct(product)} to={`/product/${product.id}`}>Comprar</Link></ButtonCard>
          </CardProduct>
        ))}
      </GridProducts>

      <Pagination currentPage={currentPage} onPageChange={handlePageChange} totalProducts={count}/>
    </Container>
  );
};

export default Home;
