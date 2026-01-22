import { Link } from "react-router-dom";
import "../components/styles.css";

function Home() {
    const { message } = useContext(MessageContext);

    return (
        <>
            <div className="head">
                <Link to="/">Main</Link>
                <Link to="/home">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>

                <h1>This is home page</h1>
            </div>

            <p>Message visible on Home page: <b>{message}</b></p>
        </>
    );
}

export default Home;
