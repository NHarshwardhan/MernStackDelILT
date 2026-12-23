import { MongoClient } from 'mongodb';

const client = new MongoClient("mongodb+srv://koenig_nishant:abc12345@cluster0.l4xmhku.mongodb.net/");


export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}
// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}


connectToMongoDB()


const getCustomers = async () => {
  try {

    const customers = await Customer.find();

     console.log(customers)
  } catch (error) {
     console.log(error.message)
  }
};

getCustomers()