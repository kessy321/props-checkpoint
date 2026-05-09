import Player from "./player";
import players from "../player";

function PlayersList() {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
            }}
        >
            {players.map((player, index) => (
                <Player key={index} {...player} />
            ))}
        </div>
    );
}

export default PlayersList;