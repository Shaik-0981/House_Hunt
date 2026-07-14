import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function PropertyDetails() {

    const { id } = useParams();

    const [property, setProperty] = useState(null);

    useEffect(() => {

        fetchProperty();

    }, []);

    const fetchProperty = async () => {

        try {

            const res = await api.get("/properties");

            const selected = res.data.find((item) => item._id === id);

            setProperty(selected);

        }

        catch (err) {

            console.log(err);

        }

    };

    if (!property)
        return <h2 style={{ padding: "30px" }}>Loading...</h2>;

    return (

        <div style={{ padding: "40px" }}>

            <img
                src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600"
                width="600"
                alt="House"
            />

            <h1>{property.title}</h1>

            <h2>₹ {property.price}</h2>

            <h3>{property.location}</h3>

            <p>{property.description}</p>

            <p>Bedrooms : {property.bedrooms}</p>

            <p>Bathrooms : {property.bathrooms}</p>

            <p>Area : {property.area} sq.ft</p>

            <button
                style={{
                    background: "green",
                    color: "white",
                    padding: "12px",
                    border: "none",
                    borderRadius: "6px"
                }}
            >
                Book Visit
            </button>

        </div>

    );

}

export default PropertyDetails;