import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Banner from "../components/banner";
import LogoutButton from "../components/LogoutButton";

function HomePage() {
    const [movies2, setMovies2] = useState([])

    async function getMovies() {
        const response = await fetch("http://localhost:3000/movies", {
            method: "GET"
        })
        if (response.ok) {
            const data = await response.json()
            setMovies2(data.movies)
        }
    }

    useEffect(() => {
        getMovies()
    }, [])

    return (
        <>
        <Link to="/my-bookings">
    <button className="bg-black text-white px-5 py-2 rounded">
        My Bookings
    </button>
  
</Link>

   <LogoutButton />
   <Banner />



            <div className='flex flex-wrap justify-left  gap-2'>

                {movies2.map((movie) =>
                    <div className='p-2'>
                        <div className="  ">
                            <img className="w-40" src={movie.thumbnail} />
                        </div>
                        <h1 className='text-xl font-bold '>
                            {movie.name}

                        </h1>
                        <h4>
                            $100
                        </h4>
                        <div className="flex gap-2 mt-3">
                          
                            {movie.timings.map((time) =>
                                <div className="bg-gray-200 w-20 rounded text-center p-2">
                                    <p className="text-xs">{time}</p>
                                </div>
                            )}
                        </div>
                        <Link to={`/booking?id=${movie._id}`}>
                            <button className="mt-3 px-10 bg-black text-white py-2 rounded hover:bg-black-600">
                                Book Now
                            </button>
                        </Link>
                    </div>
                )}
            </div>
        </>
    )
}

export default HomePage