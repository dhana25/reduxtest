import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Route, Routes } from 'react-router-dom';
import Ownerlist from './Component/Ownerlist';
import { Provider } from 'react-redux';
import store from './Redux/store';
import Addowner from './Component/Addowner';
import { ToastContainer } from 'react-toastify';
import Editowner from './Component/Editowner';

function App() {
  return (
    <div className="App">
      <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Ownerlist/>}></Route>
           <Route path="/addowner" element={<Addowner/>}></Route>
            <Route path="/editowner/:id" element={<Editowner/>}></Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer></ToastContainer>
      </Provider>
    </div>
  );
}

export default App;
