import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home';
import Layout from './pages/Layout';
import Dashboard from './pages/Dashboard';
import WriteArticle from './pages/WriteArticle';
import Blogtitles from './pages/Blogtitles';
import Generateimages from './pages/Generateimages';
import RemoveBackground from './pages/RemoveBackground';
import RemoveObjects from './pages/RemoveObjects';
import ReviewResume from './pages/ReviewResume';
import Community from './pages/Community';

const App = () => {
  return(
    <div> 
      <Routes>  
        <Route path='/' element={<Home />} />
        <Route path='/ai' element={<Layout />} >
          <Route index element={<Dashboard />} />
           <Route path='write-article' element={<WriteArticle />} />
           <Route path='blog-titles' element={<Blogtitles />} />
           <Route path='generate-images' element={<Generateimages />} />
            <Route path='remove-background' element={<RemoveBackground />} />
             <Route path='remove-object' element={<RemoveObjects />} />
              <Route path='review-resume' element={<ReviewResume />} />
               <Route path='community' element={<Community />} />

        </Route>
      </Routes>

    </div>
  );
};

export default App;