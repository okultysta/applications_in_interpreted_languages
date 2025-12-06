
const app = require('./app')
app.set('port', process.env.PORT|| 8000);

const server = app.listen(app.get('port'), () => 
    console.log(`aplikacja uruchomiona pod adresem http://localhost:${server.address.port}`));