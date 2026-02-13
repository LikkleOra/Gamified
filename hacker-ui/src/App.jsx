import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import HomePage from './HomePage';
import TasksPage from './TasksPage';
import PomodoroPage from './PomodoroPage';
import UserProgressPage from './UserProgressPage';
import ProfilePage from './ProfilePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="pomodoro" element={<PomodoroPage />} />
        <Route path="progress" element={<UserProgressPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

export default App;
