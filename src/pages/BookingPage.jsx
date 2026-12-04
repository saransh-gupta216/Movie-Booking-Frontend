import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import PaymentComponent from "../components/Paymentcomponents";


function BookingPage() {
    const [params] = useSearchParams()
    const [isMovieBooked, setMovieBooked] = useState(false)
    const [selectedSeats, setSelectedSeats] = useState([]);
    async function handleSubmit(e) {
        e.preventDefault();
        console.log("BOOK BUTTON CLICKED")
        if(selectedSeats.length==0){
            alert("Please select seats");
            return;
        }

        const form = new FormData(e.currentTarget)
        // 👇 YE NAYI LINE ADD KI — localStorage se token nikala
        const token = localStorage.getItem("token")
        // Now pass data to backend via a API
        const response = await fetch(import.meta.env.VITE_API_URL+"/tickets/create-order", {
            method: "POST",
            headers: {
                'Content-Type': "application/json",
                'Authorization': `Bearer ${token}`   // 👈 YE NAYI LINE ADD KI — token header mein bheja
            },
            body: JSON.stringify({
                name: form.get("name"),
                email: form.get("email"),   
                phone_number: form.get("phNo"),
                no_of_tickets: form.get("noOfTickets"),
                showDate: form.get("showDate"),
                showTime: form.get("showTime"),
                movieId: params.get("id"),
                selectedSeats: selectedSeats
                


            })
        })
        const data =await response.json()
        console.log(data);
        
        console.log("Response Status:", response.status);
        if (response.ok) {
              const options = {
      key: "rzp_test_U6h0mxNYDnlHBI",
      amount: 50000, // Amount in paise
      currency: "INR",
      name: "Test Company",
      description: "Test Transaction",
      order_id:data.ticket.razorpayOrder.id,
      handler: (response) => {
        console.log(response);
        alert("Payment Successful!");
      },
      prefill: {
        name: "John Doe",
        email: "john.doe@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#F37254",
      },
    };

    const razorpayInstance = new Razorpay(options);
    razorpayInstance.open();
           
        } else {
            const errorData = await response.json();
            console.log("Booking failed:", errorData);
        } console.log("Response Status:", response.status)

    }
    if (isMovieBooked === true) {
        return <>
            <div>
                <h1 className="text-3xl font-bold underline">
                    Your Movie is Booked successfully
                </h1>
            </div>
        </>
    }
    return (

        <div>

            <div className="border-6 h-20 flex justify-center items-center border-blue-700 rounded-lg">
                <h1 className="align-middle p-4 px-7">
                    Movie Booking
                </h1>
            </div>
            <div className="flex justify-center ite">

                <form
                    className="flex flex-col gap-2"
                    onSubmit={handleSubmit}>
                    <div className="flex flex-col">
                        <label htmlFor="" className="text-sm text-black py-2 font-semibold">
                            Full Name
                        </label>
                        <input
                            name="name"
                            type="text"
                            placeholder="Name"
                            required
                            className="border py-2 px-2"
                        />
                    </div>
                    <div className="flex gap-10">
                        <div className="flex flex-col">
                            <label htmlFor="" className="text-sm text-black py-2 font-semibold">
                                Email Address
                            </label>
                            <input
                                name="email"
                                type="email"
                                placeholder="Email"
                                required
                                className="border py-2 px-2"
                            />
                        </div>
                        <div className=" flex flex-col ">

                            <label htmlFor="" className="text-sm text-black py-2 font-semibold">
                                Enter Your Mobile Number
                            </label>
                            <input
                                name="phNo"
                                type="number"
                                placeholder="Phone Numeber"
                                required
                                className="border py-2 px-2"
                            />
                        </div>
                    </div>
                    <div className="flex flex-col">

                        <label htmlFor="" className="text-sm text-black py-2 font-semibold">
                            No of Tickets
                        </label>

                        <select
                            name="noOfTickets"
                            className="p-2 border px-2"
                        >
                            <option>1</option>
                            <option>2</option>
                            <option>3</option>
                            <option>4</option>
                            <option>5</option>
                        </select>

                    </div>
                    <div className=" flex flex-col ">
                        <label htmlFor="" className="text-sm text-black py-2 font-semibold">
                            Show Date
                        </label>
                        <input
                            name="showDate"
                            type="date"
                            placeholder="Number"
                            required
                            className="border py-2 px-2"
                        />
                    </div>

                    <div className=" flex flex-col ">
                        <label htmlFor="" className="text-sm text-black py-2 font-semibold">
                            Show Time
                        </label>

                        <select
                            name="showTime"
                            className="p-2 border px-2"
                        >
                            <option>10:00AM</option>
                            <option>2:00PM</option>
                            <option>6:00PM</option>
                            <option>10:30PM</option>
                        </select>

                    </div>


                    <button type="submit" className="text-blue-700 ">
                        Book Now
                    </button>
                    <PaymentComponent/>

                </form>
                
{/* Seat Selection */}
<div className="mt-8 p-6 bg-white rounded-xl shadow-lg">
  <h2 className="text-2xl font-bold text-center mb-6">
    Select Your Seats
  </h2>

  <div className="bg-gray-300 text-center py-2 rounded-t-full mb-8">
    SCREEN
  </div>

  {["A", "B", "C", "D"].map((row) => (
    <div key={row} className="flex justify-center gap-2 mb-3">
      <span className="w-5 font-bold">{row}</span>

      {[1, 2, 3, 4, 5, 6].map((number) => {
        const seat = `${row}${number}`;
        const selected = selectedSeats.includes(seat);

        return (
          <button
            key={seat}
            type="button"
            onClick={() =>
              setSelectedSeats((prev) =>
                selected
                  ? prev.filter((s) => s !== seat)
                  : prev.length < 10
                  ? [...prev, seat]
                  : prev
              )
            }
            className={`w-9 h-9 rounded border ${
              selected
                ? "bg-green-600 text-white border-green-600"
                : "border-green-500 hover:bg-green-100"
            }`}
          >
            {number}
          </button>
        );
      })}
    </div>
  ))}

  <div className="mt-6 text-center">
    <p>
      Selected Seats:{" "}
      {selectedSeats.length
        ? selectedSeats.join(", ")
        : "None"}
    </p>

    <p className="font-bold text-xl mt-2">
      Total: ₹{selectedSeats.length * 200}
    </p>
  </div>
</div>


            </div>

        </div>
    )
}

export default BookingPage; 