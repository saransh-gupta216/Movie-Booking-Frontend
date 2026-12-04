const LoginPage = () => {
  async function handleSubmit(e){
    e.preventDefault ()
    const formdata = new FormData(e.currentTarget)
    const email = formdata.get("email")
    const password = formdata.get("password")
    console.log(email,password);
    
    const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    })
    const responseData = await response.json()
    localStorage.setItem("token", responseData.user.token)
    location.replace("/")
    
  }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-400 " >
  
        <div className="w-95 px-6">
  
        
          <div className="flex justify-center mb-4">
            <div className="w-28 h-28 rounded-full bg-blue-900 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border-4 border-white relative">
                <div className="absolute -bottom-7 -left-3 w-16 h-9 border-4 border-white rounded-t-full"></div>
              </div>
            </div>
          </div>
  
          
          <h1 className="text-white text-3xl tracking-[6px] text-center font-light mb-14">
            CUSTOMER LOGIN
          </h1>
  
          
          <div className="flex items-center border-b-2 border-white/70 mb-8">
            <span className="text-white text-2xl mr-5"> </span>
        

             <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email ID"
              name="email"
              className="w-full bg-transparent outline-none text-white placeholder-white text-xl py-2"
            />
         
  
          
          <div className="flex items-center border-b-2 border-white/70 mb-10">
            <span className="text-white text-2xl mr-5"></span>
  
            <input
              type="password"
              placeholder="Password"
              name="password"
              className="w-full bg-transparent outline-none text-white placeholder-white text-xl py-2"
            />
          </div>
  
        
          <div className="flex justify-between items-center mb-10 text-white">
  
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="w-4 h-4 accent-blue-900"
              />
              Remember me
            </label>
  
            <button className="text-sm italic hover:underline">
              Forgot Password?
            </button>
  
          </div>
  
      
      
          
          <button type="Submit" className="w-full py-5 bg-blue-900 text-white text-lg tracking-[3px] hover:bg-blue-950 transition">
            LOGIN
          </button>
          </form>
         
  
        </div>
         
      </div>
     </div>
    )
}
  
export default LoginPage;