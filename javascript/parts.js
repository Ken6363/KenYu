async function loadpart(id, location) {
  const file = await fetch(location);
  if (!file.ok) {
    throw new Error(`${location} could not be loaded`);
  }
  document.getElementById(id).innerHTML = await file.text();
}

loadpart("header", "/parts/header.html");
loadpart("footer", "/parts/footer.html");
