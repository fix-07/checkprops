import players from "../players"
import CardPlayer from "./CardPlayer"

const ListPlayers = () => {
    return (
        <section>
            <div className="section-heading">
                <h2>Featured Players</h2>
                <span>{players.length} profiles</span>
            </div>
            <div className="container">
                {
                    players.map((el) => <CardPlayer el={el} key={el.name} />)
                }
            </div>
        </section>
    )
}

export default ListPlayers
