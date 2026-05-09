import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import DiaryList from '@/pages/DiaryList';
import DiaryEditor from '@/pages/DiaryEditor';
import { useDiaryStore } from '@/store/useDiaryStore';

function App() {
  const { settings } = useDiaryStore();

  useEffect(() => {
    if (settings.globalTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.globalTheme]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<DiaryList />} />
        <Route path="/edit/:id" element={<DiaryEditor />} />
      </Routes>
    </Router>
  );
}

export default App;
