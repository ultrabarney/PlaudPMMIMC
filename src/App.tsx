import './index.css';
import { Sidebar } from './components/layout/Sidebar';
import { MessagingHub } from './pages/MessagingHub';

function App() {
  return (
    <div className="flex min-h-screen bg-gray-50" style={{ textAlign: 'left' }}>
      <Sidebar />
      <MessagingHub />
    </div>
  );
}

export default App;
