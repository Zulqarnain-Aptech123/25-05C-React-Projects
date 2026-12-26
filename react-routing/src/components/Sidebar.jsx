import { Link } from "react-router-dom"

const Sidebar = () => {
    return (
        <div>
            <aside>
                <nav>
                    <ul>
                        <li> <Link to='profile' >Profile</Link></li>
                        <li> <Link to='settings' >Settings</Link></li>
                        <li> <Link to='users' >Users</Link></li>
                    </ul>
                </nav>
            </aside>

        </div>
    )
}

export default Sidebar
