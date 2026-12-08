import users from './data/user.js';
import Header from './components/Header.jsx';
import Usertables from './components/Usertables.jsx';
import Cards from './components/Cards.jsx';
import Dashboard from './data/Dashboard.jsx';


function App(){
  return(
    <div>
      <Header />
      <Dashboard />
      <Cards />
     
      <Usertables />
      
    
    </div>
  )
}
export default App;