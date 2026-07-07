import { useState } from "react";
import axios from "axios";

function PublishMenu() {

    const [meal, setMeal] = useState("Lunch");
    const [item, setItem] = useState("");
    const [menuList, setMenuList] = useState([]);

    const addItem = () => {

        if (!item.trim()) return;

        setMenuList([...menuList, item]);

        setItem("");

    };

    const publishMenu = async () => {

        try {

            await axios.post(
                "http://127.0.0.1:5000/api/menu/publish",
                {
                    meal: meal,
                    items: menuList
                }
            );

            alert("Menu Published Successfully!");

        }

        catch (err) {

            console.log(err);

            alert("Failed");

        }

    };

    return (

        <div style={{padding:"40px"}}>

            <h1>Publish Menu</h1>

            <select
                value={meal}
                onChange={(e)=>setMeal(e.target.value)}
            >

                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>

            </select>

            <br/><br/>

            <input

                value={item}

                placeholder="Enter Item"

                onChange={(e)=>setItem(e.target.value)}

            />

            <button onClick={addItem}>

                Add Item

            </button>

            <br/><br/>

            {

                menuList.map((food,index)=>

                    <p key={index}>

                        🍽 {food}

                    </p>

                )

            }

            <br/>

            <button onClick={publishMenu}>

                Publish Menu

            </button>

        </div>

    );

}

export default PublishMenu;