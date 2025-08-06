import './App.css'

import img from "./assets/Icon (1).svg";
import cost from "./assets/Right.svg"
import chair from "./assets/jey.svg"
import mous from "./assets/Logo (8).svg"
import mouse from "./assets/Logo (7).svg"
import mouses from "./assets/Logo (6).svg"
import mousse from "./assets/Logo (5).svg"
import mousss from "./assets/Logo (4).svg"
import moustt from "./assets/Logo (3).svg"
import mousdd from "./assets/Logo (2).svg"
import dog from "./assets/Icon (2).svg"
import cat from "./assets/Icon (3).svg"
import mood from "./assets/Icon (4).svg"


function App() {
  return (
    <>




      <header className='jam'>
      <div className="container">
        <div className="key">
          <div className='cen'>

        <img className='ii' src={img} alt="" />
        
        <h1>Nexcent</h1>
          </div>

          <div>
            <ul>
              <li>Home</li>
              <li>Features</li>
              <li>Community</li>
              <li>Blog</li>
              <li>Pricing</li>              
            <button className='btn'>Register Now <img src={cost} alt="" /> </button>
            </ul>

          </div>
        </div>
      </div>


      </header>

    <main className='mn'>
      <div className="container">

        <div className="left">

        <div className="">
          <h1 className='text'>Lessons and insights <br /> <br /> <span>from 8 years</span></h1>

          <p className='voo'>Where to grow your business as a photographer: site or social media?</p>

          <button className='btn'>Register</button>
        </div>

        <div className="">
          <img className='saze' src={chair} alt="" />
        </div>

        </div>

 

      </div>
    </main>


    <section>
      <div className="container">

        <div className="mein">

         <h1 className='stil'>Our Clients</h1>

          <p className='color'>We have been working with some Fortune 500+ clients</p>

        </div>

        <div className="ilg">
          <img className='uuaa' src={mous} alt="" />
          <img className='uuaa' src={mouse} alt="" />
          <img className='uuaa' src={mouses} alt="" />
          <img className='uuaa' src={mousse} alt="" />
          <img className='uuaa' src={mousss} alt="" />
          <img className='uuaa' src={moustt} alt="" />
          <img className='uuaa' src={mousdd} alt="" />
        </div>

        <div className="boy">

          <h1 className='ghgh'>Manage your entire community <br /> in a single system</h1>

        </div>

        <div className="yellow">

          <div className="red">
              <img className='uuaa hey' src={dog} alt="" />
              <h1 className='pink'>Membership Organisations</h1>
              <p className='lovle'>Our membership management <br /> software provides full automation of membership renewals and payments</p>
          </div>
                    <div className="red">
                      
              <img className='uuaa hey' src={cat} alt="" /> 
              <h1 className='pink'>National Associations</h1>
              <p className='lovle'>Our membership management <br /> software provides full automation of membership renewals and payments</p>
          </div>

                    <div className="red">
              <img className='uuaa hey' src={dog} alt="" /><br />
              <h1 className='pink'>Membership Organisations</h1>
              <p className='lovle'>Our membership management software provides full automation of membership renewals and payments</p>
          </div>

        </div>

      </div>
    </section>

      

    </>
  )
}

export default App
