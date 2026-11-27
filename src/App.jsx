import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import DashBoard from "./pages/DashBoard";
import {LoginPage} from "./pages/LoginPage";

function App() {
  return (
    <>
      <Navbar />

      <div className="flex">
        <Sidebar />
        <DashBoard />
        <LoginPage />
      </div>

      <Footer />
    </>
  );
}

export default App;