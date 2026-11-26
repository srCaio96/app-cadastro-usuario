import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import './App.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Routes from './AppRoutes';

export default function App() {
    return (
    <div className="app">
        <Nav/>
        <Routes/>
        <Footer/>
    </div>
    )
}