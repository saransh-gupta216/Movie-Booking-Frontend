
import { useState, useEffect } from "react"



function AdminPage() {
    const [movies, setMovies] = useState([]);
    const [users, setUsers]= useState([])
    const [booking, setBooking]= useState([])

    const [stats,setStats]= useState({
        totalUsers:0,
        totaltickets:0,
        totalMovies:0,
    })
    useEffect(() => {
        const getMovies = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/movies`);
                const data = await res.json();
                setMovies(data.movies);
            } catch (error) {
                console.error("Movies load nahi hui:", error);
            }
        };
        const getUsers = async()=>{
            try{
                const res = await fetch(`${import.meta.env.VITE_API_URL}/admin/users`,{
                    headers:{
                        "authorization":"Bearer "+localStorage.getItem("token")
                    }
                });
                const data = await res.json();
                setUsers(data.users);
            }catch(error){
                console.error("KYUN NHI HUA",error)
            }
        }

        const getbooking = async()=>{
                try{
                    const res = await fetch(`${import.meta.env.VITE_API_URL}/admin/booking`,{
                        headers:{
                            "authorization": "Bearer "+ localStorage.getItem("token")
                        }
                    });
                    const data = await res.json();
                    setBooking(data.tickets)
                }catch(error){
                    console.log("KYA PROBLEM AA REHI HAI", error);
                }
            }
          

       
        const getDashboardStats = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/admin/dashboard`,{
                    headers:{
                        "authorization":"Bearer "+localStorage.getItem("token")
                    }
                });
                const data = await res.json();
                console.log(data);
                
                setStats(data.data);
            } catch (error) {
                console.error("Movies load nahi hui:", error);
            }

        };getDashboardStats()
        getMovies();
        getUsers();
        getbooking();
        
    }, []);
         const deleteUser = async(id)=>{
               const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/users/delete/`+id,{
                method:"DELETE",
                headers:{
                    "Authorization":"Bearer "+localStorage.getItem("token")
                }
            })     
                   
        }

    return (
        <div className="min-h-screen bg-gray-100 flex">

            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white p-6">

                <h1 className="text-2xl font-bold mb-8">
                    Admin Panel
                </h1>

                <nav className="space-y-3">
                    {["dashboard", "users", "movies", "bookings"].map((item) => (
                        <button
                            key={item}
                            onClick={() =>
                                document.getElementById(item)?.scrollIntoView({ behavior: "smooth" })
                            }
                            className="block w-full text-left px-4 py-2 rounded hover:bg-gray-700 capitalize"
                        >
                            {item}
                        </button>
                    ))}
                </nav>

            </aside>


            {/* Main */}
            <main className="flex-1 p-8">

                <h2 className="text-3xl font-bold text-gray-800 mb-8">
                    Dashboard
                </h2>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

                    <div className="bg-white p-6 rounded-lg shadow">
                        <p className="text-gray-500">
                            Total Users
                        </p>

                        <h3 className="text-3xl font-bold mt-2">
                            {stats.totalUsers}
                        </h3>
                    </div>


                    <div className="bg-white p-6 rounded-lg shadow">
                        <p className="text-gray-500">
                            Total Movies
                        </p>
                        <h3 className="text-3xl font-bold mt-2">{stats.totalMovies}</h3>
                    </div>


                    <div className="bg-white p-6 rounded-lg shadow">
                        <p className="text-gray-500">
                            Total Bookings
                        </p>

                        <h3 className="text-3xl font-bold mt-2">
                           {stats.totaltickets}
                        </h3>
                    </div>

                </div>


                {/* Users */}
                <div
                    id="users"
                    className="bg-white rounded-lg shadow mb-8"
                >

                    <div className="p-6 border-b">
                        <h3 className="text-xl font-bold">
                            Users
                        </h3>
                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-gray-50">

                                <tr>
                                    <th className="p-4">ID</th>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Email</th>
                                </tr>

                            </thead>

                            <tbody>
                                {users.map((user) => (
                                    <tr className="border-t" key={user._id}>
                                        <td className="p-4">{user._id}</td>
                                        <td className="p-4">{user.name}</td>
                                        <td className="p-4">{user.email}</td>
                                        <td className="p-4">
                                            <button className="bg-red-500 text-white px-3 py-1 rounded"   onClick={() => deleteUser(user._id)} >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>



                {/* Movies */}
                <div
                    id="movies"
                    className="bg-white rounded-lg shadow mb-8">

                    <div className="p-6 flex justify-between items-center border-b">

                        <h3 className="text-xl font-bold">
                            Movies
                        </h3>

                        <button className="bg-blue-600 text-white px-4 py-2 rounded">
                            + Add Movie
                        </button>

                    </div>

                  
                   <div className="grid grid-cols-3 gap-4">
  {movies.map((movie) => (
    <div key={movie.id} className="border p-4 rounded-lg">
      <h3 className="font-bold text-lg">{movie.name}</h3>
    </div>
  ))}

 
                    </div>

                </div>


                {/* Bookings */}
                <div
                    id="bookings"
                    className="bg-white rounded-lg shadow"
                >

                    <div className="p-6 border-b">

                        <h3 className="text-xl font-bold">
                            Bookings
                        </h3>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-gray-50">

                                <tr>
                                    <th className="p-4">Booking ID</th>
                                    <th className="p-4">User</th>
                                    <th className="p-4">Movie</th>
                                    <th className="p-4">No of Tickets</th>
                                    <th className="p-4">Show Time</th>
                                    <th className="p-4">Show Date</th>
                                    
                                </tr>

                            </thead>

                            <tbody>
                                {booking.map((book) => (
                                    <tr className="border-t" key={book._id}>
                                        <td className="p-4">{book._id}</td>
                                        <td className="p-4">{book.userId?.name??"User Not Found"}</td>
                                        <td className="p-4">{book.movieId.name}</td>
                                        <td className="p-4">{book.no_of_tickets}</td>
                                        <td className="p-4">{book.showTime}</td>
                                        <td className="p-4">{new Date(book.showDate).toLocaleDateString()}</td>
                                




                                </tr>
))}
                            </tbody>

                        </table>

                    </div>

                </div>

            </main>

        </div>
    );
}

export default AdminPage;