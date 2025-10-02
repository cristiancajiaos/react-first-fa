import { faDog } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Container } from "react-bootstrap";

export const Main = () => {
  return (
    <main>
      <Container className="my-4">
        <p>
          <FontAwesomeIcon icon={faDog}/> Hola mundo!
        </p>
      </Container>
    </main>
  );
}