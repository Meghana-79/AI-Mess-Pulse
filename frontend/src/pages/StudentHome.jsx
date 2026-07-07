import { useEffect, useState } from "react";
import { getTodayMenu } from "../services/api";

function StudentHome() {

    const [menu, setMenu] = useState(null);

    useEffect(() => {

        getTodayMenu()
            .then((res) => {
                console.log("Menu:", res.data);
                setMenu(res.data);
            })
            .catch((err) => {
                console.error("Error:", err);
            });

    }, []);

    return (
        <div style={{ padding: "40px" }}>
            <h1>Today's Menu</h1>

            {menu ? (
                <div>
                    <h2>{menu.meal}</h2>

                    <ul>
                        {menu.items.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>
            ) : (
                <h2>Loading...</h2>
            )}
        </div>
    );
}

export default StudentHome;