import { useEffect, useState } from "react"

const MyBooking = ()=>{
    const [booking, setbooking] = useState([]);
   
    useEffect   (()=>{
       
        getBooking();
    }, [])
 async function getBooking(){
            const response = await fetch(`${import.meta.env.VITE_API_URL}/tickets/`,{
                method:"GET",
                headers:{
                    "Authorization":"Bearer "+localStorage.getItem("token")
                }
            })                   
            if(response.ok){
                const data = await response.json();
                console.log(data);
                
                console.log(data.tickets);
                setbooking(data.tickets);
            }
        }
    const cancelBooking = async (id) => {
    const response = await fetch(`http://localhost:3000/tickets/${id}`, {
        method: "DELETE",
    });
    
    if (response.ok){
        alert("Booking Cancelled Successfully")
        getBooking();
    }
    else{
        alert("Unable to cancel the ticket")

    }
};
    return(
        <div>
        <h1 className="flex items-center justify-center text-4xl border-b bg-amber-400">My Booking</h1>
        <div >
        {booking.map((booking) => (
            <div key={booking._id}>
                <h3 className="flex justify-between border-b pb-2 text-2xl "> Movie Name: {booking.movieId.name}</h3>
                <h3 className="flex justify-between border-b pb-2 text-2xl">Tickets: {booking.no_of_tickets}</h3>
                <p className="flex justify-between border-b pb-2 text-2xl">ShowDate:  {new Date( booking.showDate).toDateString()}</p>
                <p className="flex justify-between border-b pb-2 text-2xl">ShowTime: {booking.showTime}</p>
                <p className="flex justify-between border-b pb-2 text-2xl">
  Seats Booked: {booking.selectedSeats?.join(", ") || "No seats saved"}
</p>
                
                

                <button onClick={() => cancelBooking(booking._id)}
        className="bg-red-600 text-white px-4 py-2 rounded mt-2">
      Cancel Booking
        </button>

            </div>
        ))}
     </div>
  

    
     </div>
    );
};

export default MyBooking;
