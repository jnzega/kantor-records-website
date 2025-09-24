import { Outlet } from "react-router";
import NavBar from "../ui/NavBar";

function DefaultLayout() {
    return (
        <>
            <header>
                <NavBar />   
            </header>
            <main>
                <Outlet />
            </main>
            <footer>footer</footer>
        </>
    )
}

export default DefaultLayout