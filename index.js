const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const app = express();
const port = process.env.PORT || 3000;

// --- CONFIGURACIÓN SUPABASE ---
const supabaseUrl = 'https://otbvsqgpecccxkaljkcz.supabase.co'; 
const supabaseKey = 'sb_publishable_hlk-qR_UuXMwoBvM956Vrw_hEQKiHsD'; // La que empieza con sb_publishable
const supabase = createClient(supabaseUrl, supabaseKey);

app.use(express.static('public'));
app.use(express.json());

const CLAVE_SECRETA = "chef123";

const menu = [
    { id: 1, nombre: "Pizza Margarita", precio: 12, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200" },
    { id: 2, nombre: "Hamburguesa Clásica", precio: 10, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200" },
    { id: 3, nombre: "Ensalada César", precio: 8, img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=200" }
];

// Rutas Cliente
app.get('/api/menu', (req, res) => res.json(menu));

app.post('/api/pedido', async (req, res) => {
    const { nombre, precio } = req.body;
    const { error } = await supabase.from('pedidos').insert([{ nombre, precio }]);

    if (error) return res.status(500).json({ mensaje: "Error en la base de datos" });
    res.json({ mensaje: `¡Pedido de ${nombre} guardado en la nube! ☁️` });
});

// Rutas Chef
app.get('/api/pedidos', async (req, res) => {
    if (req.query.clave !== CLAVE_SECRETA) return res.status(401).json({ mensaje: "No autorizado" });
    
    const { data, error } = await supabase.from('pedidos').select('*').order('created_at', { ascending: false });
    if (error) return res.status(500).json({ mensaje: "Error al leer" });
    
    const listado = data.map(p => `- ${p.nombre}: $${p.precio} (${new Date(p.created_at).toLocaleString()})`).join('\n');
    res.json({ pedidos: listado || "Sin pedidos" });
});

app.delete('/api/pedidos', async (req, res) => {
    if (req.query.clave !== CLAVE_SECRETA) return res.status(401).json({ mensaje: "No autorizado" });
    const { error } = await supabase.from('pedidos').delete().neq('id', 0);
    if (error) return res.status(500).json({ mensaje: "Error al borrar" });
    res.json({ mensaje: "Base de datos limpia" });
});

app.listen(port, () => console.log(`🚀 Servidor listo en puerto ${port}`));