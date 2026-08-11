export async function getAll(myUrl) {
    const response = await fetch(myUrl);
    return response.json();

}

export async function getById(myUrl, id) {
    const response = await fetch(`${myUrl}${id}`);
    return response.json();
}

export async function getComments(myUrl, id) {
  const response = await fetch(`${myUrl}${id}/comments`);
    return response.json();
}
