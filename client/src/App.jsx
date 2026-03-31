import Protected from './pages/Protected.jsx';
import Public from './pages/Public.jsx';
import useAuth from './hooks/useAuth.jsx';

function App() {
	const isLogin = useAuth();

  return (
    isLogin ? <Protected /> : <Public />
  );
}

export default App;
