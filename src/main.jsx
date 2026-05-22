import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './redux/store.js'
import ReactDOM from "react-dom/client";
import { BrowserRouter } from 'react-router'
import { RecoilRoot } from "recoil";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <RecoilRoot>
      <Provider store={store}>
        <App />
      </Provider>
      </RecoilRoot>
    </BrowserRouter>
  </StrictMode>,
);
