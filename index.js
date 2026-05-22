const [,, method, endpoint, ...args] = process.argv;

if (!endpoint) {
  console.log("Debes enviar un endpoint");
  process.exit();
}

const [recurso, id] = endpoint.split("/");

const url = id
  ? `https://fakestoreapi.com/${recurso}/${id}`
  : `https://fakestoreapi.com/${recurso}`;

if (method === "GET") {

  fetch(url)
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));

}

else if (method === "POST") {

  const [title, price, category] = args;

  if (!title || !price || !category) {
  console.log("Faltan datos");
  process.exit();
}

  const productPost = {
    title,
    price: Number(price),
    category
  };

  console.log("creando....");

  fetch(`https://fakestoreapi.com/${recurso}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(productPost)
  })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.log(error));

}

else if (method === "PUT") {

  const [title, price, category] = args;

  if (!title || !price || !category) {
  console.log("Faltan datos");
  process.exit();
}

  const productUpdated = {
    title,
    price: Number(price),
    category
  };

  fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(productUpdated)
  })
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));
}

else if (method === "DELETE") {

  fetch(url, {
    method: 'DELETE'
  })
    .then(res => {
      console.log("Status:", res.status);
      return res.text();
    })
    .then(data => console.log(data))
    .catch(err => console.log(err));

}