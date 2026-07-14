import { Link } from "react-router-dom";

function PropertyCard({ property }) {

    return (

        <div style={{
            width: "320px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
            margin: "20px"
        }}>

            <img
                src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600"
                alt="House"
                style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover"
                }}
            />

            <div style={{ padding: "15px" }}>

                <h2>{property.title}</h2>

                <h3>₹ {property.price}</h3>

                <p>{property.location}</p>

                <p>{property.description}</p>

                <Link to={`/property/${property._id}`}>
                    <button
                        style={{
                            background: "#1976d2",
                            color: "white",
                            padding: "10px",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer"
                        }}
                    >
                        View Details
                    </button>
                </Link>

            </div>

        </div>

    );

}

export default PropertyCard;