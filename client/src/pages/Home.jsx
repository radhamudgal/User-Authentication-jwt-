const Home = () =>
{
    return (
        <div>
            <h1>Update Username</h1>
            <h3>Update username </h3>
            <form>
                <input style ={{ padding: 10, backgroundColor: "white",color: "black" , margin: 10, borderRadius: 10, outline: 'none' }} 
                type ='text' placeholder = 'enter new username' /> 
                <br />
                <button type = 'submit' >Update Username</button>
            </form>
        </div>
    )
}
export default Home;
