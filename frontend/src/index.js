import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import ChatProvider from "./Context/ChatProvider";

const theme = extendTheme({
  fonts: {
    heading: "Ubuntu, sans-serif",
    body: "Ubuntu, sans-serif",
  },
  colors: {
    brand: {
      50: "#ccfbf1",
      100: "#99f6e4",
      200: "#5eead4",
      300: "#2dd4bf",
      400: "#14b8a6",
      500: "#0d9488",
      600: "#0f766e",
      700: "#115e59",
      800: "#134e4a",
      900: "#042f2e",
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <ChatProvider>
      <ChakraProvider theme={theme}>
        <App />
      </ChakraProvider>
    </ChatProvider>
  </BrowserRouter>
);
