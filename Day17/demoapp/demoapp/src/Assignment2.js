// import { useEffect,useState } from "react";
// import axios from 'axios';

// const GetData =() =>{
// const [data , setData] = useState([]);
// const [error, setError] = useState(null);

//  useEffect(() => {
       
//         axios
//             .get("https://jsonplaceholder.typicode.com/posts")
//             .then((response) => {
//                 setData(response.data);
//             })
//             .catch((err) => {
//                 setError(err.message);

//             });
//     }, []);
// if(error)
//     return(<div>
//         Error:{error}
//     </div>
// )
// return(<div>
//     <h1>Data :</h1>
//     {/* <button onClick={}>Get Data</button>  */}
//     <table>
//         <thead><th>Id</th><th>Title</th><th>Body</th></thead>
//         {data.map((post)=>{
//             <tr><td>{post.id}</td><td>{post.title}</td><td>{post.body}</td></tr>
//         })}
//     </table>
// </div>
// )
// }
// export default GetData;



import { useEffect, useState } from "react";
import axios from 'axios';

const GetData = () => {
    // State to hold the fetched data
    const [data, setData] = useState([]);
    // State to hold any potential error message
    const [error, setError] = useState(null);

    // useEffect runs once when the component mounts
    useEffect(() => {
        // Use the GET method to retrieve data
        axios
            .get("https://jsonplaceholder.typicode.com/posts")
            .then((response) => {
                // On success, update the data state
                setData(response.data);
            })
            .catch((err) => {
                // On failure, update the error state
                setError(err.message);
            });
    }, []); // Empty dependency array [] means it runs only on mount

    // 1. Display error message if there is an error
    if (error) {
        return (
            <div>
                <h2>Error Loading Data</h2>
                <p>Details: {error}</p>
            </div>
        );
    }

    // 2. Display a loading message while data is being fetched (optional, but good practice)
    if (data.length === 0 && !error) {
        return (
            <div>
                <p>Loading data...</p>
            </div>
        );
    }
    
    // 3. Display the fetched data in a simple table
    return (
        <div>
            <h1>Data :</h1>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Title</th>
                        <th>Body</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Map over the data array to create a table row for each post */}
                    {data.map((post) => (
                        <tr key={post.id}> 
                            <td>{post.id}</td>
                            <td>{post.title}</td>
                            <td>{post.body.substring(0, 50) + '...'}</td> {/* Truncate body for simplicity */}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default GetData;