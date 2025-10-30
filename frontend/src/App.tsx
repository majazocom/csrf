import './App.css'
import { fetchWithCSRF } from './utils/csrfFetch'

function App() {
  // hämta token
  const handleClick = async () => {
    try {
      const response = await fetchWithCSRF<string>('/add-item', {
        body: { data: "Hej" }
      });
      alert(response);
    } catch (err) {
      console.error(err);
      alert("CSRF-valideringen failade")
    }
  }
  return (
    <>
      <h1>HEJ</h1>
      <button onClick={handleClick}>Skicka data</button>
    </>
  )
}

export default App
