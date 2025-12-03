import { SimpleGrid } from '@chakra-ui/react'
import { useProductStore } from '../store/product.js';
import { useEffect } from 'react';
import ProductCard from './ProductCard.jsx';

function ProductList() {
    const { fetchProducts, products } = useProductStore();

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);
    return (
        <SimpleGrid
            columns={{
                base: 1,
                sm: 2,
                md: 3,
                lg: 4,
            }}
            spacing={10}
            w={'full'}
        >
            {products.map((product) => (
                <ProductCard key={product._id} product={product} />
            ))}
        </SimpleGrid>

    )
}

export default ProductList