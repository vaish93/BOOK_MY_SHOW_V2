import Layout from './components/Layout'
import {Route,Routes} from 'react-router'
import AllMovies from './pages/AllMovies'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import MovieDetails from './pages/MovieDetails'
import AllTheatres from './pages/AllTheatres'
import TheatreDetails from './pages/TheatreDetails'
import CreateTheatre from './pages/CreateTheatre'
import Checkout, { PaymentReturn } from './pages/Checkout'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'

const App = () => {
  return (
    <Layout>
      <Routes>
          <Route path = "/" element = { <AllMovies/>}  />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment/return" element={<PaymentReturn />} />
          <Route path="/theatres" element={<AllTheatres />} />
          <Route path="/theatres/create" element={<CreateTheatre />} />
          <Route path="/theatres/:id" element={<TheatreDetails />} />
          <Route path = "/signin" element = {<SignIn/>} />
          <Route path = "/signup" element = {<SignUp/>}/>
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </Layout>
  )
}

export default App
