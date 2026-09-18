import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function HomePage() {
    const [movies2, setMovies2] = useState([])

    async function getMovies(){
        const response = await fetch("http://localhost:3000/movies",{
            method : "GET"
        })
        if (response.ok){
            const data = await response.json()
            setMovies2(data.movies)
        }
    }

    useEffect(()=>{
        getMovies()
    }, [])
    const movies = [
        {
            title: "Dangal",
            price: 40,
            timings: ["10:00 AM", "11:00 AM", "12:00 PM"]
        },
        {
            title: "Sultan",
            price: 50,
            timings: ["10:30 AM", "1:00 PM", "4:00 PM"]
        },
        {
            title: "Chhichhore",
            price: 40,
            timings: ["11:00 AM", "2:00 PM", "5:00 PM"]
        },
        {
            title: "Mary Kom",
            price: 45,
            timings: ["10:00 AM", "12:30 PM", "3:30 PM"]
        },
        {
            title: "Bhaag Milkha Bhaag",
            price: 50,
            timings: ["9:30 AM", "1:30 PM", "6:00 PM"]
        }
    ];
    return (
        <>

            <div className='flex flex-wrap justify-left  gap-2'>
                
                {movies2.map((movie) =>
                    <div className='p-2'>
                        <div className="bg-gray-500  h-50 "></div>
                        <h1 className='text-3xl font-bold '>
                            {movie.name}
                            
                        </h1>
                        <h4>
                            $100
                        </h4>
                        <div className="flex gap-2 mt-3">
                        <div className="bg-gray-200 w-25 rounded text-center p-2">
                                    <p className="text-xs">10AM</p>
                                </div>
                        <div className="bg-gray-200 w-25 rounded text-center p-2">
                                    <p className="text-xs">12PM</p>
                                </div>
                        <div className="bg-gray-200 w-25 rounded text-center p-2">
                                    <p className="text-xs">2PM</p>
                                </div>
                            {/* {movie.timings.map((time) =>
                                <div className="bg-gray-200 w-25 rounded text-center p-2">
                                    <p className="text-xs">{time}</p>
                                </div>
                            )} */}
                        </div>
                        <Link to={`/booking?id=${movie._id}`}>
                            <button className="mt-3 px-20 bg-black text-white py-2 rounded hover:bg-black-600">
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