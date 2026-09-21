import {  useParams, useSearchParams } from "react-router-dom";
import Button from "../componets/button";
import { useState } from "react";


function BookingPage() {  
    const [params,setSeachParams]= useSearchParams()
    const [isMovieBooked,setMovieBooked]=useState(false)
    
    
    async function handleSubmit(e){        
        // Prevent Defualt Behaviour 
        e.preventDefault();
        // Create instance of a form data which holds our form actual data in key value pair
        const form  = new FormData(e.currentTarget)
        // Now pass data to backend via a API
        const response = await fetch("http://localhost:3000/tickets",{
            method:"POST",
            headers:{
                'Content-Type':"application/json"
            },
            body:JSON.stringify({
                name:form.get("name"),
                email:form.get("email"),
                phone_number:form.get("phNo"),
                no_of_tickets:form.get("noOfTickets"),
                showDate:form.get("showDate"),
                showTime:form.get("showTime"),
                movieId:params.get("id")
                
            })
        })
        if(response.status==200){
            setMovieBooked(true)
        }
       
        
    }  
    if(isMovieBooked===true){
        return <>
        <div>
            <h1 className="text-3xl font-bold  underline">
                Your Movie is Booked successfully
            </h1>
        </div>
        </>
    }
    return (
        <div>
            <div className="border-6 h-20 flex justify-center items-center border-blue-700 rounded-lg">
                <h1 className=" align-middle p-4 px-7 ">
                    Movie Booking

                </h1> </div>
            <div className="flex justify-center ite">
                <form className="flex flex-col gap-2" onSubmit={handleSubmit} >
                    <div className="flex flex-col">
                        <label htmlFor="" className="text-sm text-gray-500 py-2"> Full Name</label>
                        <input name="name" type="text" placeholder="Name" required className="border py-2 px-2" />
                    </div>
                    <div className="flex gap-10">

                        <div className="flex flex-col">

                            <label htmlFor="" className="text-sm text-gray-500 py-2">Email Address</label>
                            <input  name="email" type="email" placeholder="Email" required className="border py-2 px-2" />
                        </div>
                        <div className=" flex flex-col ">
                            <label htmlFor="" className="text-sm text-gray-500 py-2">Enter Your Mobile Number</label>
                            <input name="phNo" type="number" placeholder="Phone Numeber" required className="border py-2 px-2" />
                        </div>
                    </div>
                    <div className="flex flex-col">

                        <label htmlFor="" className="text-sm text-gray-500 py-2">No of Tickets</label>
                        <select name="noOfTickets" className="p-2 border px-2" placeholder="No of Ticket" >

                            <option>
                                1
                            </option>

                            <option>
                                2
                            </option>

                            <option>
                                3
                            </option>

                            <option>
                                4
                            </option>

                            <option>
                                5
                            </option>



                        </select>
                    </div>
                    <div className=" flex flex-col ">
                        <label htmlFor="" className="text-sm text-gray-500 py-2">Show Date</label>
                        <input name="showDate" type="date" placeholder="Number" required className="border py-2 px-2" />
                    </div>


                    <div className=" flex flex-col ">
                        <label htmlFor="" className="text-sm text-gray-500 py-2">Show Time</label>
                        <select name="showTime" className="p-2 border px-2" placeholder="No of Ticket" >

                            <option>
                                10:00AM
                            </option>

                            <option>
                                2:00PM
                            </option>

                            <option>
                                6:00PM
                            </option>
                            <option>
                                10:30PM
                            </option>
                        </select>
                    </div>
                    <button type="submit">
                        Book Now
                    </button>
                </form>
            </div>
        </div>
    )
}
export default BookingPage;
