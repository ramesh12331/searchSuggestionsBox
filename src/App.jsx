import React from 'react';
import './index.css'
import Header from './Components/Header';
import  store from  "./Utils/Store";
import { Provider } from 'react-redux';

// import { Provider } from 'react-redux';
// import  store from  "./Utils/Store";





function App() {
  return (
   
    <Provider store={store}>
           {/* we provided our store  to our app*/}
  
      <div>
        {/* <h1 className="text-3xl font-bold underline text-amber-700">
          Hello world!
        </h1> */}
        <Header />
 
        
      </div>
      </Provider>
    

    
  );
}

export default App;
