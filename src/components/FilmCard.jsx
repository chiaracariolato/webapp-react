import { Link } from "react-router-dom";

const FilmCard = ({ film }) => {
    const { id, title, director, abstract, image } = film;

    return (
        <div className="card mb-4">
            {image && <img src={image} className="card-img-top" alt={title} />}
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <address><i>Directed by {director}</i></address>
                <p>{abstract}</p>

                <Link to={`films/${id}`}>See more</Link>
            </div>
        </div>
    )
}

export default FilmCard;