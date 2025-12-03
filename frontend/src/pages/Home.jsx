import { Container, Text, VStack } from '@chakra-ui/react'
import { Link as RouterLink } from "react-router-dom"
import ProductList from '../components/ProductList'
import { useProductStore } from '../store/product';

function Home() {
    const { products } = useProductStore();
    return (
        <Container maxW='container.xl' py={12}>
            <VStack spacing={8}>
                <Text
                    bgGradient='linear(to-l, cyan.400, blue.500)'
                    bgClip='text'
                    fontSize='2xl'
                    fontWeight='extrabold'
                >
                    Current Products 🎗
                </Text>

                <ProductList />

                {products.length === 0 && (
                    <Text
                        color={'gray.500'}
                        fontSize='xl'
                        fontWeight='bold'
                    >
                        No products found 😅

                        <Text as={RouterLink} to={"/create"}
                            color={'blue.500'}
                            _hover={{ textDecoration: "underline" }}
                            ml={1}
                        >
                            Create a new product
                        </Text>
                    </Text>
                )}
            </VStack>
        </Container>
    )
}

export default Home