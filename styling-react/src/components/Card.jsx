import { Bookmark } from 'lucide-react'
import React from 'react'

const Card = () => {
  return (
    <div className='card'>
        <div className="top ">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzTo3-7hEo5B0u5CTAkUh3QdVd6z4ty-9itlvxHcjftg&s=10" alt="" />
            <p>Save <Bookmark size={16} color="#ffffff" strokeWidth={1.5} /></p>
        </div>
        <div className="center">
            <div>
                <h3>Amazon <span>5 days age</span></h3>
                <h1>Senior UI/UX Designer</h1>
            </div>
            <div>
                <h4>Part Time</h4>
                <h4>Senior Level</h4>
            </div>

        </div>
        <div className="bottom">
            <div>
                $120/Hr
            </div>
            <button>Apply Now</button>
        </div>
      
    </div>
  )
}

export default Card
