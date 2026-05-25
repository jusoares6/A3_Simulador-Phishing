import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Quiz from './pages/Quiz';
import Menu from './pages/Menu';
import Ranking from './pages/Ranking';

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/quiz"
                    element={<Quiz />}
                />

                <Route
                    path="/menu"
                    element={<Menu />}
                />

                <Route
                    path="/ranking"
                    element={<Ranking />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;