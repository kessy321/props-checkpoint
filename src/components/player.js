import Card from "react-bootstrap/Card";

function Player({
    name,
    team,
    nationality,
    jerseyNumber,
    age,
    image,
}) {
    return (
        <Card
            style={{
                width: "18rem",
                margin: "20px",
                textAlign: "center",
                boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
            }}
        >
            <Card.Img
                variant="top"
                src={image}
                style={{ height: "250px", objectFit: "cover" }}
            />

            <Card.Body>
                <Card.Title>{name}</Card.Title>

                <Card.Text>
                    <strong>Team:</strong> {team}
                </Card.Text>

                <Card.Text>
                    <strong>Nationality:</strong> {nationality}
                </Card.Text>

                <Card.Text>
                    <strong>Jersey Number:</strong> {jerseyNumber}
                </Card.Text>

                <Card.Text>
                    <strong>Age:</strong> {age}
                </Card.Text>
            </Card.Body>
        </Card>
    );
}

Player.defaultProps = {
    name: "Unknown",
    team: "No Team",
    nationality: "Unknown",
    jerseyNumber: 0,
    age: 0,
    image:
        "https://via.placeholder.com/300",
};

export default Player;