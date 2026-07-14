import { useEffect, useState } from "react";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";

function Home() {

    const [properties, setProperties] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {

        try {

            const res = await api.get("/properties");

            setProperties(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div style={{ padding: "30px" }}>

            <h1 style={{ textAlign: "center" }}>
                HouseHunt
            </h1>

            <div style={{ textAlign: "center", marginBottom: "30px" }}>

                <input
                    type="text"
                    placeholder="Search by Location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        width: "350px",
                        padding: "12px",
                        borderRadius: "5px",
                        border: "1px solid gray",
                        fontSize: "16px"
                    }}
                />

            </div>

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center"
                }}
            >

                {
                    properties
                        .filter((property) =>
                            property.location
                                .toLowerCase()
                                .includes(search.toLowerCase())
                        )
                        .map((property) => (

                            <PropertyCard
                                key={property._id}
                                property={property}
                            />

                        ))
                }

            </div>

        </div>

    );

}

export default Home;