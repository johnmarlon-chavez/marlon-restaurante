const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const app = express();
const port = process.env.PORT || 3000;

// CONFIGURACIÓN SUPABASE (Tus credenciales están aquí)
const supabaseUrl = 'https://otbvsqpecccxkaljkcz.supabase.co';
const supabaseKey = 'sb_publishable_hlk-qR_UuXMwoBvM956Vrw_hEQKiHSD'; 
const supabase = createClient(supabaseUrl, supabaseKey);

app.use(express.static('public'));
app.use(express.json());

// API: Guardar pedido
app.post('/api/pedido', async (req, res) => {
    const { nombre, precio } = req.body;
    const { error } = await supabase.from('pedidos').insert([{ nombre, precio }]);
    
    if (error) {
        console.error(error);
        return res.status(500).json({ error: "No se pudo guardar el pedido" });
    }
    res.json({ mensaje: "Pedido recibido en cocina" });
});

// API: Ver pedidos (Para cocina.html)
app.get('/api/pedidos', async (req, res) => {
    const { data, error } = await supabase.from('pedidos').select('*').order('created_at', { ascending: false });
    if (error) return res.status(500).json(error);
    res.json(data);
});

app.listen(port, () => {
    console.log(`Servidor profesional corriendo en http://localhost:${port}`);
});