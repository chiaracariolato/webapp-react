const ReviewCard = ({ review }) => {
    const { id, name, vote, text } = review;
    return (
        <div key={id} className="card mb-4">
            <div className="card-body">
                <strong>Vote: {vote}</strong>
                <address><i>By {name}</i></address>
                <p>{text}</p>
            </div>

        </div>
    )
}

export default ReviewCard;