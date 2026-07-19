import MainLayout from './layouts/MainLayout';
import AppRouter from './routes/AppRouter';
function App() {
  return (
    <>
      <div className="d-flex flex-column min-vh-100">
        <MainLayout />
        <main className="container flex-grow-1 d-flex flex-column">
          <AppRouter />
        </main>
        <footer
          className="mt-auto py-3 border-top text-center text-muted"
          style={{ width: '100%' }}
        >
          &copy; 2024 ROUTOPEDIA. All rights reserved.
        </footer>
      </div>
    </>
  );
}

export default App;
