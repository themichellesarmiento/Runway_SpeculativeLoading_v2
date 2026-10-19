export async function simulateLatency(ms = 800) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

//setting it to 2500 , add the item to the cart is instant (Added) but you can see 
// the post request is still pending in the network tab until 2500 finishes the whole point of useOptimistic
