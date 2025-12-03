import { Box, useColorModeValue } from "@chakra-ui/react"
import Navbar from "./components/Navbar.jsx"
import RouterConfig from "./config/RouterConfig.jsx"

function App() {


  return (
    <Box minH={"100vh"} bg={useColorModeValue("gray.100", "gray.900")}>
      <Navbar />
      <RouterConfig />
    </Box>
  )
}

export default App
