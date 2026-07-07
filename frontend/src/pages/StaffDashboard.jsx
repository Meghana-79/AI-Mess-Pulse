import { useEffect, useState } from "react";
import {
    getTodayMenu,
    getLiveFeedback,
    getAlerts
} from "../services/api";

function StaffDashboard() {

    const [menu, setMenu] = useState(null);
    const [feedback, setFeedback] = useState([]);
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const menuRes = await getTodayMenu();
            const feedbackRes = await getLiveFeedback();
            const alertsRes = await getAlerts();

            setMenu(menuRes.data);
            setFeedback(feedbackRes.data);
            setAlerts(alertsRes.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div style={styles.container}>

            <h1 style={styles.heading}>
                Staff Dashboard
            </h1>

            {/* Today's Menu */}

            <div style={styles.card}>

                <h2>Today's Menu</h2>

                {menu ? (

                    <>

                        <h3>{menu.meal}</h3>

                        <ul>

                            {menu.items.map((item, index) => (

                                <li key={index}>{item}</li>

                            ))}

                        </ul>

                    </>

                ) : (

                    <p>Loading Menu...</p>

                )}

            </div>

            {/* Feedback */}

            <div style={styles.card}>

                <h2>Student Feedback</h2>

                {

                    feedback.length === 0 ?

                    <p>No Feedback Yet</p>

                    :

                    feedback.map((fb, index) => (

                        <div
                            key={index}
                            style={styles.feedbackCard}
                        >

                            <h3>{fb.student}</h3>

                            <p>
                                Meal :
                                {" "}
                                {fb.meal}
                            </p>

                            <p>
                                Rating :
                                {" "}
                                {fb.rating}
                                ⭐
                            </p>

                            <p>
                                {fb.comment}
                            </p>

                            <p>

                                <strong>
                                    Sentiment :
                                </strong>

                                {" "}

                                {fb.sentiment}

                            </p>

                        </div>

                    ))

                }

            </div>

            {/* Alerts */}

            <div style={styles.card}>

                <h2>AI Alerts</h2>

                {

                    alerts.length === 0 ?

                    <p>No Alerts</p>

                    :

                    alerts.map((alert, index) => (

                        <div
                            key={index}
                            style={styles.alertCard}
                        >

                            <h3>

                                🚨

                                {" "}

                                {alert.title}

                            </h3>

                            <p>

                                Priority :

                                {" "}

                                <strong>

                                    {alert.priority}

                                </strong>

                            </p>

                            <p>

                                Student :

                                {" "}

                                {alert.student}

                            </p>

                            <p>

                                Meal :

                                {" "}

                                {alert.meal}

                            </p>

                            <p>

                                {alert.summary}

                            </p>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

const styles = {

    container: {

        background: "#1e1e2f",

        minHeight: "100vh",

        padding: "30px",

        color: "white"

    },

    heading: {

        textAlign: "center",

        marginBottom: "40px"

    },

    card: {

        background: "white",

        color: "black",

        borderRadius: "10px",

        padding: "20px",

        marginBottom: "30px"

    },

    feedbackCard: {

        border: "1px solid #ddd",

        padding: "15px",

        borderRadius: "8px",

        marginBottom: "15px"

    },

    alertCard: {

        background: "#ffe5e5",

        borderLeft: "6px solid red",

        padding: "15px",

        borderRadius: "8px",

        marginBottom: "15px"

    }

};

export default StaffDashboard;