// Run: node examples/fetch-examples.js
const urls=["https://jsonplaceholder.typicode.com/posts/1","https://api.adviceslip.com/advice","https://catfact.ninja/fact"];
for(const u of urls){const r=await fetch(u);console.log(u, await r.json());}
