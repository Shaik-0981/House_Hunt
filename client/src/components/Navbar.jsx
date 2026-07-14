import { Link } from "react-router-dom";

function Navbar() {

    return (

        <nav style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 30px",
            background: "#1976d2"
        }}>

            <h2 style={{ color: "white" }}>
                HouseHunt
            </h2>

            <div>

                <Link to="/" style={{ color: "white", marginRight: "20px" }}>
                    Home
                </Link>

                <Link to="/add-property" style={{ color: "white", marginRight: "20px" }}>
                    Add Property
                </Link>

                <Link to="/login" style={{ color: "white", marginRight: "20px" }}>
                    Login
                </Link>

                <Link to="/register" style={{ color: "white" }}>
                    Register
                </Link>
                <Link
                  to="/dashboard"
                  style={{
                  color:"white",
                  marginRight:"20px"
                }}
                    >

                Dashboard

                  </Link>

            </div>

        </nav>

    );

}

export default Navbar;