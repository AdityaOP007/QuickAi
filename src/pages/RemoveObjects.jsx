import { Scissors, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

const RemoveObjects = () => {

  const [file, setFile] = useState(null)
  const [input, setInput] = useState('')

  const onSubmitHandler = async (e) => {
    e.preventDefault();
  }

  return (
    <div className='h-full overflow-y-scroll p-6 flex items-start gap-4 text-slate-700'>
      
      {/* Left - Form */}
      <form 
        onSubmit={onSubmitHandler} 
        className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200'
      >
        
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 text-[#4F46E5]' />
          <h1 className='text-xl font-semibold'>Object Removal</h1>
        </div>

        <p className='mt-6 text-sm font-medium'>Upload image</p>

        {/* Styled Upload Box */}
        <div className='mt-2'>
          <label className='flex items-center justify-between w-full p-2 px-3 text-sm rounded-md border border-gray-300 cursor-pointer bg-white'>
            
            <span className='text-gray-700'>
              {file ? file.name : 'Choose File'}
            </span>

            <span className='text-gray-400 text-sm'>
              {file ? '' : 'No file chosen'}
            </span>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
              className='hidden'
            />
            
          </label>
        </div>

        <p className='mt-4 text-sm font-medium'>Describe object to remove</p>

        <textarea
          rows={4}
          className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300 resize-none'
          placeholder='e.g., car in background, tree from the image'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          required
        />

        <p className='text-xs text-gray-400 mt-2'>
          Be specific about what you want to remove
        </p>

        <button className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'>
          <Scissors className='w-5'/>
          Remove object
        </button>

      </form>

      {/* Right - Bigger Preview */}
      <div className='flex-1 p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-[500px] max-h-[80vh]'>

        <div className='flex items-center gap-3'>
          <Scissors className='w-5 h-5 text-[#4F46E5]'/>
          <h1 className='text-xl font-semibold'>Processed Image</h1>
        </div>

        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
            <Scissors className='w-12 h-12'/>
            <p>Upload an image and describe what to remove</p>
          </div>
        </div>

      </div>

    </div>
  )
}

export default RemoveObjects