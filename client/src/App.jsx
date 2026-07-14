import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MyProperties from "./pages/MyProperties";
import EditProperty from "./pages/EditProperty";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PropertyDetails from "./pages/PropertyDetails";
import AddProperty from "./pages/AddProperty";

function App() {

    return (

        <>

            <Navbar />

            <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route

                    path="/edit-property/:id"

                      element={<EditProperty/>}

                         />

                <Route path="/my-properties" element={<MyProperties />} />  

                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/property/:id" element={<PropertyDetails />} />

                <Route path="/add-property" element={<AddProperty />} />

            </Routes>

        </>

    );

}

export default App;
