import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import ReviewCard from "../components/ReviewCard";
import axios from "axios";

const FilmPage = () => {

    const { id } = useParams();

    const [film, setFilm] = useState([]);

    const fetchFilm = () => {
        axios.get(`http://localhost:3000/api/films/` + id)
            .then(response => setFilm(response.data))
            .catch(error => console.error(error));
    }

    useEffect(fetchFilm, []);

    const renderReviews = () => {
        return film?.reviews?.map((review) => <ReviewCard key={review.id} review={review} />)
    }

    return (
        <>
            <header id="film">

                {film?.image && <div className="d-flex mb-3">
                    <img src={film?.image} alt={film?.title} />
                </div>}

                <h1>{film?.title}</h1>
                <h3>{film?.director}</h3>
                <p>{film?.abstract}</p>
            </header>
            <section id="reviews">
                <header>
                    <h4>Reviews</h4>
                </header>
                {renderReviews()}
            </section>

            <footer>
                <Link className="btn btn-secondary" to="/">Home</Link>
            </footer>
        </>
    )
}

export default FilmPage;