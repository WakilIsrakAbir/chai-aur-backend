import './App.css'

function App() {
  const [jokes, setJokes] = useState([]);

  return (
    <>
      <h1>Chai and code</h1>
      <p>Jokes: {jokes.length}</p>

      {
        jokes.map( (joke, id) => {
          <div key={id}>
            <p>{joke.title}</p>
            <p>{joke.content}</p>
          </div>
        })
      }
    </>
  )
}

export default App
