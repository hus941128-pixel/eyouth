const mongoose = require('mongoose');


const compassURI = 'mongodb://127.0.0.1:27017/myDatabaseName'; 

mongoose.connect(compassURI)
  .then(() => console.log('Successfully!'))
  .catch((error) => console.error('error:', error));
