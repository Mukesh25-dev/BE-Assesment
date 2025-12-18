const mongoose = require('mongoose');
const app = require('../app');

const {Mongo_URI} = 'mongodb+srv://MukeshDVR:Mukesh2512@atlas.js6wy.mongodb.net/?appName=Atlas'

const {PORT} = '3000'


mongoose
.connect(Mongo_URI)
.then(() =>{
    console.log('DB Connected Succesfully')

    app.listen(PORT, () =>{
        console.log(`The server is running on http://localhost:${PORT}`);
    })
})
.catch((err) => {
     console.log(`error connecting to the db:${err}`);
})

