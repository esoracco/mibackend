const mongoose = require('mongoose');

const connectToMongoDB = async (URI_MONGODB) => {
  try {
    await mongoose.connect(URI_MONGODB);
    console.log("You successfully connected to MongoDB!");
    return mongoose;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
const disconnectFromMongoDB = async () => {
  await mongoose.connection.close();
}

module.exports = {
  connectToMongoDB,
  disconnectFromMongoDB
};