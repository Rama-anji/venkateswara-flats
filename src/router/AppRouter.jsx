import { BrowserRouter } from "react-router-dom";
import Home from "../pages/Home";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
}
