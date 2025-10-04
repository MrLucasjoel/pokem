const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Teste de rota inicial
app.get("/", (req, res) => {
  res.send("API Pokémon Backend rodando!");
});

// ✅ Rota: lista os primeiros 151 pokémons
app.get("/pokemons", async (req, res) => {
  try {
    const response = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=151");
    const results = await Promise.all(
      response.data.results.map(async (p) => {
        const detail = await axios.get(p.url);
        return {
          id: detail.data.id,
          nome: detail.data.name,
          imagem: detail.data.sprites.front_default,
          tipos: detail.data.types.map((t) => t.type.name),
        };
      })
    );
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar pokémons" });
  }
});

// ✅ Rota: detalhes de um Pokémon por ID
app.get("/pokemon/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = response.data;
    const detalhes = {
      id: data.id,
      nome: data.name,
      imagem: data.sprites.other["official-artwork"].front_default,
      tipos: data.types.map((t) => t.type.name),
      habilidades: data.abilities.map((a) => a.ability.name),
      stats: data.stats.map((s) => ({ nome: s.stat.name, valor: s.base_stat })),
    };
    res.json(detalhes);
  } catch (error) {
    res.status(404).json({ error: "Pokémon não encontrado" });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🔥 API Pokémon rodando em http://localhost:${PORT}`));
