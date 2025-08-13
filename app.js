const express = require('express');
const app = express();
const routes = require('./routes');
const sequelize = require('./models');

app.use(express.json());
app.use('/api', routes);

const PORT = process.env.PORT || 3000;
sequelize.sync()
  .then(() => {
    console.log('Database synchronized');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Unable to synchronize database:', err);
  });
