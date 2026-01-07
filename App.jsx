import { Routes, Route } from 'react-router-dom';
import { AppProvider } from "./AppContext";  // Adjust path if needed
import HomePage from "./component/HomePage";
import Login from "./component/Login";
import Signup from "./component/Signup";
import Cart from "./component/Cart";
import Wishlist from "./component/Wishlist";
import Account from "./component/Account";

function App() {
  return (
    <AppProvider>  {/* Wrap entire app with context provider */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/account" element={<Account />} />
      </Routes>
    </AppProvider>
  );
}

export default App;
