import { Link } from "react-router-dom";

function Dashboard() {

    return (

        <div style={{
            padding: "40px"
        }}>

            <h1>Owner Dashboard</h1>

            <div style={{
                display: "flex",
                gap: "20px",
                marginTop: "30px"
            }}>

                <Link to="/add-property">

                    <button style={{
                        padding: "15px",
                        width: "180px"
                    }}>

                        Add Property

                    </button>

                </Link>

                <Link to="/my-properties">

                    <button style={{
                        padding: "15px",
                        width: "180px"
                    }}>

                        My Properties

                    </button>

                </Link>

            </div>

        </div>

    );

}

export default Dashboard;