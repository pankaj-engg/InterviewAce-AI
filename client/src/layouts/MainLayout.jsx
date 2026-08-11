import Navbar from "../components/Navbar";
import FloatingAIButton from "../components/FloatingAIButton";
function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">

      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>

    </div>
  );
}
<FloatingAIButton/>
export default MainLayout;