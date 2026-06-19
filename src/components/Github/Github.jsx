import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData();
  // const [data, setData] = useState([])
  // useEffect(() => {
  //  fetch('https://api.github.com/users/Amitsoni10')
  //  .then(response => response.json())
  //  .then(data => {
  //     console.log(data);
  //     setData(data)
  //  })
  // }, [])

  return (
    <div className="flex justify-start gap-4  m-4 bg-blue-50 text-white p-4 text-3xl">
      <img src={data.avatar_url} alt="Git picture" width={300} />
      <div className="flex flex-col justify-items-start gap-2 font-serif text-black">
        <span>Name: {data.name}</span>
        <span>
          Date Joined:{" "}
          {new Date(data.created_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
        <span>Github followers: {data.followers}</span>
        <a
          className="hover:text-blue-700 underline"
          href={data.html_url}
          target="_blank"
        >
          Github Profile
        </a>
      </div>
    </div>
  );
}

export default Github;
