import Footer from './Footer';

function Layout({ children }) {
  return (
    <div className="layout">
      <main>
        {children}
      </main>

      <Footer />
    </div>
  );
}

export default Layout;