import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Route, Routes } from 'react-router-dom';
import Ownerlist from './Component/Ownerlist';
import { Provider } from 'react-redux';
import store from './Redux/store';
import Addowner from './Component/Addowner';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <div className="App">
      <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Ownerlist/>}></Route>
           <Route path="/addowner" element={<Addowner/>}></Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer></ToastContainer>
      </Provider>
    </div>
  );
}

export default App;
