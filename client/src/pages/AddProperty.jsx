import { useState } from "react";
import api from "../services/api";

function AddProperty() {

    const [property, setProperty] = useState({
        title: "",
        description: "",
        location: "",
        price: "",
        bedrooms: "",
        bathrooms: "",
        area: "",
        image: null
    });

    const handleChange = (e) => {

        setProperty({
            ...property,
            [e.target.name]: e.target.value
        });

    };

    const handleImage = (e) => {

        setProperty({
            ...property,
            image: e.target.files[0]
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const formData = new FormData();

            formData.append("title", property.title);
            formData.append("description", property.description);
            formData.append("location", property.location);
            formData.append("price", property.price);
            formData.append("bedrooms", property.bedrooms);
            formData.append("bathrooms", property.bathrooms);
            formData.append("area", property.area);
            formData.append("image", property.image);

            const res = await api.post(
                "/properties",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            alert(res.data.message);

            setProperty({
                title: "",
                description: "",
                location: "",
                price: "",
                bedrooms: "",
                bathrooms: "",
                area: "",
                image: null
            });

        } catch (err) {

            alert(err.response?.data?.message || err.message);

        }

    };

    return (

        <div style={{ padding: "40px" }}>

            <h1>Add Property</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="title"
                    placeholder="Property Title"
                    value={property.title}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <textarea
                    name="description"
                    placeholder="Property Description"
                    value={property.description}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={property.location}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={property.price}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="bedrooms"
                    placeholder="Bedrooms"
                    value={property.bedrooms}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="number"
                    name="bathrooms"
                    placeholder="Bathrooms"
                    value={property.bathrooms}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="number"
                    name="area"
                    placeholder="Area (sq.ft)"
                    value={property.area}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                />

                <br /><br />

                <button type="submit">
                    Add Property
                </button>

            </form>

        </div>

    );

}

export default AddProperty;