import { BrowserRouter, Routes, Route} from 'react-router';
import WelcomePage from './Desing/WelcomePage';
import Home from './Home/Home';


function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<WelcomePage />}>
        <Route index element={<Home/>} />
      </Route>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
