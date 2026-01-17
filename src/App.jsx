import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Button from './utils/button'
import Footer from './components/Footer'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <div className='body'>
        <div>
           <a href="https://react.dev" target="_blank">
          <img src={reactLogo} alt="React logo" height={"100px"} />
        </a>
        </div>
        <div className='body-txt'>
          <h2>React</h2>
        <p>The library for web and native user interfaces</p>
        </div>
       <div className='body-buttons'>
         <Button value={'Learn React'} variant="primary" />
        <Button value={'API Reference'} variant="secondary" />
       </div>
      </div>
      <div className="topics">
        {/* States */}
        <div className="topic">
          <h3 className="topic-heading">States</h3>

          <div className="topic-content">
            <div className="topic-text">
              <h3>Expalnation</h3>
              <p>
                State React ka ek special feature hai jo component ke data ko store
                karta hai. Jab state change hoti hai to component dobara render hota
                hai.
              </p>
              <p>
                State zyada tar dynamic data ke liye use hoti hai jaise counter,
                input field ya toggle.
              </p>
            </div>

            <div className="topic-code">
              <pre>
                <code>
      {`import { useState } from "react";

      function Counter() {
        const [count, setCount] = useState(0);

        return (
          <>
            <p>{count}</p>
            <button onClick={() => setCount(count + 1)}>
              Increase
            </button>
          </>
        );
      }`}
                </code>
              </pre>
            </div>
          </div>
        </div>
        {/* Props */}
        <div className="topic">
          <h3 className="topic-heading">Props</h3>

          <div className="topic-content">
            <div className="topic-text">
              <h3>Expalnation</h3>
              <p>
                Props ka matlab properties hota hai. Props parent component se child
                component ko data bhejne ke liye use hoti hain.
              </p>
              <p>
                Props read-only hoti hain, yani child component unhein change nahi
                kar sakta.
              </p>
            </div>

            <div className="topic-code">
              <pre>
                <code>
      {`function Welcome({ name }) {
        return <h2>Hello {name}</h2>;
      }

      function App() {
        return <Welcome name="React" />;
      }`}
                </code>
              </pre>
            </div>
          </div>
        </div>
        {/* JSX */}
        <div className="topic">
  <h3 className="topic-heading">JSX</h3>

  <div className="topic-content">
    <div className="topic-text">
      <h3>Explanation</h3>
      <p>
        JSX JavaScript ka syntax extension hai jo HTML jaisa dikhta hai.
        Ye React ko batata hai ke UI kaisa render karna hai.
      </p>
      <p>
        JSX ke andar JavaScript expressions curly braces ke andar likhi jati
        hain.
      </p>
    </div>

    <div className="topic-code">
      <pre>
        <code>
{`function App() {
  const name = "React";

  return (
    <div>
      <h2>Hello {name}</h2>
    </div>
  );
}`}
        </code>
      </pre>
    </div>
  </div>
        </div>
        {/* Reconciliation */}
        <div className="topic">
          <h3 className="topic-heading">Reconciliation</h3>

          <div className="topic-content">
            <div className="topic-text">
              <h3>Explanation</h3>
              <p>
                Reconciliation React ka process hai jisme React purane aur naye UI ko compare karta hai.
              </p>
              <p>
                React sirf un parts ko update karta hai jo change hue hote hain, jisse performance fast rehti hai.
              </p>
            </div>

            <div className="topic-code">
              <h3>The Reconciliation Process</h3>
              <p>
                Ye process teen phases me hota hai using Virtual DOM (VDOM):
              </p>
              <p>
                <b>Render Phase:</b> Jab state ya props change hoti hain, React naya Virtual DOM banata hai updated UI ke liye.
              </p>
              <p>
                <b>Diffing:</b> React naye aur purane VDOM ko compare karta hai aur dekhta hai exactly kya change hua hai.
              </p>
              <p>
                <b>Commit Phase:</b> Sirf minimal changes real DOM me apply hote hain, jisse app fast aur efficient rehti hai.
              </p>
            </div>
          </div>
        </div>
        {/* SPA */}
        <div className="topic">
          <h3 className="topic-heading">Single Page Application (SPA)</h3>

          <div className="topic-content">
            <div className="topic-text">
              <h3>Explanation</h3>
              <p>
                SPA ek aisi web app hai jisme page reload nahi hota aur content dynamically update hota hai.
              </p>
              <p>
                User ko fast aur smooth experience milta hai, aur sirf required data load hota hai.
              </p>
            </div>

            <div className="topic-code">
              <h3>Key Concepts</h3>
              <p>
                <b>Single HTML File:</b> Browser sirf ek index.html load karta hai aur baaki content JavaScript se update hota hai.
              </p>
              <p>
                <b>Dynamic Updates:</b> Har interaction pe page reload nahi hota, sirf zaruri parts update hote hain.
              </p>
              <p>
                <b>Client-Side Routing:</b> Navigation React Router se hoti hai, jo multi-page feel deti hai bina reload ke.
              </p>
              <p>
                <b>API Communication:</b> Backend se data fetch hota hai asynchronously (AJAX, Fetch, Axios) aur data usually JSON me aata hai.
              </p>
              <p>
                <b>Component-Based:</b> UI ko reusable components me divide kiya jata hai, jisse development aur maintenance easy hoti hai.
              </p>
            </div>
          </div>
        </div>
      </div>



      <Footer/>
      
    </>
  )
}

export default App
