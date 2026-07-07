function FeedbackCard({ name, rating, comment }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "10px"
      }}
    >
      <h4>{name}</h4>
      <p>⭐ {rating}</p>
      <p>{comment}</p>
    </div>
  );
}

export default FeedbackCard;