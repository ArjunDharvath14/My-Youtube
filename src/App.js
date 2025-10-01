import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Body from './Components/Body';
import Header from './Components/Header';
import appStore from './utils/appStore';
import { Provider } from 'react-redux';
import MainContainer from './Components/MainContainer';
import WatchPage from './Components/WatchPage';
function App() {
  const appRoute=createBrowserRouter([{
       path:"/",
       element:<Body/>,
       children:[
        {
          path:"/",
          element:<MainContainer/>
        },
        {
          path:"watch",
          element:<WatchPage/>
        },
       ]
  }]);
  return (
    <Provider store={appStore}>

     <Header/> 
     
      <RouterProvider router={appRoute}/>
    </Provider>
  );
}

export default App;
