import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function EditProperty() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [property, setProperty] = useState({
        title: "",
        description: "",
        location: "",
        price: "",
        bedrooms: "",
        bathrooms: "",
        area: ""
    });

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

    const handleChange = (e) => {

        setProperty({

            ...property,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.put(`/properties/${id}`, property);

            alert("Property Updated");

            navigate("/my-properties");

        }

        catch (err) {

            alert(err.response?.data?.message || err.message);

        }

    };

    return (

        <div style={{ padding: "40px" }}>

            <h1>Edit Property</h1>

            <form onSubmit={handleSubmit}>

                <input
                    name="title"
                    value={property.title}
                    onChange={handleChange}
                />

                <br /><br />

                <textarea
                    name="description"
                    value={property.description}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="location"
                    value={property.location}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="price"
                    value={property.price}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="bedrooms"
                    value={property.bedrooms}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="bathrooms"
                    value={property.bathrooms}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    name="area"
                    value={property.area}
                    onChange={handleChange}
                />

                <br /><br />

                <button>

                    Update Property

                </button>

            </form>

        </div>

    );

}

export default EditProperty;