import { Routes, Route } from 'react-router-dom';

import Layout from './components/layouts/Layout';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import NotFound from './pages/NotFound';
import Categories from './pages/Categories';
import CategoryDetails from './pages/CategoryDetails';
import Explore from './pages/Explore';
import Profile from './pages/Profile';
import ProtectedRoute from './components/auth/ProtectedRoute';
import ToolDetails from './pages/ToolDetails';
function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:id" element={<CategoryDetails />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/tools/:slug" element={<ToolDetails />} />
        <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
      </Routes>
    </Layout>
  );
}

export default App;