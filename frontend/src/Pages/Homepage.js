import {
  Box,
  Container,
  Image,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react";
import { useEffect } from "react";
import { useHistory } from "react-router";
import Login from "../components/Authentication/Login";
import Signup from "../components/Authentication/Signup";
import logo from "../logo.png";

function Homepage() {
  const history = useHistory();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userInfo"));

    if (user) history.push("/chats");
  }, [history]);

  return (
    <Container maxW="xl" centerContent>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        gap={3}
        p={4}
        bg="white"
        w="100%"
        m="40px 0 15px 0"
        borderRadius="lg"
        borderWidth="1px"
        boxShadow="lg"
      >
        <Image src={logo} alt="ConnectHub logo" boxSize="56px" borderRadius="xl" />
        <Box>
          <Text fontSize="4xl" fontFamily="Ubuntu" fontWeight="700" color="brand.700">
            ConnectHub
          </Text>
          <Text fontSize="sm" color="gray.600">
            Connect. Chat. Collaborate.
          </Text>
        </Box>
      </Box>
      <Box bg="white" w="100%" p={6} borderRadius="lg" borderWidth="1px" boxShadow="lg">
        <Tabs isFitted variant="soft-rounded" colorScheme="teal">
          <TabList mb="1em">
            <Tab>Login</Tab>
            <Tab>Sign Up</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <Login />
            </TabPanel>
            <TabPanel>
              <Signup />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Container>
  );
}

export default Homepage;
