import React, { useRef, useState } from 'react'
import toast from "react-hot-toast";
import axios from "axios";

const Contact = () => {

  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const API_URI = import.meta.env.VITE_API_URL;

  const contactRef = useRef(null)

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {

    e.preventDefault()
    if (!API_URI) {
      toast.error("api endpoint not configured")
      return;
    }

    const toastId = toast.loading("...sending message")

    try {
      const response = await axios.post(`${API_URI}/api/contact`, formData, {
        headers: { 'Content-Type': 'application/json' }
      })
      toast.success(response.data.message || 'message sent successfully', { id: toastId })
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      toast.error(error.response?.data?.error || "unexpected error occured, message not sent", { id: toastId })

    }
  }
  return (
    <div id='contact' ref={contactRef} className="flex justify-center items-center py-8 my-9">
      {/* Section container */}
      <div className=" w-[90%] h-auto flex flex-col items-center">

        <div className="w-full flex flex-col items-center mb-6 md:mb-0 h-full bg-gradient-to-br from-black to-blue-700 m-[2px] rounded-lg p-8">
          <div className="mb-8">
            <h2 className="text-7xl md:text-8xl lg:text-9xl text-center font-bold bg-gradient-to-r from-white via-blue-700 to-white bg-clip-text text-transparent">Get in Touch</h2>
          </div>

          <div className="w-full max-w-2xl">
            <form onSubmit={handleSubmit} className='flex flex-col space-y-6' >
              <div>
                <label htmlFor="name" className="block text-lg mb-1 text-white">Name</label>
                <input name='name' id='name'
                  onChange={handleChange} required
                  className='p-3 rounded-md bg-slate-300 border border-gray-300 w-full transition-all duration-200 focus:outline-none focus:ring-0 focus:border-transparent focus:scale-[1.02] focus:shadow-lg' type="text" placeholder='enter your name'
                  value={formData.name}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-lg mb-1 text-white">Email</label>
                <input name='email' id='email'
                  onChange={handleChange} required
                  className='p-3 rounded-md bg-slate-300 border border-gray-300 w-full transition-all duration-200 focus:outline-none focus:ring-0 focus:border-transparent focus:scale-[1.02] focus:shadow-lg' type="email" placeholder='enter your email'
                  value={formData.email}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-lg mb-1 text-white">Message</label>
                <textarea
                  name='message' id='message'
                  onChange={handleChange} required
                  className="p-3 rounded-md h-[200px] resize-none bg-slate-300 border border-gray-300 w-full transition-all duration-200 focus:outline-none focus:ring-0 focus:border-transparent focus:scale-[1.02] focus:shadow-lg" placeholder="Write your message"
                  value={formData.message}
                />
              </div>
              <button type='submit' className='p-3 rounded-md bg-black text-white hover:bg-white hover:text-black transition-colors duration-200'>
                submit</button>
            </form>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Contact