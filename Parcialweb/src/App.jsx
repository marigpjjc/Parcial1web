import './App.css';
import DigimonCard from './components/DigimonCard';
import { useState, useEffect } from "react";

function App() {

  const [list, setList] = useState([]);

  const [form, setForm] = useState({
    name: "",
    image: ""
  });

  const [error, setError] = useState("");


  useEffect(() => {
    fetch("https://digi-api.com/api/v1/digimon?pageSize=10")

      .then((res) => res.json())
      .then((data) => {
        const digimon = data.content.map((d) => ({
          name: d.name,
          image: d.image,
        }));

        setList(digimon);
      })

      .catch(() => {
        setError("error cargando");
      });
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.image.startsWith("http")) {
      setError("Debes agregar un nombre y una url valida");
      return;
    }

    const newDigimon = {
      name: form.name,
      image: form.image,
    };

    setList([...list, newDigimon]);

    setForm({
      name: "",
      image: ""
    });

    setError("");
  };

  const handleDelete = (index) => {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
  };

  return (
    <div>
      <p>Los digimon</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre</label>
          <input
            type="text"
            name="name"
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Imagen</label>
          <input
            type="text"
            name="image"
            onChange={handleChange}
          />
        </div>

        <button type="submit">agregar</button>

      </form>

      {error && <p>{error}</p>}

      <div>
        {list.map((digimon, index) => (
          <DigimonCard
            key={index}
            name={digimon.name}
            image={digimon.image}
            onDelete={() => handleDelete(index)}
          />
        ))}
      </div>

    </div>
  );
};

export default App;
