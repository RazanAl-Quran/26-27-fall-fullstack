import { Container, Form, Button, Card } from 'react-bootstrap';
import { useState } from 'react';


const HTUForm = () => {

    let [name, setName] = useState("");
    let [issubmitted, setissubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setissubmitted(true);
    }

    return (

        <Container className="mt-5">
            <h1 className="text-center mb-4">🚀 React-Bootstrap Demo</h1>

            <Form onSubmit={handleSubmit} >
                <Form.Group controlId="formName">
                    <Form.Label>Enter your name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Your name here"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </Form.Group>

                <Button variant="primary" type="submit" className="mt-3">
                    Submit
                </Button>
            </Form>

            {issubmitted && <Card className="mt-4 text-center">
                <Card.Body>
                    <Card.Title>Hello, {name}!</Card.Title>
                    <Card.Text>Welcome to React-Bootstrap 😄</Card.Text>
                </Card.Body>
            </Card>
            }


        </Container >

    );
}

export default HTUForm;
