export const githubInfoLoader = async () => {
  const response = await fetch("https://api.github.com/users/Amitsoni10");
  return response.json();
};
