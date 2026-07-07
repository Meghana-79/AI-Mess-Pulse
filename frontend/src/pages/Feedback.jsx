import { useState } from "react";
import { submitFeedback } from "../services/api";

function Feedback() {

    const [student, setStudent] = useState("");
    const [meal, setMeal] = useState("Lunch");
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setResult(null);

        try {

            const response = await submitFeedback({
                student,
                meal,
                rating,
                comment
            });

            setResult(response.data);

            setStudent("");
            setMeal("Lunch");
            setRating(5);
            setComment("");

        } catch (error) {

            console.error(error);

            alert("Failed to submit feedback.");

        }

        setLoading(false);

    };

    return (

        <div
            style={{
                minHeight: "100vh",
                background: "#1f1f2e",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}
        >

            <div
                style={{
                    width: "500px",
                    background: "white",
                    padding: "30px",
                    borderRadius: "10px",
                    boxShadow: "0px 0px 20px gray"
                }}
            >

                <h1
                    style={{
                        textAlign: "center",
                        marginBottom: "25px"
                    }}
                >
                    Submit Feedback
                </h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Student Name"
                        value={student}
                        onChange={(e) => setStudent(e.target.value)}
                        required
                        style={styles.input}
                    />

                    <select
                        value={meal}
                        onChange={(e) => setMeal(e.target.value)}
                        style={styles.input}
                    >
                        <option>Breakfast</option>
                        <option>Lunch</option>
                        <option>Dinner</option>
                    </select>

                    <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        style={styles.input}
                    >
                        <option value={5}>⭐⭐⭐⭐⭐</option>
                        <option value={4}>⭐⭐⭐⭐</option>
                        <option value={3}>⭐⭐⭐</option>
                        <option value={2}>⭐⭐</option>
                        <option value={1}>⭐</option>
                    </select>

                    <textarea
                        placeholder="Write your feedback..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        rows="5"
                        required
                        style={styles.textarea}
                    />

                    <button
                        type="submit"
                        style={styles.button}
                    >
                        {loading ? "Submitting..." : "Submit Feedback"}
                    </button>

                </form>

                {result && (

                    <div
                        style={{
                            marginTop: "25px",
                            padding: "15px",
                            border: "1px solid green",
                            borderRadius: "8px",
                            background: "#f1fff1"
                        }}
                    >

                        <h3>AI Analysis</h3>

                        <p>
                            <strong>Sentiment:</strong>{" "}
                            {result.analysis.sentiment}
                        </p>

                        <p>
                            <strong>Severity:</strong>{" "}
                            {result.analysis.severity}
                        </p>

                        <p>
                            <strong>Category:</strong>{" "}
                            {result.analysis.category}
                        </p>

                        <p>
                            <strong>Summary:</strong>{" "}
                            {result.analysis.summary}
                        </p>

                    </div>

                )}

            </div>

        </div>

    );

}

const styles = {

    input: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        fontSize: "16px"
    },

    textarea: {
        width: "100%",
        padding: "12px",
        marginBottom: "20px",
        fontSize: "16px"
    },

    button: {
        width: "100%",
        padding: "15px",
        background: "green",
        color: "white",
        border: "none",
        fontSize: "18px",
        cursor: "pointer"
    }

};

export default Feedback;