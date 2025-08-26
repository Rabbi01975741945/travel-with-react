import React from 'react'
import banner from "./assets/banner.png"
const Banner = ({total}) => {
  return (
    <div className="hero  min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={banner}
      className="max-w-sm rounded-lg "
    />
    <div>
      <h1 className="text-5xl font-bold">Let's Travel</h1>
      <p className="py-6">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <h1 className='text-3xl font-medium mb-8'>Total Budget: {total} $</h1>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
  )
}

export default Banner