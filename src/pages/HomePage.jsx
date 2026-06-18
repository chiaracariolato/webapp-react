import { useState } from "react";
import FilmCard from "../components/FilmCard";
import { useEffect } from "react";
import axios from "axios";

const HomePage = () => {

    const [films, setFilms] = useState([]);

    const fetchFilms = () => {
        console.log('Fetching film...');
        axios.get('http://localhost:3000/api/films/')
            .then(response => { setFilms(response.data) })
            .catch(error => { console.error(error) })
    }

    const renderFilms = () => {
        return films.map((film) => {
            return (
                <div className="col" key={film.id}>
                    <FilmCard film={film} />
                </div>
            )
        })
    }

    useEffect(fetchFilms, [])

    return (
        <>
            <h1>Films</h1>
            <div className="row row-cols-3 mt-4">
                {renderFilms()}
            </div>
        </>
    );
}

export default HomePage;