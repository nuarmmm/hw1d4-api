const express = require('express');
const app = express();
const PORT = 3000;

const productRoutes = require("./routes/productRoutes");
const webRoutes = require("./routes/webRoutes");
const { swaggerUi, specs } = require('./swagger');

app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', './views');

// Swagger UI ต้องอยู่บนสุดก่อน routes อื่นๆ ก็ได้
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use("/api/v1", productRoutes);
app.use("/", webRoutes);

app.get('/', (req, res) => {
    res.send('hi');
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
    console.log(`📄 Swagger Docs: http://localhost:${PORT}/api-docs`);
});
