import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function MyProperties() {

    const [properties, setProperties] = useState([]);

    useEffect(() => {

        fetchProperties();

    }, []);

    const fetchProperties = async () => {

        try {

            const res = await api.get("/properties");

            setProperties(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const deleteProperty = async (id) => {

        try {

            await api.delete(`/properties/${id}`);

            alert("Property Deleted");

            fetchProperties();

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div style={{
            padding: "40px"
        }}>

            <h1>My Properties</h1>

            {

                properties.map((property) => (

                    <div
                        key={property._id}
                        style={{
                            border: "1px solid gray",
                            marginBottom: "20px",
                            padding: "20px"
                        }}
                    >

                        <h2>{property.title}</h2>

                        <p>{property.location}</p>

                        <h3>₹ {property.price}</h3>

                        <Link to={`/edit-property/${property._id}`}>

<button>

Edit

</button>

</Link>

                        <button
                            onClick={() => deleteProperty(property._id)}
                            style={{
                                marginLeft: "10px"
                            }}
                        >

                            Delete

                        </button>

                    </div>

                ))

            }

        </div>

    );

}

export default MyProperties;