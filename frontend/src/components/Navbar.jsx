import { Button, Container, Flex, HStack, Icon, Text, useColorMode } from '@chakra-ui/react'
import { TiShoppingCart } from "react-icons/ti";
import { Link as RouterLink } from "react-router-dom"
import { FiPlusSquare } from "react-icons/fi";
function Navbar() {

    const { colorMode, toggleColorMode } = useColorMode();

    return (
        <Container maxW={"1140px"} px={4}>
            <Flex
                h={16}
                alignItems={"center"}
                justifyContent={"space-between"}
                flexDir={{
                    base: "column",
                    sm: "row"
                }}
            >
                <Text as={RouterLink} to="/"
                    bgGradient='linear(to-l, cyan.400, blue.500)'
                    bgClip='text'
                    fontSize={{ base: "22px", sm: "30px" }}
                    fontWeight='extrabold'
                    textTransform={"uppercase"}
                    _hover={{
                        bgGradient: 'linear(to-l, #7928CA, #FF0080)'
                    }}
                    transition="all 0.3s ease"
                    className="group"
                >
                    <HStack as="span" spacing={2}>
                        <span>Product Store</span>
                        <Icon
                            as={TiShoppingCart}
                            boxSize={7}
                            color="cyan.500"
                            _groupHover={{ color: "#7928CA" }}
                        />
                    </HStack>
                </Text>
                <HStack>
                    <Button as={RouterLink} to="/create"
                        bgGradient='linear(to-l, cyan.400, blue.500)'
                        className="group"
                        _hover={{
                            bgGradient: 'linear(to-l, #7928CA, #FF0080)'
                        }}
                        transition="all 0.3s ease"
                    >
                        <Icon as={FiPlusSquare}
                            boxSize={7}
                            color="white"
                            _groupHover={{ color: "yellow.400" }}
                            transition="all 0.3s ease"
                        />
                    </Button>
                    <Button onClick={toggleColorMode}
                        bgGradient='linear(to-l, cyan.400, blue.500)'
                        _hover={{
                            bgGradient: 'linear(to-l, #7928CA, #FF0080)'
                        }}
                        transition="all 0.3s ease"
                    >
                        {colorMode === "light" ? "🌙" : "☀️"}
                    </Button>
                </HStack>

            </Flex>
        </Container>
    )
}

export default Navbar