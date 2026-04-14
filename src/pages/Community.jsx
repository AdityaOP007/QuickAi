import React, { useEffect, useState } from 'react'
import { useUser } from '@clerk/clerk-react'
import { dummyPublishedCreationData } from '../assets/assets'
import { Heart } from 'lucide-react'

const Community = () => {
  
  const [creations, setCreations] = useState([])
  const { user, isLoaded } = useUser()

  useEffect(() => {
    if (isLoaded) {
      setCreations(dummyPublishedCreationData)
    }
  }, [isLoaded])

  // ✅ prevent render crash
  if (!isLoaded) {
    return <div className="p-6">Loading...</div>
  }

  return (
    <div className='flex-1 h-full flex flex-col gap-4 p-6'>
      
      <h1 className='text-xl font-semibold'>Creations</h1>

      <div className='bg-white h-full w-full rounded-xl overflow-y-scroll p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
        
        {creations.map((creation, index) => (
          <div key={index} className='relative group rounded-xl overflow-hidden h-64'>
            
            <img 
              src={creation.image}
              alt=""
              className='absolute inset-0 w-full h-full object-cover'
            />

            <div className='absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition'>
              <p className='text-sm'>{creation.prompt}</p>
            </div>

            <div className='absolute bottom-2 right-2 flex gap-1 items-center text-white'>
              <p>{creation.likes.length}</p>

              <Heart 
                className={`w-5 h-5 cursor-pointer ${
                  creation.likes.includes(user?.id)
                    ? 'fill-red-500 text-red-500'
                    : 'text-white'
                }`}
              />
            </div>

          </div>
        ))}

      </div>
     
    </div>
  )
}

export default Community