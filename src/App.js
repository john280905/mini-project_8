import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Header from './components/Header'
import { Container } from 'react-bootstrap'
import Footer from './components/Footer'
import Home from './components/screens/home'
import SignUpScreen from './components/screens/signupscreen'
import LoginScreen from './components/screens/loginscreen'    

export default function App() {
  return (
    <>
      <BrowserRouter>
         <Header/>
         <main>
          <Container>
            <Routes>
              <Route path="/home" element={<Home />} />
            </Routes>
                <Routes>
              <Route path="/signup" element={<SignUpScreen />} />
            </Routes>
                <Routes>
              <Route path="/login" element={<LoginScreen />} />
            </Routes>
                <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
            

            </Container>
         </main>
      </BrowserRouter>
    </>
  )
}

      
    
