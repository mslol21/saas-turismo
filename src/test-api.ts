import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:3000/api' });

async function test() {
  try {
    const tours = await api.get('/tours');
    const tourId = tours.data[0].id;
    console.log("Testing with Tour ID:", tourId);

    // Tentando criar payment intent sem auth (deve dar 401)
    try {
      await api.post('/bookings/create-payment-intent', { tourId, participants: 1 });
    } catch (e: any) {
      console.log("Create Payment Intent (No Auth) Status:", e.response.status);
    }

  } catch (e: any) {
    console.error("Test failed:", e.message);
  }
}

test();
