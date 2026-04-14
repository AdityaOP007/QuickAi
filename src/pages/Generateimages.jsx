import { Image, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

const Generateimages = () => {

  const imageStyles = [
    'Realistic', 'Anime', '3D Render', 'Cartoon', 'Cyberpunk',
    'Fantasy', 'Minimalist', 'Abstract', 'Portrait', 'Landscape'
  ]

  const [selectedStyle, setSelectedStyle] = useState('Realistic')
  const [input, setInput] = useState('')
  const [publish, setPublish] = useState(false)

  const onSubmitHandler = async (e) => {
    e.preventDefault();
  }

  return (
    <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-slate-700'>
      
      {/* Left - Image Form */}
      <form 
        onSubmit={onSubmitHandler} 
        className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200'
      >
        
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 text-[#22C55E]' />
          <h1 className='text-xl font-semibold'>AI Image Generator</h1>
        </div>

        <p className='mt-6 text-sm font-medium'>Prompt</p>

        <input
          type="text"
          className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300'
          placeholder='A futuristic city with flying cars...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          required
        />

        <p className='mt-4 text-sm font-medium'>Style</p>

        <div className='mt-3 flex gap-3 flex-wrap sm:max-w-full'>
          {imageStyles.map((item, index) => (
            <span
              key={index}
              onClick={() => setSelectedStyle(item)}
              className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${
                selectedStyle === item
                  ? 'bg-green-50 text-green-700'
                  : 'bg-white text-gray-700'
              }`}
            >
              {item}
            </span>
          ))}

          {/* ✅ FIXED TOGGLE */}
          <div className='my-6 flex items-center gap-2'>
            <label className='relative inline-flex items-center cursor-pointer'>
              
              {/* Hidden checkbox */}
              <input
                type="checkbox"
                checked={publish}
                onChange={(e) => setPublish(e.target.checked)}
                className='sr-only peer'
              />

              {/* Track */}
              <div className='w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-green-500 transition'></div>

              {/* Thumb (NOW sibling of input) */}
              <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transform transition duration-300 ease-in-out peer-checked:translate-x-4'></span>

            </label>

            <p className='text-sm'>Make this image public</p>
          </div>
        </div>

        <button className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#22C55E] to-[#4ADE80] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'>
          <Image className='w-5'/>
          Generate Image
        </button>

      </form>

      {/* Right - Image Preview */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96'>

        <div className='flex items-center gap-3'>
          <Image className='w-5 h-5 text-[#22C55E]'/>
          <h1 className='text-xl font-semibold'>Generated image</h1>
        </div>

        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
            <Image className='w-9 h-9'/>
            <p>Enter a prompt and select a style to generate an image</p>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Generateimages