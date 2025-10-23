import { BrowserRouter, Routes, Route} from 'react-router';
import WelcomePage from './Desing/WelcomePage';
import Home from './Home/Home';
import ProductPage from './Components/ProductPage/ProductPage';
import LoginPage from './Login/LoginPage.jsx/LoginPage';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<WelcomePage />}>
        <Route index element={<LoginPage/>}/>
        <Route path='/productos' element={<Home/>} />
        <Route path='/productos/:id' element={<ProductPage/>} />
      </Route>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
